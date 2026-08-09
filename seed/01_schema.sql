-- ============================================================
-- 01_schema.sql — Buenos Vientos
-- Schema completo de la base de datos
-- Correr este archivo primero, con la BD vacía
-- ============================================================

-- Extensiones
create extension if not exists "uuid-ossp";

-- ============================================================
-- CATÁLOGO
-- ============================================================

create table productos (
  id uuid primary key default uuid_generate_v4(),
  codigo text not null unique,
  nombre text not null,
  categoria text not null,
  origen text check (origen in ('produccion_propia','comprado','mixto')) not null,
  activo boolean default true,
  created_at timestamptz default now()
);

create table presentaciones (
  id uuid primary key default uuid_generate_v4(),
  sku text not null unique,
  producto_id uuid references productos(id) on delete cascade,
  tipo_envase text check (tipo_envase in ('pote','doypack','bolsa','granel','caja')) not null,
  peso_g numeric not null,
  codigo_origen text,
  activo boolean default true,
  created_at timestamptz default now()
);

create table precios (
  id uuid primary key default uuid_generate_v4(),
  presentacion_id uuid references presentaciones(id) on delete cascade,
  tipo_venta text check (tipo_venta in ('publico','mayorista')) not null,
  precio numeric(12,2) not null,
  incluye_iva boolean not null,
  iva_pct numeric(5,2) not null default 21,
  vigente_desde date not null,
  vigente_hasta date,
  created_at timestamptz default now()
);

-- ============================================================
-- CLIENTES
-- ============================================================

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

create table contactos (
  id uuid primary key default uuid_generate_v4(),
  cliente_id uuid references clientes(id) on delete cascade,
  nombre text not null,
  rol text,
  telefono text,
  email text,
  created_at timestamptz default now()
);

create table direcciones_entrega (
  id uuid primary key default uuid_generate_v4(),
  cliente_id uuid references clientes(id) on delete cascade,
  alias text,
  direccion text not null,
  localidad text,
  predeterminada boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- USUARIOS Y ROLES
-- ============================================================

create table roles (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null unique,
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

create table rol_permisos (
  id uuid primary key default uuid_generate_v4(),
  rol_id uuid references roles(id) on delete cascade,
  pantalla text not null,
  nivel text check (nivel in ('sin_acceso','simplificado','completo')) not null
);

-- ============================================================
-- VENDEDORES Y PROVEEDORES
-- ============================================================

create table vendedores (
  id uuid primary key default uuid_generate_v4(),
  usuario_id uuid references usuarios(id),
  nombre text not null,
  comision_default numeric(5,2) not null default 0,
  activo boolean default true,
  created_at timestamptz default now()
);

create table proveedores (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  contacto text,
  telefono text,
  email text,
  activo boolean default true,
  created_at timestamptz default now()
);

-- ============================================================
-- PEDIDOS
-- ============================================================

create table pedidos (
  id uuid primary key default uuid_generate_v4(),
  numero integer generated always as identity,
  cliente_id uuid references clientes(id),
  vendedor_id uuid references vendedores(id),
  usuario_id uuid references usuarios(id),
  tipo_venta text check (tipo_venta in ('minorista','mayorista')) not null,
  estado text check (estado in (
    'pendiente',
    'en_cola_de_produccion',
    'en_preparacion',
    'listo',
    'retirado',
    'entregado',
    'cancelado'
  )) not null default 'pendiente',
  estado_pago text check (estado_pago in ('sin_pago','pago_parcial','pago_total')) not null default 'sin_pago',
  monto_pagado numeric(12,2) not null default 0,
  modalidad_entrega text check (modalidad_entrega in (
    'delivery_neuquen',
    'delivery_cipolletti',
    'correo',
    'retiro'
  )) not null,
  direccion_entrega text,
  fecha_entrega_estimada date,
  notas text,
  total numeric(12,2),
  comision_pct numeric(5,2),
  comision_monto numeric(12,2),
  tiene_contingencias_activas boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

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
    'falta_insumo',
    'problema_fabricacion',
    'falta_stock_interno',
    'falta_stock_externo',
    'demora_envio',
    'demora_retiro'
  )) not null,
  descripcion text,
  estado text check (estado in ('abierta','en_gestion','resuelta')) not null default 'abierta',
  reportado_por uuid references usuarios(id),
  resuelto_por uuid references usuarios(id),
  created_at timestamptz default now(),
  resuelto_at timestamptz
);

-- ============================================================
-- TRIGGER: actualiza tiene_contingencias_activas en pedidos
-- ============================================================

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
