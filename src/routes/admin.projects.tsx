import { createFileRoute, redirect, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { getAdminSession, listProjectsFn, getProjectFormData } from "@/lib/admin/admin.functions";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/admin/projects")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  loader: async () => {
    const projects = await listProjectsFn();
    const { masters } = await getProjectFormData({ data: "new" });
    return { projects, masters };
  },
  component: ProjectsLayout,
});

function ProjectsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname !== "/admin/projects") return <Outlet />;
  return <ProjectsList />;
}

function ProjectsList() {
  const { projects, masters } = Route.useLoaderData();
  const [tab, setTab] = useState<"projects" | "masters">("projects");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const mapRef = useRef<HTMLDivElement>(null);

  const q = query.toLowerCase();
  const filteredProjects = projects.filter((p: { title: string; city: string | null; status: string }) =>
    (statusFilter === "all" || p.status === statusFilter) &&
    (p.title.toLowerCase().includes(q) || (p.city ?? "").toLowerCase().includes(q))
  );
  const filteredMasters = masters.filter((m: { name: string; specs: string[]; telegram: string | null }) =>
    m.name.toLowerCase().includes(q) || m.specs.some((s) => s.toLowerCase().includes(q)) || (m.telegram ?? "").toLowerCase().includes(q)
  );

  const events = projects
    .filter((p: { start_date: string | null; status: string }) => p.start_date && p.status === "planned")
    .map((p: { title: string; start_date: string }) => ({ type: "start" as const, title: `Старт: ${p.title}`, date: p.start_date }))
    .sort((a: { date: string }, b: { date: string }) => a.date.localeCompare(b.date));

  useEffect(() => {
    if (!mapRef.current) return;
    let map: import("leaflet").Map | null = null;
    (async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      map = L.map(mapRef.current!, { attributionControl: false }).setView([44.8, 20.5], 11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
      const icon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#22c55e;border:2px solid #fff;border-radius:50%;box-shadow:0 0 8px #22c55e"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      filteredProjects.forEach((p: { lat: number | null; lng: number | null; title: string }) => {
        if (p.lat == null || p.lng == null || !map) return;
        L.marker([p.lat, p.lng], { icon }).addTo(map).bindPopup(p.title);
      });
    })();
    return () => { map?.remove(); };
  }, [filteredProjects]);

  return (
    <div className="h-screen bg-[#0d0d0d] text-stone-100 flex flex-col">
      <header className="border-b border-stone-800/50 px-4 py-2.5 flex items-center gap-4 shrink-0">
        <span className="font-semibold text-sm">NOVA</span>
        <div className="flex-1 relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск объектов, мастеров..."
            className="w-full max-w-md rounded-full bg-stone-900/80 border border-stone-700/50 px-4 py-1.5 text-sm placeholder:text-stone-500"
          />
        </div>
        <Link to="/admin/services" className="text-xs px-3 py-1.5 rounded-full bg-stone-800/80 hover:bg-stone-700">Услуги</Link>
        <Link to="/admin/projects/new" className="text-xs px-3 py-1.5 rounded-full bg-white text-stone-950 font-medium">+ Объект</Link>
      </header>
      <div className="flex flex-1 min-h-0">
        <div ref={mapRef} className="w-[55%]" />
        <div className="w-[45%] flex flex-col min-h-0 bg-[#111] border-l border-stone-800/50 overflow-y-auto p-3 space-y-3">
          <div className="flex items-center gap-2 shrink-0">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-xs rounded-full bg-stone-800 border-0 px-3 py-1 text-stone-300">
              <option value="all">Все статусы</option>
              <option value="planned">Планируется</option>
              <option value="active">В работе</option>
              <option value="paused">На паузе</option>
              <option value="done">Завершён</option>
            </select>
          </div>

          <Widget title="Объекты" count={filteredProjects.length}>
            {filteredProjects.slice(0, 5).map((p: { id: string; title: string; city: string | null; status: string; start_date: string | null }) => {
              const dot = p.status === "active" ? "bg-emerald-400" : p.status === "paused" ? "bg-amber-400" : p.status === "done" ? "bg-stone-600" : "bg-blue-400";
              return (
                <Link key={p.id} to="/admin/projects/$id" params={{ id: p.id }} className="flex items-center gap-3 py-2 hover:bg-stone-800/30 rounded-lg px-1 -mx-1">
                  <span className={`size-2 rounded-full shrink-0 ${dot}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{p.title}</div>
                    <div className="text-xs text-stone-500">{p.city ?? "—"}{p.start_date ? ` · ${p.start_date}` : ""}</div>
                  </div>
                </Link>
              );
            })}
            {filteredProjects.length === 0 && <div className="text-xs text-stone-500 py-2">Нет объектов</div>}
          </Widget>

          <Widget title="Мастера" count={filteredMasters.length}>
            {filteredMasters.slice(0, 5).map((m: { id: string; name: string; status: string | null; telegram: string | null; specs: string[]; avatar: string | null }) => (
              <div key={m.id} className="flex items-center gap-3 py-2">
                {m.avatar ? <img src={m.avatar} alt="" className="size-9 rounded-lg object-cover shrink-0" /> : <span className="size-9 rounded-lg bg-stone-800 grid place-items-center text-sm shrink-0">{m.name[0]}</span>}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{m.name}</div>
                  <div className="text-xs text-stone-500">{m.specs[0] ?? "—"}{m.telegram ? ` · ${m.telegram}` : ""}</div>
                </div>
                <span className={`size-2 rounded-full shrink-0 ${m.status === "Доступен" ? "bg-emerald-400" : "bg-amber-400"}`} />
              </div>
            ))}
            {filteredMasters.length === 0 && <div className="text-xs text-stone-500 py-2">Нет мастеров</div>}
          </Widget>

          <Widget title="События" count={events.length}>
            {events.slice(0, 5).map((e, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <span className="size-2 rounded-full bg-blue-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm truncate">{e.title}</div>
                  <div className="text-xs text-stone-500">{e.date}</div>
                </div>
              </div>
            ))}
            {events.length === 0 && <div className="text-xs text-stone-500 py-2">Нет событий</div>}
          </Widget>
        </div>
      </div>
    </div>
  );
}
function Widget({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[#1a1a1a] border border-stone-800/50 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-xs text-stone-500">{count}</span>
      </div>
      {children}
    </div>
  );
}
