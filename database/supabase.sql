create extension if not exists pgcrypto;

create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'Operations Manager',
  created_at timestamptz not null default now()
);

create table if not exists workers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  login_email text not null unique,
  password_hash text not null,
  status text not null default 'Available',
  created_at timestamptz not null default now()
);

create table if not exists inventory_items (
  id uuid primary key default gen_random_uuid(),
  item_code text not null unique,
  type text not null,
  available_qty integer not null default 0 check (available_qty >= 0),
  rented_qty integer not null default 0 check (rented_qty >= 0),
  condition text not null default 'Good',
  status text not null default 'Available',
  location text not null,
  reorder_point integer not null default 0 check (reorder_point >= 0),
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  task_code text not null unique,
  type text not null default 'Delivery',
  status text not null default 'Pending',
  customer text not null,
  address text not null,
  worker_id uuid not null references workers(id),
  scheduled_at timestamptz not null,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists task_items (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  inventory_item_id uuid not null references inventory_items(id),
  quantity integer not null check (quantity > 0)
);

create table if not exists damage_reports (
  id uuid primary key default gen_random_uuid(),
  item_id uuid references inventory_items(id),
  reported_by text not null,
  severity text not null,
  status text not null default 'Reported',
  description text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists activity_events (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  status text not null default 'info',
  created_at timestamptz not null default now()
);

create or replace function create_delivery_task(task_payload jsonb, assigned_items jsonb)
returns uuid
language plpgsql
security definer
as $$
declare
  new_task_id uuid;
  item record;
  current_available integer;
begin
  if jsonb_array_length(assigned_items) = 0 then
    raise exception 'At least one inventory item is required';
  end if;

  insert into tasks (task_code, type, status, customer, address, worker_id, scheduled_at)
  values (
    task_payload->>'task_code',
    coalesce(task_payload->>'type', 'Delivery'),
    'Pending',
    task_payload->>'customer',
    task_payload->>'address',
    (task_payload->>'worker_id')::uuid,
    (task_payload->>'scheduled_at')::timestamptz
  )
  returning id into new_task_id;

  for item in
    select
      (value->>'inventory_item_id')::uuid as inventory_item_id,
      (value->>'quantity')::integer as quantity
    from jsonb_array_elements(assigned_items)
  loop
    select available_qty
      into current_available
      from inventory_items
      where id = item.inventory_item_id
      for update;

    if current_available is null then
      raise exception 'Inventory item % not found', item.inventory_item_id;
    end if;

    if current_available < item.quantity then
      raise exception 'Insufficient inventory for item %', item.inventory_item_id;
    end if;

    update inventory_items
      set
        available_qty = available_qty - item.quantity,
        rented_qty = rented_qty + item.quantity,
        status = case
          when available_qty - item.quantity <= reorder_point then 'Low Stock'
          else status
        end
      where id = item.inventory_item_id;

    insert into task_items (task_id, inventory_item_id, quantity)
    values (new_task_id, item.inventory_item_id, item.quantity);
  end loop;

  insert into activity_events (message, status)
  values ('Delivery task ' || (task_payload->>'task_code') || ' assigned to worker', 'info');

  return new_task_id;
end;
$$;
