-- All persisted orders are explicitly sample orders, not commercial orders.
create schema if not exists tadaa_private;
revoke all on schema tadaa_private from public, anon, authenticated;
create table tadaa_private.demo_menu (
  id text primary key,
  name text not null,
  restaurant text not null,
  price integer not null check (price > 0)
);
revoke all on tadaa_private.demo_menu from public, anon, authenticated;
insert into tadaa_private.demo_menu (id, name, restaurant, price) values
  ('butter-chicken', 'Butter Chicken & Naan', 'Tandoor Table', 329),
  ('paneer-wrap', 'Paneer Tikka Wrap', 'Tandoor Table', 189),
  ('margherita', 'Classic Margherita', 'Crust & Co.', 289),
  ('veggie-burger', 'Crispy Veggie Burger', 'Crust & Co.', 219),
  ('masala-dosa', 'Golden Masala Dosa', 'South Street', 159),
  ('steamed-momos', 'Steamed Veg Momos', 'South Street', 149);

create table public.tadaa_demo_orders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  city text not null check (city in ('Ahmedabad','Anand','Vadodara')),
  fulfillment text not null check (fulfillment in ('delivery','pickup')),
  lines jsonb not null check (jsonb_typeof(lines) = 'array'),
  subtotal integer not null check (subtotal > 0),
  delivery_fee integer not null check (delivery_fee in (0,35)),
  total integer not null check (total = subtotal + delivery_fee),
  status text not null default 'placed' check (status = 'placed'),
  created_at timestamptz not null default now(),
  unique (owner_id, request_id)
);
create index tadaa_order_owner_created on public.tadaa_demo_orders(owner_id, created_at desc);
alter table public.tadaa_demo_orders enable row level security;
revoke all on public.tadaa_demo_orders from public, anon, authenticated;
grant select on public.tadaa_demo_orders to authenticated;
create policy own_demo_orders on public.tadaa_demo_orders
  for select to authenticated using ((select auth.uid()) = owner_id);

-- Only this narrow function can insert. Never accept owner, price, totals,
-- restaurant role, or commercial fulfilment status from the browser.
create function public.tadaa_place_demo_order(p_request_id uuid, p_city text, p_fulfillment text, p_items jsonb)
returns public.tadaa_demo_orders
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_entry jsonb;
  v_dish tadaa_private.demo_menu%rowtype;
  v_qty integer;
  v_ids text[] := array[]::text[];
  v_lines jsonb := '[]'::jsonb;
  v_subtotal integer := 0;
  v_fee integer;
  v_order public.tadaa_demo_orders%rowtype;
begin
  if v_uid is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  if p_request_id is null then raise exception 'Request ID required'; end if;
  select * into v_order from public.tadaa_demo_orders where owner_id = v_uid and request_id = p_request_id;
  if found then return v_order; end if;
  if p_city is null or p_city not in ('Ahmedabad','Anand','Vadodara')
      or p_fulfillment is null or p_fulfillment not in ('delivery','pickup')
      or p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Invalid basket';
  end if;
  if jsonb_array_length(p_items) not between 1 and 6 then raise exception 'Invalid basket size'; end if;
  -- Serialize per-account placement to bound the free demo and avoid duplicate retries.
  perform pg_advisory_xact_lock(hashtextextended(v_uid::text, 0));
  select * into v_order from public.tadaa_demo_orders where owner_id = v_uid and request_id = p_request_id;
  if found then return v_order; end if;
  if (select count(*) from public.tadaa_demo_orders where owner_id = v_uid) >= 100 then
    raise exception 'Demo order limit reached';
  end if;
  for v_entry in select value from jsonb_array_elements(p_items) loop
    if jsonb_typeof(v_entry) <> 'object'
       or jsonb_typeof(v_entry->'qty') is distinct from 'number'
       or coalesce(v_entry->>'qty','') !~ '^(10|[1-9])$'
       or jsonb_typeof(v_entry->'id') is distinct from 'string' then
      raise exception 'Invalid item';
    end if;
    v_qty := (v_entry->>'qty')::integer;
    select * into v_dish from tadaa_private.demo_menu where id = v_entry->>'id';
    if not found or v_dish.id = any(v_ids) then raise exception 'Unknown or duplicate item'; end if;
    v_ids := array_append(v_ids, v_dish.id);
    v_lines := v_lines || jsonb_build_array(jsonb_build_object('id',v_dish.id,'name',v_dish.name,'restaurant',v_dish.restaurant,'price',v_dish.price,'qty',v_qty));
    v_subtotal := v_subtotal + v_dish.price * v_qty;
  end loop;
  v_fee := case when p_fulfillment = 'delivery' then 35 else 0 end;
  insert into public.tadaa_demo_orders(owner_id,request_id,city,fulfillment,lines,subtotal,delivery_fee,total)
  values(v_uid,p_request_id,p_city,p_fulfillment,v_lines,v_subtotal,v_fee,v_subtotal+v_fee)
  returning * into v_order;
  return v_order;
end;
$$;
revoke all on function public.tadaa_place_demo_order(uuid,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.tadaa_place_demo_order(uuid,text,text,jsonb) to authenticated;
