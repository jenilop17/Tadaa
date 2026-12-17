-- No lifetime membership order cap; prevent abuse with a rolling test rate limit.
create or replace function public.tadaa_place_demo_order(p_request_id uuid, p_city text, p_fulfillment text, p_items jsonb)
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
  if (select count(*) from public.tadaa_demo_orders where owner_id = v_uid and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'Please wait before placing another demo order';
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
