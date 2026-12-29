import { getSql } from "@/lib/db";

export type Project = {
  id: string;
  title: string;
  address: string | null;
  city: string | null;
  lat: number | null;
  lng: number | null;
  estimate: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  notes: string | null;
  master_ids: string[];
  created_at: string;
  updated_at: string;
};

export type Master = {
  id: string;
  name: string;
  phone: string | null;
  city: string | null;
  specs: string[];
  status: string | null;
  avatar: string | null;
  category: string | null;
  telegram: string | null;
};

export async function listProjects(): Promise<Project[]> {
  const sql = await getSql();
  try {
    return await sql<Project>`
      select id, title, address, city, lat, lng, estimate, start_date, end_date,
             status, notes, master_ids, photos, created_at, updated_at
      from projects
      order by updated_at desc
    `;
  } catch {
    return sql<Project>`
      select id, title, address, city, lat, lng, estimate, start_date, end_date,
             status, notes, master_ids, created_at, updated_at
      from projects
      order by updated_at desc
    `;
  }
}

export async function getProject(id: string): Promise<Project | null> {
  const sql = await getSql();
  try {
    const rows = await sql<Project>`
      select id, title, address, city, lat, lng, estimate, start_date, end_date,
             status, notes, master_ids, photos, created_at, updated_at
      from projects where id = ${id}
    `;
    return rows[0] ?? null;
  } catch {
    const rows = await sql<Project>`
      select id, title, address, city, lat, lng, estimate, start_date, end_date,
             status, notes, master_ids, created_at, updated_at
      from projects where id = ${id}
    `;
    return rows[0] ?? null;
  }
}

export async function upsertProject(p: Partial<Project> & { title: string; photos?: string }): Promise<string> {
  const sql = await getSql();
  const id = p.id ?? crypto.randomUUID();
  try {
    await sql`
      insert into projects (id, title, address, city, lat, lng, estimate, start_date, end_date, status, notes, master_ids, photos, updated_at)
      values (
        ${id}, ${p.title}, ${p.address ?? null}, ${p.city ?? null},
        ${p.lat ?? null}, ${p.lng ?? null}, ${p.estimate ?? null},
        ${p.start_date ?? null}, ${p.end_date ?? null}, ${p.status ?? "planned"},
        ${p.notes ?? null}, ${p.master_ids ?? []}, ${p.photos ?? null}, now()
      )
      on conflict (id) do update set
        title = coalesce(excluded.title, projects.title),
        address = coalesce(excluded.address, projects.address),
        city = coalesce(excluded.city, projects.city),
        lat = coalesce(excluded.lat, projects.lat),
        lng = coalesce(excluded.lng, projects.lng),
        estimate = coalesce(excluded.estimate, projects.estimate),
        start_date = coalesce(excluded.start_date, projects.start_date),
        end_date = coalesce(excluded.end_date, projects.end_date),
        status = coalesce(excluded.status, projects.status),
        notes = coalesce(excluded.notes, projects.notes),
        master_ids = coalesce(excluded.master_ids, projects.master_ids),
        photos = coalesce(excluded.photos, projects.photos),
        updated_at = now()
    `;
  } catch {
    await sql`
      insert into projects (id, title, address, city, lat, lng, estimate, start_date, end_date, status, notes, master_ids, updated_at)
      values (
        ${id}, ${p.title}, ${p.address ?? null}, ${p.city ?? null},
        ${p.lat ?? null}, ${p.lng ?? null}, ${p.estimate ?? null},
        ${p.start_date ?? null}, ${p.end_date ?? null}, ${p.status ?? "planned"},
        ${p.notes ?? null}, ${p.master_ids ?? []}, now()
      )
      on conflict (id) do update set
        title = coalesce(excluded.title, projects.title),
        address = coalesce(excluded.address, projects.address),
        updated_at = now()
    `;
  }
  return id;
}

export async function deleteProject(id: string): Promise<void> {
  const sql = await getSql();
  await sql`delete from projects where id = ${id}`;
}

export async function fetchMasters(): Promise<Master[]> {
  const token = process.env.NOTION_TOKEN;
  const ds = process.env.NOTION_MASTERS_DS ?? "41f875c3-1cff-81d0-8816-e5bf767faba3";
  if (!token) return [];
  const res = await fetch(`https://api.notion.com/v1/databases/${ds}/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ page_size: 100 }),
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { results: Array<{ id: string; properties: Record<string, unknown> }> };
  return data.results.map((page) => {
    const props = page.properties as Record<string, { title?: Array<{ plain_text: string }>; phone_number?: string; rich_text?: Array<{ plain_text: string }>; multi_select?: Array<{ name: string }>; select?: { name: string }; files?: Array<{ file?: { url: string }; external?: { url: string } }> }>;
    const title = props.Name?.title?.[0]?.plain_text ?? "Без имени";
    const avatarFile = props["Аватар"]?.files?.[0];
    const avatar = avatarFile?.file?.url ?? avatarFile?.external?.url ?? null;
    return {
      id: page.id,
      name: title,
      phone: props["Телефон"]?.phone_number ?? null,
      city: props["Район/Город"]?.rich_text?.[0]?.plain_text ?? null,
      specs: props["Специализация"]?.multi_select?.map((s) => s.name) ?? [],
      status: props["Статус"]?.select?.name ?? null,
      avatar,
      category: props["Категория"]?.select?.name ?? null,
      telegram: props["Telegram"]?.rich_text?.[0]?.plain_text ?? null,
    };
  });
}
