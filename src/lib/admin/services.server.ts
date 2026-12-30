import { getSql } from "@/lib/db";

export type Service = {
  id: string;
  name: string;
  unit: string;
  default_rate: number | null;
};

export type Room = {
  id: string;
  project_id: string;
  name: string;
  area: number | null;
};

export type WorkItem = {
  id: string;
  project_id: string;
  room_id: string | null;
  service_id: string | null;
  master_id: string | null;
  rate_type: string;
  rate: number;
  quantity: number;
  client_amount: number | null;
  start_date: string | null;
  deadline: string | null;
  status: string;
};

export type Payment = {
  id: string;
  work_item_id: string;
  type: string;
  amount: number;
  date: string;
  note: string | null;
};

function id() {
  return crypto.randomUUID();
}

export async function listServices(): Promise<Service[]> {
  const sql = await getSql();
  return sql`select id, name, unit, default_rate from services order by name`;
}

export async function saveService(data: { id?: string; name: string; unit: string; default_rate?: number | null }): Promise<Service> {
  const sql = await getSql();
  const sid = data.id || id();
  await sql`insert into services (id, name, unit, default_rate) values (${sid}, ${data.name}, ${data.unit}, ${data.default_rate ?? null})
    on conflict (id) do update set name = ${data.name}, unit = ${data.unit}, default_rate = ${data.default_rate ?? null}`;
  const rows = await sql<Service>`select id, name, unit, default_rate from services where id = ${sid}`;
  return rows[0];
}

export async function deleteService(sid: string): Promise<void> {
  const sql = await getSql();
  await sql`delete from services where id = ${sid}`;
}

export async function listRooms(projectId: string): Promise<Room[]> {
  const sql = await getSql();
  return sql`select id, project_id, name, area from rooms where project_id = ${projectId} order by name`;
}

export async function saveRoom(data: { id?: string; project_id: string; name: string; area?: number | null }): Promise<Room> {
  const sql = await getSql();
  const rid = data.id || id();
  await sql`insert into rooms (id, project_id, name, area) values (${rid}, ${data.project_id}, ${data.name}, ${data.area ?? null})
    on conflict (id) do update set name = ${data.name}, area = ${data.area ?? null}`;
  const rows = await sql<Room>`select id, project_id, name, area from rooms where id = ${rid}`;
  return rows[0];
}

export async function deleteRoom(rid: string): Promise<void> {
  const sql = await getSql();
  await sql`delete from rooms where id = ${rid}`;
}

export async function listWorkItems(projectId: string): Promise<WorkItem[]> {
  const sql = await getSql();
  return sql`select id, project_id, room_id, service_id, master_id, rate_type, rate, quantity, client_amount, start_date, deadline, status
    from work_items where project_id = ${projectId} order by created_at`;
}

export async function saveWorkItem(data: Partial<WorkItem> & { project_id: string; description?: string; photos?: string }): Promise<WorkItem> {
  const sql = await getSql();
  const wid = data.id || id();
  await sql`insert into work_items (id, project_id, room_id, service_id, master_id, rate_type, rate, quantity, client_amount, start_date, deadline, status, description, photos)
    values (${wid}, ${data.project_id}, ${data.room_id ?? null}, ${data.service_id ?? null}, ${data.master_id ?? null},
      ${data.rate_type ?? "m2"}, ${data.rate ?? 0}, ${data.quantity ?? 1}, ${data.client_amount ?? null},
      ${data.start_date ?? null}, ${data.deadline ?? null}, ${data.status ?? "planned"}, ${data.description ?? null}, ${data.photos ?? null})
    on conflict (id) do update set 
      room_id = coalesce(excluded.room_id, work_items.room_id), 
      service_id = coalesce(excluded.service_id, work_items.service_id),
      master_id = coalesce(excluded.master_id, work_items.master_id), 
      rate_type = coalesce(excluded.rate_type, work_items.rate_type), 
      rate = coalesce(excluded.rate, work_items.rate),
      quantity = coalesce(excluded.quantity, work_items.quantity), 
      client_amount = coalesce(excluded.client_amount, work_items.client_amount),
      start_date = coalesce(excluded.start_date, work_items.start_date), 
      deadline = coalesce(excluded.deadline, work_items.deadline), 
      status = coalesce(excluded.status, work_items.status),
      description = coalesce(excluded.description, work_items.description), 
      photos = coalesce(excluded.photos, work_items.photos)`;
  const rows = await sql<WorkItem>`select * from work_items where id = ${wid}`;
  return rows[0];
}

export async function deleteWorkItem(wid: string): Promise<void> {
  const sql = await getSql();
  await sql`delete from work_items where id = ${wid}`;
}

export async function listPayments(workItemId: string): Promise<Payment[]> {
  const sql = await getSql();
  return sql`select id, work_item_id, type, amount, date, note from payments where work_item_id = ${workItemId} order by date`;
}

export async function deletePayment(pid: string): Promise<void> {
  const sql = await getSql();
  await sql`delete from payments where id = ${pid}`;
}

export async function savePayment(data: { id?: string; work_item_id: string; type: string; amount: number; date?: string; note?: string }): Promise<Payment> {
  const sql = await getSql();
  const pid = data.id || id();
  await sql`insert into payments (id, work_item_id, type, amount, date, note)
    values (${pid}, ${data.work_item_id}, ${data.type}, ${data.amount}, ${data.date ?? new Date().toISOString().slice(0, 10)}, ${data.note ?? null})`;
  const rows = await sql<Payment>`select id, work_item_id, type, amount, date, note from payments where id = ${pid}`;
  return rows[0];
}
