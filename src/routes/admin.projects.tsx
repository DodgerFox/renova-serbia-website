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
  const mapRef = useRef<HTMLDivElement>(null);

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
        html: `<div style="width:16px;height:16px;background:#f97316;border:2px solid #fff;border-radius:50%"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      projects.forEach((p: { lat: number | null; lng: number | null; title: string }) => {
        if (p.lat == null || p.lng == null || !map) return;
        L.marker([p.lat, p.lng], { icon }).addTo(map).bindPopup(p.title);
      });
    })();
    return () => { map?.remove(); };
  }, [projects]);

  return (
    <div className="h-screen bg-stone-950 text-stone-100 flex flex-col">
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between shrink-0">
        <h1 className="text-lg font-semibold">Объекты</h1>
        <div className="flex gap-2">
          <Link to="/admin/services" className="text-sm px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700">Услуги</Link>
          <Link to="/admin/projects/new" className="text-sm px-3 py-1.5 rounded-lg bg-white text-stone-950">+ Объект</Link>
        </div>
      </header>
      <div className="flex flex-1 min-h-0">
        <div ref={mapRef} className="w-1/2 border-r border-stone-800" />
        <div className="w-1/2 flex flex-col min-h-0">
          <div className="flex border-b border-stone-800 shrink-0">
            <button type="button" onClick={() => setTab("projects")} className={`flex-1 py-2 text-sm ${tab === "projects" ? "bg-stone-800 font-medium" : "text-stone-400"}`}>Объекты</button>
            <button type="button" onClick={() => setTab("masters")} className={`flex-1 py-2 text-sm ${tab === "masters" ? "bg-stone-800 font-medium" : "text-stone-400"}`}>Мастера</button>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {tab === "projects" ? (
              <ul className="space-y-2">
                {projects.length === 0 && <li className="text-stone-400">Объектов пока нет.</li>}
                {projects.map((p: { id: string; title: string; city: string | null; status: string; start_date: string | null }) => {
                  const statusLabel = p.status === "active" ? "В работе" : p.status === "paused" ? "На паузе" : p.status === "done" ? "Завершён" : "Планируется";
                  const statusColor = p.status === "active" ? "text-emerald-400" : p.status === "paused" ? "text-amber-400" : p.status === "done" ? "text-stone-500" : "text-blue-400";
                  return (
                    <li key={p.id}>
                      <Link to="/admin/projects/$id" params={{ id: p.id }} className="block rounded-lg border border-stone-800 p-3 hover:bg-stone-900">
                        <div className="font-medium">{p.title}</div>
                        <div className="text-sm text-stone-400">{p.city ?? "—"} · <span className={statusColor}>{statusLabel}</span>{p.status === "planned" && p.start_date ? ` · ${p.start_date}` : ""}</div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="space-y-2">
                {masters.map((m: { id: string; name: string; status: string | null; telegram: string | null; specs: string[] }) => (
                  <li key={m.id} className="rounded-lg border border-stone-800 p-3">
                    <div className="font-medium">{m.name}</div>
                    <div className="text-sm text-stone-400">{m.specs.slice(0, 2).join(", ") || "—"} · {m.status ?? "—"}{m.telegram ? ` · ${m.telegram}` : ""}</div>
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