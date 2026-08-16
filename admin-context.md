# Administrador Interno — Buenos Vientos
## Contexto del proyecto

Panel de gestión interna que reemplaza el manejo de pedidos por WhatsApp. Accesible en `admin.buenosvientos.com.ar`.

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Astro (TypeScript, SSR) |
| UI | Starwind UI + Tailwind CSS |
| Client state | nanostores + vanilla JS (sin React/Svelte islands) |
| Base de datos | Supabase Cloud (PostgreSQL, región São Paulo) — proyecto `jfmcvupnjkirspjutaas` |
| Auth | Supabase Auth |
| Hosting | Vercel (`@astrojs/vercel`) → `admin.buenosvientos.com.ar` |
| Automatizaciones | n8n (VPS propio en `n8n.bafi.digital`) |

### Por qué Astro desde cero (no Appsmith, no Payload CMS)
- El desarrollador ya tiene experiencia con Astro, SvelteKit y Vue
- Las operaciones CRUD del admin son manejables con Astro API routes + supabase-js
- Máximo control sin dependencias de plataformas de terceros
- Los componentes se pueden reusar entre el admin y el e-commerce público
- Referencia: digimenu-v2.vercel.app — mismo patrón, misma complejidad

### Decisiones de frontend
- **Server-first:** Astro pages + API routes / form actions poseen la verdad; supabase-js en el server
- **nanostores:** solo estado de UI (filtros, draft de ítems de pedido, flags de Realtime)
- **Sin React:** Starwind + scripts vanilla mantienen el admin liviano y reutilizable con el e-commerce
- **ARCA/AFIP:** lookup CUIT via n8n (BUE-13); el admin admite entrada manual hasta que el webhook esté listo

### Flujo de desarrollo (git)

Un solo desarrollador: trabajo en `main` por hitos (issue / feature / fix). Sin ramas, PRs ni merges de rutina. Un agente independiente (cloud/paralelo) puede usar rama propia; el resto del trabajo mano a mano no. Ver `AGENTS.md` y `.cursor/rules/git-workflow.mdc`.

---

## Infraestructura

- **VPS:** Hostinger KVM 2 (2 vCPU, 8GB RAM, 100GB NVMe, Ubuntu 24.04 LTS)
- **Orquestador:** Dokploy en `vps.bafi.digital`
- **n8n:** `n8n.bafi.digital` (restaurado desde backup, workflows activos)
- **Supabase:** proyecto `db-buenos-vientos` (`jfmcvupnjkirspjutaas`), región São Paulo, plan Free
- **Seed:** catálogo en `seed/02_catalogo.sql`; roles/demo en `seed/03_seed.sql`

---

## Schema de Supabase (14 tablas creadas y con datos)

### Tablas de catálogo

```sql
-- productos (37 filas cargadas)
create table productos (
  id uuid primary key default uuid_generate_v4(),
  codigo text not null unique,       -- '01', '02', '03T', etc.
  nombre text not null,
  categoria text not null,           -- 'almendra','nuez','mix','avellana','pasas','caju','pistacho','deshidratado'
  origen text check (origen in ('produccion_propia','comprado','mixto')) not null,
  activo boolean default true,
  created_at timestamptz default now()
);

-- presentaciones (118 filas cargadas)
-- SKU único por combinación producto + tipo_envase + peso
create table presentaciones (
  id uuid primary key default uuid_generate_v4(),
  sku text not null unique,          -- '01-bolsa-1000', '01-pote-100', etc.
  producto_id uuid references productos(id) on delete cascade,
  tipo_envase text check (tipo_envase in ('pote','doypack','bolsa','granel','caja')) not null,
  peso_g numeric not null,
  codigo_origen text,                -- código tal como aparece en las listas de precio PDF
  activo boolean default true,
  created_at timestamptz default now()
);

-- precios (180 filas cargadas — vigentes desde 8/2/2026)
-- NUNCA guardar precio directamente en productos o presentaciones
-- El precio vigente es la fila con vigente_hasta = null
create table precios (
  id uuid primary key default uuid_generate_v4(),
  presentacion_id uuid references presentaciones(id) on delete cascade,
  tipo_venta text check (tipo_venta in ('publico','mayorista')) not null,
  precio numeric(12,2) not null,
  incluye_iva boolean not null,      -- publico=true (con IVA), mayorista=false (sin IVA)
  iva_pct numeric(5,2) not null default 21,
  vigente_desde date not null,
  vigente_hasta date,                -- null = precio actualmente vigente
  created_at timestamptz default now()
);
```

