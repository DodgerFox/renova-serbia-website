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
        <div className="w-[45%] flex flex-col min-h-0 bg-[#111] border-l border-stone-800/50">
          <div className="flex items-center gap-2 p-3 border-b border-stone-800/50 shrink-0">
            <button type="button" onClick={() => setTab("projects")} className={`px-3 py-1 rounded-full text-xs ${tab === "projects" ? "bg-white text-stone-950 font-medium" : "bg-stone-800 text-stone-400"}`}>Объекты</button>
            <button type="button" onClick={() => setTab("masters")} className={`px-3 py-1 rounded-full text-xs ${tab === "masters" ? "bg-white text-stone-950 font-medium" : "bg-stone-800 text-stone-400"}`}>Мастера</button>
            {tab === "projects" && (
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="ml-auto text-xs rounded-full bg-stone-800 border-0 px-2 py-1 text-stone-300">
                <option value="all">Все</option>
                <option value="planned">Планируется</option>
                <option value="active">В работе</option>
                <option value="paused">На паузе</option>
                <option value="done">Завершён</option>
              </select>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {tab === "projects" ? (
              <ul className="space-y-1">
                {filteredProjects.length === 0 && <li className="text-stone-500 text-sm p-2">Ничего не найдено</li>}
                {filteredProjects.map((p: { id: string; title: string; city: string | null; status: string; start_date: string | null }) => {
                  const statusLabel = p.status === "active" ? "В работе" : p.status === "paused" ? "На паузе" : p.status === "done" ? "Завершён" : "Планируется";
                  const dot = p.status === "active" ? "bg-emerald-400" : p.status === "paused" ? "bg-amber-400" : p.status === "done" ? "bg-stone-600" : "bg-blue-400";
                  return (
                    <li key={p.id}>
                      <Link to="/admin/projects/$id" params={{ id: p.id }} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-stone-800/50">
                        <span className={`size-2 rounded-full ${dot}`} />
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{p.title}</div>
                          <div className="text-xs text-stone-500">{p.city ?? "—"} · {statusLabel}{p.status === "planned" && p.start_date ? ` · ${p.start_date}` : ""}</div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="space-y-1">
                {filteredMasters.length === 0 && <li className="text-stone-500 text-sm p-2">Ничего не найдено</li>}
                {filteredMasters.map((m: { id: string; name: string; status: string | null; telegram: string | null; specs: string[] }) => (
                  <li key={m.id} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-stone-800/50">
                    <span className="size-8 rounded-full bg-stone-800 grid place-items-center text-xs">{m.name[0]}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{m.name}</div>
                      <div className="text-xs text-stone-500">{m.specs.slice(0, 2).join(", ") || "—"}{m.telegram ? ` · ${m.telegram}` : ""}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}