-- Services catalog, rooms, work items, payments.

create table if not exists services (
  id text primary key,
  name text not null,
  unit text not null default 'm2',
  default_rate numeric,
  created_at timestamptz not null default now()
);

create table if not exists rooms (
  id text primary key,
  project_id text not null references projects(id) on delete cascade,
  name text not null,
  area numeric
);

create index if not exists rooms_project_idx on rooms (project_id);

create table if not exists work_items (
  id text primary key,
  project_id text not null references projects(id) on delete cascade,
  room_id text references rooms(id) on delete set null,
  service_id text references services(id),
  master_id text,
  rate_type text not null default 'm2',
  rate numeric not null default 0,
  quantity numeric not null default 1,
  client_amount numeric,
  start_date date,
  deadline date,
  status text not null default 'planned',
  created_at timestamptz not null default now()
);

create index if not exists work_items_project_idx on work_items (project_id);

create table if not exists payments (
  id text primary key,
  work_item_id text not null references work_items(id) on delete cascade,
  type text not null,
  amount numeric not null,
  date date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists payments_work_idx on payments (work_item_id);