**Query para obtener precio vigente:**
```sql
select precio, incluye_iva, iva_pct
from precios
where presentacion_id = $1
  and tipo_venta = $2
  and vigente_hasta is null;
```

**Lógica para actualizar precio:**
```sql
-- 1. Cerrar precio anterior
update precios set vigente_hasta = current_date
where presentacion_id = $1 and tipo_venta = $2 and vigente_hasta is null;
-- 2. Insertar nuevo
insert into precios (presentacion_id, tipo_venta, precio, incluye_iva, iva_pct, vigente_desde)
values ($1, $2, $3, $4, 21, current_date);
```

### Tablas de clientes

```sql
create table clientes (
  id uuid primary key default uuid_generate_v4(),
  razon_social text not null,
  cuit_dni text unique,
  condicion_iva text check (condicion_iva in ('responsable_inscripto','monotributista','exento','consumidor_final')) not null default 'consumidor_final',
  tipo_cliente text check (tipo_cliente in ('minorista','mayorista','mixto')) not null default 'minorista',
  categoria text check (categoria in ('particular','dietetica','supermercado','distribuidor')) not null default 'particular',
  contacto_nombre text,
  contacto_telefono text,
  contacto_email text,
  direccion text,
  localidad text,
  condicion_pago text check (condicion_pago in ('contado','cuenta_corriente')) not null default 'contado',
  activo boolean default true,
  created_at timestamptz default now()
);

-- contactos adicionales (solo para clientes con múltiples personas)
create table contactos (
  id uuid primary key default uuid_generate_v4(),
  cliente_id uuid references clientes(id) on delete cascade,
  nombre text not null,
  rol text,
  telefono text,
  email text,
  created_at timestamptz default now()
);

-- direcciones adicionales (solo para clientes con múltiples sucursales)
create table direcciones_entrega (
  id uuid primary key default uuid_generate_v4(),
  cliente_id uuid references clientes(id) on delete cascade,
  alias text,
  direccion text not null,
  localidad text,
  predeterminada boolean default false,
  created_at timestamptz default now()
);
```

### Tablas de pedidos

```sql
create table pedidos (
  id uuid primary key default uuid_generate_v4(),
  numero integer generated always as identity,  -- autoincremental (1,2,3...)
  cliente_id uuid references clientes(id),
  vendedor_id uuid references vendedores(id),
  usuario_id uuid references usuarios(id),
  tipo_venta text check (tipo_venta in ('minorista','mayorista')) not null,
  estado text check (estado in (
    'pendiente','en_cola_de_produccion','en_preparacion',
    'listo','retirado','entregado','cancelado'
  )) not null default 'pendiente',
  estado_pago text check (estado_pago in ('sin_pago','pago_parcial','pago_total')) not null default 'sin_pago',
  monto_pagado numeric(12,2) not null default 0,
  modalidad_entrega text check (modalidad_entrega in (
    'delivery_neuquen','delivery_cipolletti','correo','retiro'
  )) not null,
  direccion_entrega text,
  fecha_entrega_estimada date,
  notas text,
  total numeric(12,2),
  comision_pct numeric(5,2),
  comision_monto numeric(12,2),
  tiene_contingencias_activas boolean default false,  -- actualizado por trigger automáticamente
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- precio_unitario es snapshot al momento de la venta — nunca se altera retroactivamente
create table items_pedido (
  id uuid primary key default uuid_generate_v4(),
  pedido_id uuid references pedidos(id) on delete cascade,
  presentacion_id uuid references presentaciones(id),
  cantidad numeric(10,3) not null,
  precio_unitario numeric(12,2) not null,
  subtotal numeric(12,2) not null,
  created_at timestamptz default now()
);

create table contingencias (
  id uuid primary key default uuid_generate_v4(),
  pedido_id uuid references pedidos(id) on delete cascade,
  tipo text check (tipo in (
    'falta_insumo','problema_fabricacion','falta_stock_interno',
    'falta_stock_externo','demora_envio','demora_retiro'
  )) not null,
  descripcion text,
  estado text check (estado in ('abierta','en_gestion','resuelta')) not null default 'abierta',
  reportado_por uuid references usuarios(id),
  resuelto_por uuid references usuarios(id),
  created_at timestamptz default now(),
  resuelto_at timestamptz
);

-- Trigger: actualiza tiene_contingencias_activas en pedidos automáticamente
create or replace function actualizar_contingencias_activas()
returns trigger as $$
begin
  update pedidos
  set tiene_contingencias_activas = exists (
    select 1 from contingencias
    where pedido_id = coalesce(new.pedido_id, old.pedido_id)
    and estado != 'resuelta'
  )
  where id = coalesce(new.pedido_id, old.pedido_id);
  return new;
end;
$$ language plpgsql;

create trigger trigger_contingencias_activas
after insert or update or delete on contingencias
for each row execute function actualizar_contingencias_activas();
```

