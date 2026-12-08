-- Admin: projects (objects) and secure sessions.
-- Password hash lives in ADMIN_PASSWORD_HASH env (bcrypt).
-- Sessions are stored hashed; cookie is HTTP-only, Secure, SameSite=Strict.

create table if not exists admin_sessions (
  id text primary key,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  ip text,
  user_agent text
);

create index if not exists admin_sessions_expires_idx on admin_sessions (expires_at);

create table if not exists admin_login_attempts (
  id serial primary key,
  ip text not null,
  attempted_at timestamptz not null default now(),
  success boolean not null default false
);

create index if not exists admin_login_attempts_ip_idx on admin_login_attempts (ip, attempted_at);

create table if not exists projects (
  id text primary key,
  title text not null,
  address text,
  city text,
  lat double precision,
  lng double precision,
  estimate text,
  start_date date,
  end_date date,
  status text not null default 'planned',
  notes text,
  master_ids text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_city_idx on projects (city);
create index if not exists projects_status_idx on projects (status);
