-- ============================================================
-- SEED REFERENCE / DEMO ONLY (catalog already loaded)
-- Run this if productos/presentaciones/precios already have data.
-- Skip 01_schema.sql and 02_catalogo.sql.
-- ============================================================

-- ROLES
insert into roles (id, nombre, descripcion) values
  ('11111111-0000-0000-0000-000000000001', 'admin', 'Administrador del sistema'),
  ('11111111-0000-0000-0000-000000000002', 'capataz', 'Capataz de chacra — acceso completo'),
  ('11111111-0000-0000-0000-000000000003', 'produccion', 'Área de producción y empaquetado — vista simplificada'),
  ('11111111-0000-0000-0000-000000000004', 'vendedor', 'Vendedor — gestión de pedidos y clientes'),
  ('11111111-0000-0000-0000-000000000005', 'deposito', 'Depósito — solo vista de pedidos listos')
on conflict (id) do nothing;

-- ROL PERMISOS
insert into rol_permisos (rol_id, pantalla, nivel) values
  -- admin: todo completo
  ('11111111-0000-0000-0000-000000000001', 'pedidos', 'completo'),
  ('11111111-0000-0000-0000-000000000001', 'clientes', 'completo'),
  ('11111111-0000-0000-0000-000000000001', 'productos', 'completo'),
  ('11111111-0000-0000-0000-000000000001', 'reportes', 'completo'),
  ('11111111-0000-0000-0000-000000000001', 'usuarios', 'completo'),
  -- capataz: todo completo menos usuarios
  ('11111111-0000-0000-0000-000000000002', 'pedidos', 'completo'),
  ('11111111-0000-0000-0000-000000000002', 'clientes', 'completo'),
  ('11111111-0000-0000-0000-000000000002', 'productos', 'completo'),
  ('11111111-0000-0000-0000-000000000002', 'reportes', 'completo'),
  ('11111111-0000-0000-0000-000000000002', 'usuarios', 'sin_acceso'),
  -- produccion: solo pedidos simplificado
  ('11111111-0000-0000-0000-000000000003', 'pedidos', 'simplificado'),
  ('11111111-0000-0000-0000-000000000003', 'clientes', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000003', 'productos', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000003', 'reportes', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000003', 'usuarios', 'sin_acceso'),
  -- vendedor: pedidos y clientes completo, productos simplificado
  ('11111111-0000-0000-0000-000000000004', 'pedidos', 'completo'),
  ('11111111-0000-0000-0000-000000000004', 'clientes', 'completo'),
  ('11111111-0000-0000-0000-000000000004', 'productos', 'simplificado'),
  ('11111111-0000-0000-0000-000000000004', 'reportes', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000004', 'usuarios', 'sin_acceso'),
  -- deposito: solo pedidos listos
  ('11111111-0000-0000-0000-000000000005', 'pedidos', 'simplificado'),
  ('11111111-0000-0000-0000-000000000005', 'clientes', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000005', 'productos', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000005', 'reportes', 'sin_acceso'),
  ('11111111-0000-0000-0000-000000000005', 'usuarios', 'sin_acceso');

-- VENDEDORES (de la planilla real)
insert into vendedores (id, nombre, comision_default, activo) values
  ('22222222-0000-0000-0000-000000000001', 'BENJA', 5.00, true),
  ('22222222-0000-0000-0000-000000000002', 'NICO',  5.00, true),
  ('22222222-0000-0000-0000-000000000003', 'CAF',   5.00, true),
  ('22222222-0000-0000-0000-000000000004', 'BEA',   5.00, true)
on conflict (id) do nothing;

-- CLIENTES (de la planilla real de junio 2026)
insert into clientes (id, razon_social, tipo_cliente, categoria, contacto_telefono, localidad, condicion_pago, condicion_iva, activo) values
  ('33333333-0000-0000-0000-000000000001', 'Puelche', 'mayorista', 'distribuidor', null, 'Neuquén', 'cuenta_corriente', 'responsable_inscripto', true),
  ('33333333-0000-0000-0000-000000000002', 'Nutrirse', 'mayorista', 'dietetica', null, 'Neuquén', 'contado', 'monotributista', true),
  ('33333333-0000-0000-0000-000000000003', 'Cabane', 'mayorista', 'dietetica', null, 'Neuquén', 'contado', 'monotributista', true),
  ('33333333-0000-0000-0000-000000000004', 'Rapari', 'mayorista', 'supermercado', null, 'Cipolletti', 'cuenta_corriente', 'responsable_inscripto', true),
  ('33333333-0000-0000-0000-000000000005', 'Ignacio Nicola', 'minorista', 'particular', null, 'Neuquén', 'contado', 'consumidor_final', true),
  ('33333333-0000-0000-0000-000000000006', 'Patricia Nqn', 'minorista', 'particular', null, 'Neuquén', 'contado', 'consumidor_final', true),
  ('33333333-0000-0000-0000-000000000007', 'Di Maggio', 'mayorista', 'dietetica', null, 'Neuquén', 'contado', 'monotributista', true),
  ('33333333-0000-0000-0000-000000000008', 'Viki Aragon', 'minorista', 'particular', null, 'Neuquén', 'contado', 'consumidor_final', true)
on conflict (id) do nothing;

-- PEDIDOS (basados en la planilla de junio 2026)
-- Nota: usuario_id es null porque aún no hay usuarios en auth.users
insert into pedidos (id, numero, cliente_id, vendedor_id, tipo_venta, estado, estado_pago, monto_pagado, modalidad_entrega, total, comision_pct, comision_monto, tiene_contingencias_activas, created_at) 
overriding system value
values
  ('44444444-0000-0000-0000-000000000001', 1, '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000001', 'mayorista', 'entregado', 'pago_total', 1618400, 'delivery_neuquen', 1618400, 5.00, 80920, false, '2026-06-02 09:00:00+00'),
  ('44444444-0000-0000-0000-000000000002', 2, '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000002', 'mayorista', 'entregado', 'pago_total', 524480, 'delivery_neuquen', 524480, 5.00, 26224, false, '2026-06-03 10:00:00+00'),
  ('44444444-0000-0000-0000-000000000003', 3, '33333333-0000-0000-0000-000000000005', '22222222-0000-0000-0000-000000000003', 'minorista', 'entregado', 'pago_total', 27100, 'delivery_neuquen', 27100, 5.00, 1355, false, '2026-06-05 11:00:00+00'),
  ('44444444-0000-0000-0000-000000000004', 4, '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000001', 'mayorista', 'entregado', 'pago_total', 458260, 'delivery_cipolletti', 458260, 5.00, 22913, false, '2026-06-07 09:30:00+00'),
  ('44444444-0000-0000-0000-000000000005', 5, '33333333-0000-0000-0000-000000000004', '22222222-0000-0000-0000-000000000004', 'mayorista', 'entregado', 'pago_total', 1770020, 'delivery_cipolletti', 1770020, 5.00, 88501, false, '2026-06-09 08:00:00+00'),
  ('44444444-0000-0000-0000-000000000006', 6, '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000002', 'mayorista', 'entregado', 'pago_total', 870100, 'delivery_neuquen', 870100, 5.00, 43505, false, '2026-06-10 10:00:00+00'),
  ('44444444-0000-0000-0000-000000000007', 7, '33333333-0000-0000-0000-000000000007', '22222222-0000-0000-0000-000000000003', 'mayorista', 'listo', 'sin_pago', 0, 'delivery_neuquen', 295130, 5.00, 14756.50, false, '2026-06-12 09:00:00+00'),
  ('44444444-0000-0000-0000-000000000008', 8, '33333333-0000-0000-0000-000000000006', '22222222-0000-0000-0000-000000000004', 'minorista', 'en_preparacion', 'sin_pago', 0, 'correo', 56800, 5.00, 2840, false, '2026-06-13 11:00:00+00'),
  ('44444444-0000-0000-0000-000000000009', 9, '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000001', 'mayorista', 'en_cola_de_produccion', 'sin_pago', 0, 'delivery_neuquen', 1582320, 5.00, 79116, false, '2026-06-14 08:30:00+00'),
  ('44444444-0000-0000-0000-000000000010', 10, '33333333-0000-0000-0000-000000000008', '22222222-0000-0000-0000-000000000002', 'minorista', 'pendiente', 'sin_pago', 0, 'delivery_neuquen', 44700, 5.00, 2235, false, '2026-06-15 10:00:00+00')
on conflict (id) do nothing;

-- ITEMS DE PEDIDO (usando SKUs reales del catálogo)
-- Pedido 1 — Puelche mayorista grande
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000001'::uuid, id, 50, 16264, 813200 from presentaciones where sku = '01-granel-1000'
union all
select '44444444-0000-0000-0000-000000000001'::uuid, id, 30, 15162, 454860 from presentaciones where sku = '02-granel-1000'
union all
select '44444444-0000-0000-0000-000000000001'::uuid, id, 20, 17517, 350340 from presentaciones where sku = '03-granel-1000';

-- Pedido 2 — Nutrirse mayorista
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000002'::uuid, id, 20, 17886, 357720 from presentaciones where sku = '01-bolsa-1000'
union all
select '44444444-0000-0000-0000-000000000002'::uuid, id, 10, 16676, 166760 from presentaciones where sku = '02-bolsa-1000';

-- Pedido 3 — Ignacio Nicola minorista
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000003'::uuid, id, 3, 3300, 9900 from presentaciones where sku = '01-pote-100'
union all
select '44444444-0000-0000-0000-000000000003'::uuid, id, 2, 4800, 9600 from presentaciones where sku = '02-pote-150'
union all
select '44444444-0000-0000-0000-000000000003'::uuid, id, 1, 7600, 7600 from presentaciones where sku = '01-doypack-250';

-- Pedido 4 — Cabane mayorista
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000004'::uuid, id, 15, 19272, 289080 from presentaciones where sku = '03-bolsa-1000'
union all
select '44444444-0000-0000-0000-000000000004'::uuid, id, 10, 16918, 169180 from presentaciones where sku = '03T-bolsa-1000';

-- Pedido 5 — Rapari supermercado grande
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000005'::uuid, id, 50, 16264, 813200 from presentaciones where sku = '01-granel-1000'
union all
select '44444444-0000-0000-0000-000000000005'::uuid, id, 40, 15162, 606480 from presentaciones where sku = '02-granel-1000'
union all
select '44444444-0000-0000-0000-000000000005'::uuid, id, 20, 17517, 350340 from presentaciones where sku = '03-granel-1000';

-- Pedido 6 — Puelche segunda orden del mes
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000006'::uuid, id, 30, 17886, 536580 from presentaciones where sku = '01-bolsa-1000'
union all
select '44444444-0000-0000-0000-000000000006'::uuid, id, 20, 16676, 333520 from presentaciones where sku = '02-bolsa-1000';

-- Pedido 7 — Di Maggio listo para entregar
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000007'::uuid, id, 10, 19272, 192720 from presentaciones where sku = '03-bolsa-1000'
union all
select '44444444-0000-0000-0000-000000000007'::uuid, id, 5, 20482, 102410 from presentaciones where sku = '03S-bolsa-1000';

-- Pedido 8 — Patricia por correo, en preparación
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000008'::uuid, id, 2, 14700, 29400 from presentaciones where sku = '01-doypack-500'
union all
select '44444444-0000-0000-0000-000000000008'::uuid, id, 2, 13700, 27400 from presentaciones where sku = '02-doypack-400';

-- Pedido 9 — Puelche en cola de producción
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000009'::uuid, id, 60, 16264, 975840 from presentaciones where sku = '01-granel-1000'
union all
select '44444444-0000-0000-0000-000000000009'::uuid, id, 40, 15162, 606480 from presentaciones where sku = '02-granel-1000';

-- Pedido 10 — Viki Aragon pendiente
insert into items_pedido (pedido_id, presentacion_id, cantidad, precio_unitario, subtotal)
select '44444444-0000-0000-0000-000000000010'::uuid, id, 3, 8200, 24600 from presentaciones where sku = '03-doypack-250'
union all
select '44444444-0000-0000-0000-000000000010'::uuid, id, 2, 7500, 15000 from presentaciones where sku = '03T-doypack-250'
union all
select '44444444-0000-0000-0000-000000000010'::uuid, id, 1, 5100, 5100 from presentaciones where sku = '03P-doypack-100';

-- CONTINGENCIA de ejemplo en el pedido 9
insert into contingencias (pedido_id, tipo, descripcion, estado) values
  ('44444444-0000-0000-0000-000000000009'::uuid, 'falta_stock_interno', 'Stock de almendra pelada insuficiente para completar el pedido. Se está procesando lote nuevo.', 'en_gestion');