### Tablas de usuarios, roles y vendedores

```sql
create table roles (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null unique,  -- admin, capataz, produccion, vendedor, deposito
  descripcion text,
  created_at timestamptz default now()
);

create table usuarios (
  id uuid primary key references auth.users(id),
  nombre text not null,
  email text not null unique,
  rol_id uuid references roles(id),
  activo boolean default true,
  created_at timestamptz default now()
);

-- nivel de acceso por pantalla
create table rol_permisos (
  id uuid primary key default uuid_generate_v4(),
  rol_id uuid references roles(id) on delete cascade,
  pantalla text not null,
  nivel text check (nivel in ('sin_acceso','simplificado','completo')) not null
);

create table vendedores (
  id uuid primary key default uuid_generate_v4(),
  usuario_id uuid references usuarios(id),  -- opcional, puede no ser usuario del sistema
  nombre text not null,
  comision_default numeric(5,2) not null default 0,
  activo boolean default true,
  created_at timestamptz default now()
);

-- Vendedores reales: BENJA, NICO, CAF, BEA

create table proveedores (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  contacto text,
  telefono text,
  email text,
  activo boolean default true,
  created_at timestamptz default now()
);
```

---

## Decisiones de diseño clave

**Precios historizado:** el precio vigente es siempre la fila con `vigente_hasta = null`. Al actualizar, se cierra la fila anterior y se inserta una nueva. Los `items_pedido.precio_unitario` son snapshots inamovibles.

**tipo_venta va en el pedido, no en el cliente:** un cliente `mixto` puede comprar a precio minorista o mayorista según la operación.

**IVA:** precio público con IVA incluido (`incluye_iva = true`), precio mayorista sin IVA (`incluye_iva = false`). Se guarda `iva_pct` por fila para soportar cambios de alícuota.

**Número de pedido:** `integer generated always as identity`. El string `PED-2026-001` se construye en la UI para remitos/facturas.

**Comisiones congeladas:** `comision_pct` y `comision_monto` se guardan en el pedido al momento de la venta.

**Contingencias con trigger:** `tiene_contingencias_activas` en `pedidos` se actualiza automáticamente — permite mostrar alertas en el dashboard sin JOINs adicionales.

**Contacto y dirección principal:** viven como campos directos en `clientes`. Las tablas `contactos` y `direcciones_entrega` son escape opcional para casos con múltiples sucursales.

**Lookup ARCA/AFIP:** via n8n — el formulario de cliente llama un webhook de n8n con el CUIT y recibe razón social, condición IVA y domicilio fiscal.

---

## Pantallas a implementar

1. **Login** — Supabase Auth, protección de rutas
2. **Pedidos** — tabla con filtros, cambio de estado inline, badge de contingencias activas
3. **Nuevo pedido** — cliente + items dinámicos + precio según tipo_venta + vendedor + logística
4. **Clientes** — listado + ficha con historial
5. **Productos y precios** — ABM con historial de precios
6. **Panel de producción** — vista simplificada con Supabase Realtime (para el área de producción)

---

## Contexto operativo

- 4+ personas en el equipo, uso desde computadora desktop
- Dos terminales fijas: oficina del capataz (acceso completo) y área de producción (vista simplificada)
- Delivery propio en Neuquén y Cipolletti, correo postal al resto del país
- Clientes: consumidores finales, dietéticas, supermercados, distribuidores
- Vendedores reales: BENJA, NICO, CAF, BEA

---

## Módulos pendientes (Etapa 2+)

- **Costos y pricing:** muchos productos se compran a terceros y se procesan en planta. Hay costos de empaque, recetas de mixes y merma de procesamiento. Tabla `proveedores` ya existe vacía.
- **Cuentas corrientes:** por ahora `estado_pago` + `monto_pagado` en pedidos. Futuro: módulo completo con movimientos de débito/crédito y límites de crédito por cliente.
