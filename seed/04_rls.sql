-- ============================================================
-- 04_rls.sql — Políticas mínimas para el admin autenticado
-- Requiere: usuarios autenticados con fila en public.usuarios
-- ============================================================

-- Helper: el usuario Auth tiene perfil activo
create or replace function public.es_usuario_activo()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.usuarios u
    where u.id = auth.uid()
      and u.activo = true
  );
$$;

revoke all on function public.es_usuario_activo() from public;
grant execute on function public.es_usuario_activo() to authenticated;

-- Catálogo y operación: lectura/escritura para usuarios activos
do $$
declare
  t text;
begin
  foreach t in array array[
    'productos',
    'presentaciones',
    'precios',
    'clientes',
    'contactos',
    'direcciones_entrega',
    'pedidos',
    'items_pedido',
    'contingencias',
    'vendedores',
    'proveedores',
    'roles',
    'rol_permisos',
    'usuarios'
  ]
  loop
    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "%s_select_activo" on public.%I', t, t);
    execute format(
      'create policy "%s_select_activo" on public.%I for select to authenticated using (public.es_usuario_activo())',
      t, t
    );

    -- usuarios: solo lectura propia + admin write lo afinamos después
    if t = 'usuarios' then
      execute format('drop policy if exists "%s_update_self" on public.%I', t, t);
      execute format(
        'create policy "%s_update_self" on public.%I for update to authenticated using (id = auth.uid()) with check (id = auth.uid())',
        t, t
      );
    elsif t in ('roles', 'rol_permisos') then
      -- solo lectura de roles/permisos por ahora
      null;
    else
      execute format('drop policy if exists "%s_insert_activo" on public.%I', t, t);
      execute format(
        'create policy "%s_insert_activo" on public.%I for insert to authenticated with check (public.es_usuario_activo())',
        t, t
      );

      execute format('drop policy if exists "%s_update_activo" on public.%I', t, t);
      execute format(
        'create policy "%s_update_activo" on public.%I for update to authenticated using (public.es_usuario_activo()) with check (public.es_usuario_activo())',
        t, t
      );

      execute format('drop policy if exists "%s_delete_activo" on public.%I', t, t);
      execute format(
        'create policy "%s_delete_activo" on public.%I for delete to authenticated using (public.es_usuario_activo())',
        t, t
      );
    end if;
  end loop;
end $$;
