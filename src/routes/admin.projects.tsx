import { createFileRoute, redirect, Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getAdminSession, listProjectsFn, getProjectFormData, saveWorkItemFn, savePaymentFn, listServicesFn, listWorkItemsFn, deleteWorkItemFn, listPaymentsFn } from "@/lib/admin/admin.functions";

export const Route = createFileRoute("/admin/projects")({
  validateSearch: (search: Record<string, unknown>) => ({ selected: search.selected as string | undefined }),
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
  const navigate = useNavigate();
  const { projects, masters } = Route.useLoaderData();
  const { selected: selectedId } = Route.useSearch();
  const [tab, setTab] = useState<"projects" | "masters">("projects");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [allWorks, setAllWorks] = useState<{ master_id: string | null; status: string; start_date: string | null; deadline: string | null }[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [paymentWork, setPaymentWork] = useState<{ id: string; amount: number; title: string } | null>(null);
  
  useEffect(() => {
    // Load works for all projects to determine busy masters
    Promise.all(projects.map((p) => listWorkItemsFn({ data: p.id }))).then((results) => {
      setAllWorks(results.flat());
    });
  }, [projects]);
  const [selected, setSelected] = useState<{ type: "project" | "master"; id: string } | null>(selectedId ? { type: "project", id: selectedId } : null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([20.5, 44.8]);
  const [mapZoom, setMapZoom] = useState(10);
  const [notifications, setNotifications] = useState<{ id: string; text: string; type: string; workId?: string }[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [expanded, setExpanded] = useState<"projects" | "masters" | "events" | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<import("maplibre-gl").Map | null>(null);

  const q = query.toLowerCase();
  const filteredProjects = projects.filter((p: { title: string; city: string | null; status: string }) =>
    (statusFilter === "all" || p.status === statusFilter) &&
    (p.title.toLowerCase().includes(q) || (p.city ?? "").toLowerCase().includes(q))
  );
  const filteredMasters = masters.filter((m: { name: string; specs: string[]; telegram: string | null }) =>
    m.name.toLowerCase().includes(q) || m.specs.some((s) => s.toLowerCase().includes(q)) || (m.telegram ?? "").toLowerCase().includes(q)
  );

  const events = [
    ...projects.filter((p: { start_date: string | null; status: string }) => p.start_date && p.status === "planned").map((p: { title: string; start_date: string }) => ({ type: "start" as const, title: `Старт: ${p.title}`, date: p.start_date })),
    ...allWorks.filter((w) => w.deadline).map((w) => ({ type: "deadline" as const, title: `Дедлайн работы`, date: w.deadline! })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  useEffect(() => {
    if (!mapRef.current) return;
    let map: import("maplibre-gl").Map | null = null;
    (async () => {
      const maplibregl = await import("maplibre-gl");
      await import("maplibre-gl/dist/maplibre-gl.css");
      map = new maplibregl.Map({
        container: mapRef.current!,
        style: "https://tiles.openfreemap.org/styles/dark",
        center: mapCenter,
        zoom: mapZoom,
        attributionControl: false,
      });
      mapInstance.current = map;
      for (const p of filteredProjects as { lat: number | null; lng: number | null; title: string; city: string | null }[]) {
        if (!map) continue;
        let lat = p.lat, lng = p.lng;
        if (lat == null || lng == null) {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent((p.city || p.title) + ", Serbia")}&format=json&limit=1`);
            const data = await res.json();
            if (data[0]) { lat = Number(data[0].lat); lng = Number(data[0].lon); }
          } catch {}
        }
        if (lat != null && lng != null) {
          const el = document.createElement("div");
          el.style.cssText = "width:12px;height:12px;background:#22c55e;border:2px solid #fff;border-radius:50%;box-shadow:0 0 6px #22c55e";
          const popup = new maplibregl.Popup({ offset: 10, className: "dark-popup" }).setHTML(`<div style="color:#1a1a1a;font-weight:500;font-size:13px">${p.title}</div>`);
          const marker = new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).setPopup(popup).addTo(map);
          el.style.cursor = "pointer";
          el.onclick = () => { map?.resize(); map?.setCenter([lng!, lat!]); map?.setZoom(17); marker.togglePopup(); };
        }
      }
    })();
    return () => { map?.remove(); };
  }, [filteredProjects, mapCenter, mapZoom]);

  return (
    <div className="h-screen bg-[#0d0d0d] text-stone-100 flex flex-col">
      <header className="border-b border-stone-800/50 px-4 py-2.5 flex items-center gap-4 shrink-0">
        <span className="font-semibold text-sm">NOVA</span>
        <nav className="flex items-center gap-1 text-xs">
          <Link to="/admin/projects" className="px-3 py-1.5 rounded-full bg-stone-800 text-white flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg>
            Обзор
          </Link>
          <button type="button" className="px-3 py-1.5 rounded-full text-stone-400 hover:bg-stone-800 flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
            Карта
          </button>
          <button type="button" className="px-3 py-1.5 rounded-full text-stone-400 hover:bg-stone-800 flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16"/></svg>
            Объекты
          </button>
          <button type="button" className="px-3 py-1.5 rounded-full text-stone-400 hover:bg-stone-800 flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
            Мастера
          </button>
          <button type="button" className="px-3 py-1.5 rounded-full text-stone-400 hover:bg-stone-800 flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            События
          </button>
          <Link to="/admin/services" className="px-3 py-1.5 rounded-full text-stone-400 hover:bg-stone-800 flex items-center gap-1.5">
            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
            Услуги
          </Link>
        </nav>
        <div className="flex-1 relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск объектов, мастеров..."
            className="w-full max-w-md rounded-full bg-stone-900/80 border border-stone-700/50 px-4 py-1.5 text-sm placeholder:text-stone-500"
          />
        </div>
        <Link to="/admin/services" className="text-xs px-3 py-1.5 rounded-full bg-stone-800/80 hover:bg-stone-700">Услуги</Link>
        <div className="relative">
          <button type="button" onClick={() => setShowNotifs(!showNotifs)} className="size-8 rounded-full bg-stone-800/80 hover:bg-stone-700 grid place-items-center relative">
            🔔
            {notifications.length > 0 && <span className="absolute -top-1 -right-1 size-4 rounded-full bg-red-500 text-[10px] grid place-items-center">{notifications.length}</span>}
          </button>
          {showNotifs && (
            <div className="absolute right-0 top-10 w-72 bg-stone-900 border border-stone-700 rounded-xl p-2 shadow-xl z-50">
              {notifications.length === 0 && <div className="text-xs text-stone-500 p-2">Нет уведомлений</div>}
              {notifications.map((n) => (
                <div key={n.id} className="p-2 text-sm border-b border-stone-800 last:border-0">
                  <div>{n.text}</div>
                  {n.type === "prepay" && <button type="button" onClick={() => { setNotifications((ns) => ns.filter((x) => x.id !== n.id)); }} className="text-xs text-emerald-400 mt-1">Получена ✓</button>}
                </div>
              ))}
            </div>
          )}
        </div>
        <Link to="/admin/projects/new" className="text-xs px-3 py-1.5 rounded-full bg-white text-stone-950 font-medium">+ Объект</Link>
      </header>
      <div className="flex flex-1 min-h-0">
        <div ref={mapRef} className="w-[55%] relative">
          <div className="absolute top-3 left-3 z-10">
            <input
              type="text"
              placeholder="Поиск объекта..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-56 rounded-lg bg-stone-900/90 border border-stone-700 px-3 py-2 text-sm placeholder:text-stone-500 focus:outline-none focus:border-stone-500"
            />
          </div>
        </div>
        <div className="w-[45%] flex flex-col min-h-0 bg-[#111] border-l border-stone-800/50 overflow-y-auto p-3 space-y-3">
          <div className="flex items-center gap-2 shrink-0">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-xs rounded-full bg-stone-800 border-0 px-3 py-1 text-stone-300">
              <option value="all">Все статусы</option>
              <option value="planned">Планируется</option>
              <option value="active">В работе</option>
              <option value="paused">На паузе</option>
              <option value="done">Завершён</option>
            </select>
            <button type="button" onClick={() => setShowAdd(true)} className="ml-auto size-7 rounded-full bg-stone-800 hover:bg-stone-700 grid place-items-center text-lg">+</button>
          </div>

          {selected ? (
            <DetailCard selected={selected} projects={projects} masters={masters} events={events} onClose={() => setSelected(null)} onPayment={setPaymentWork} />
          ) : (
            <>
              {(expanded === null || expanded === "projects") && (
              <Widget title="Объекты" icon="⌂" count={filteredProjects.length} onAdd={() => setShowAdd(true)} expanded={expanded === "projects"} onToggle={() => setExpanded(expanded === "projects" ? null : "projects")}>
                {filteredProjects.slice(0, 5).map((p: { id: string; title: string; city: string | null; address: string | null; status: string; start_date: string | null; lat: number | null; lng: number | null; master_ids: string[] }) => {
                  const dot = p.status === "active" ? "bg-emerald-400" : p.status === "paused" ? "bg-amber-400" : p.status === "done" ? "bg-stone-600" : "bg-blue-400";
                  const assigned = masters.filter((m: { id: string }) => p.master_ids?.includes(m.id));
                  return (
                    <button key={p.id} type="button" onClick={async () => { 
                      setSelected({ type: "project", id: p.id });
                      navigate({ to: "/admin/projects/$id", params: { id: p.id } }); 
                      const map = mapInstance.current; 
                      console.log("map:", !!map, "lat:", p.lat, "lng:", p.lng);
                      if (!map) { console.log("no map"); return; }
                      let lat = p.lat, lng = p.lng; 
                      if (!lat || !lng) { 
                        const query = [p.address, p.city, "Serbia"].filter(Boolean).join(", "); 
                        console.log("geocoding:", query);
                        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`); 
                        const data = await res.json(); 
                        console.log("geocode result:", data[0]);
                        if (data[0]) { lat = Number(data[0].lat); lng = Number(data[0].lon); } 
                      } 
                      console.log("flying to:", lat, lng);
                      if (lat && lng) setMapCenter([lng, lat]); setMapZoom(17); 
                    }} className="flex items-center gap-3 py-2 hover:bg-stone-800/30 rounded-lg px-1 -mx-1 w-full text-left">
                      <span className={`size-2 rounded-full shrink-0 ${dot}`} />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{p.title}</div>
                        <div className="text-xs text-stone-500">{p.city ?? "—"}{p.start_date ? ` · ${p.start_date}` : ""}</div>
                      </div>
                      <div className="flex -space-x-1.5 shrink-0">
                        {assigned.slice(0, 3).map((m: { id: string; name: string; avatar: string | null }) => m.avatar ? <img key={m.id} src={m.avatar} alt="" className="size-5 rounded-full border border-[#1a1a1a] object-cover" /> : <span key={m.id} className="size-5 rounded-full bg-stone-700 border border-[#1a1a1a] grid place-items-center text-[9px]">{m.name[0]}</span>)}
                        {assigned.length > 3 && <span className="size-5 rounded-full bg-stone-600 border border-[#1a1a1a] grid place-items-center text-[9px]">+{assigned.length - 3}</span>}
                      </div>
                    </button>
                  );
                })}
                {filteredProjects.length === 0 && <div className="text-xs text-stone-500 py-2">Нет объектов</div>}
              </Widget>
              )}

              {(expanded === null || expanded === "masters") && (
              <Widget title="Мастера" icon="◉" count={filteredMasters.length} onAdd={() => setShowAdd(true)} expanded={expanded === "masters"} onToggle={() => setExpanded(expanded === "masters" ? null : "masters")}>
                {filteredMasters.slice(0, 5).map((m: { id: string; name: string; status: string | null; telegram: string | null; specs: string[]; avatar: string | null; city: string | null }) => {
                  const now = new Date();
                  const isBusy = allWorks.some((w) => w.master_id === m.id && w.start_date && w.deadline && new Date(w.start_date) <= now && new Date(w.deadline) >= now);
                  const statusColor = isBusy ? "bg-red-400" : m.status === "Доступен" ? "bg-emerald-400" : "bg-amber-400";
                  return (
                    <button key={m.id} type="button" onClick={() => { setSelected({ type: "master", id: m.id }); navigate({ to: "/admin/masters/$id", params: { id: m.id } }); }} className="flex items-center gap-3 py-2 hover:bg-stone-800/30 rounded-lg px-1 -mx-1 w-full text-left">
                      {m.avatar ? <img src={m.avatar} alt="" className="size-9 rounded-lg object-cover shrink-0" /> : <span className="size-9 rounded-lg bg-stone-800 grid place-items-center text-sm shrink-0">{m.name[0]}</span>}
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{m.name}</div>
                        <div className="text-xs text-stone-500">{isBusy ? "Занят" : m.specs[0] ?? "—"}{m.telegram ? ` · ${m.telegram}` : ""}</div>
                      </div>
                      {m.city && <span className="text-[10px] text-stone-500 shrink-0">{m.city}</span>}
                      <span className={`size-2 rounded-full shrink-0 ${statusColor}`} />
                    </button>
                  );
                })}
                {filteredMasters.length === 0 && <div className="text-xs text-stone-500 py-2">Нет мастеров</div>}
              </Widget>
              )}

              {(expanded === null || expanded === "events") && (
              <Widget title="События" icon="◷" count={events.length} onAdd={() => setShowAdd(true)} expanded={expanded === "events"} onToggle={() => setExpanded(expanded === "events" ? null : "events")}>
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
              )}
            </>
          )}
        </div>
      </div>
      {showAdd && <AddModal projects={projects} masters={masters} onClose={() => setShowAdd(false)} />}
      {paymentWork && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50" onClick={() => setPaymentWork(null)}>
          <form className="bg-stone-900 rounded-xl p-4 w-72 space-y-3" onClick={(e) => e.stopPropagation()} onSubmit={async (e) => {
            e.preventDefault();
            const amount = Number(new FormData(e.currentTarget).get("amount"));
            await savePaymentFn({ data: { work_item_id: paymentWork.id, type: "payment", amount, date: new Date().toISOString().split("T")[0], note: `Получение выплаты: ${paymentWork.title}` } });
            setPaymentWork(null);
          }}>
            <div className="font-medium">Получение выплаты</div>
            <div className="text-xs text-stone-400">{paymentWork.title} · Сумма: {paymentWork.amount}€</div>
            <input name="amount" type="number" placeholder="Сумма €" required className="w-full rounded bg-stone-800 px-3 py-2 text-sm" />
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded bg-white text-stone-950 py-2 text-sm font-medium">Сохранить</button>
              <button type="button" onClick={() => setPaymentWork(null)} className="px-3 text-sm text-stone-400">Отмена</button>
            </div>
          </form>
        </div>
      )}
      <div className="fixed bottom-4 left-4 space-y-2 z-50">
        {notifications.slice(0, 3).map((n) => (
          <div key={n.id} className="bg-stone-900 border border-stone-700 rounded-xl p-3 shadow-xl max-w-xs animate-slide-in">
            <div className="text-sm">{n.text}</div>
            <button type="button" onClick={() => setNotifications((ns) => ns.filter((x) => x.id !== n.id))} className="text-xs text-stone-400 mt-1">Закрыть</button>
          </div>
        ))}
      </div>
    </div>
  );
}
function Widget({ title, count, icon, onAdd, expanded, onToggle, children }: { title: string; count: number; icon?: string; onAdd?: () => void; expanded?: boolean; onToggle?: () => void; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl bg-[#1c1c1e]/90 backdrop-blur border border-white/5 p-4 ${expanded ? "flex-1 flex flex-col min-h-0" : ""}`}>
      <div className="flex items-center justify-between mb-3 shrink-0">
        <button type="button" onClick={onToggle} className="flex items-center gap-2 text-sm font-medium text-stone-300 hover:text-white">
          {icon && <span className="text-stone-500">{icon}</span>}
          {title}
        </button>
        <div className="flex items-center gap-1">
          <span className="text-xs text-stone-600 mr-1">{count}</span>
          {onAdd && <button type="button" onClick={onAdd} className="size-6 rounded-full hover:bg-white/10 grid place-items-center text-stone-500 hover:text-white">+</button>}
          {onToggle && <button type="button" onClick={onToggle} className="size-6 rounded-full hover:bg-white/10 grid place-items-center text-stone-500 hover:text-white">{expanded ? "−" : "↗"}</button>}
        </div>
      </div>
      <div className={expanded ? "flex-1 overflow-y-auto" : ""}>{children}</div>
    </div>
  );
}

function DetailCard({ selected, projects, masters, events, onClose, onPayment }: {
  selected: { type: "project" | "master"; id: string };
  projects: { id: string; title: string; city: string | null; status: string; address: string | null; estimate: string | null; start_date: string | null; end_date: string | null; master_ids: string[]; lat: number | null; lng: number | null }[];
  masters: { id: string; name: string; status: string | null; telegram: string | null; specs: string[]; avatar: string | null; phone: string | null }[];
  events: { type: string; title: string; date: string; projectId?: string }[];
  onClose: () => void;
  onPayment: (w: { id: string; amount: number; title: string } | null) => void;
}) {
  const project = selected.type === "project" ? projects.find((p) => p.id === selected.id) : null;
  const master = selected.type === "master" ? masters.find((m) => m.id === selected.id) : null;
  const assigned = project ? masters.filter((m) => project.master_ids?.includes(m.id)) : [];
  const masterProjects = master ? projects.filter((p) => p.master_ids?.includes(master.id)) : [];
  const projectEvents = project ? events.filter((e) => e.title.includes(project.title)) : [];
  const [showActions, setShowActions] = useState(false);
  const [action, setAction] = useState<"work" | "event" | "master" | null>(null);
  const [editing, setEditing] = useState(false);
  const [selectedWork, setSelectedWork] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [works, setWorks] = useState<{ id: string; master_id: string | null; client_amount: number | null; status: string; description: string | null; rate: number | null; start_date: string | null; deadline: string | null }[]>([]);
  const [payments, setPayments] = useState<{ work_item_id: string; amount: number }[]>([]);
  const workMasters = masters.filter((m) => works.some((w) => w.master_id === m.id) || project?.master_ids?.includes(m.id));
  const [services, setServices] = useState<{ id: string; name: string }[]>([]);
  const mapsUrl = project?.lat && project?.lng ? `https://www.google.com/maps/dir/?api=1&destination=${project.lat},${project.lng}` : null;

  async function loadServices() {
    if (services.length === 0) setServices(await listServicesFn());
  }

  useEffect(() => {
    if (project?.id) {
      listWorkItemsFn({ data: project.id }).then(async (ws) => {
        setWorks(ws);
        const allPayments = await Promise.all(ws.map((w) => listPaymentsFn({ data: w.id })));
        setPayments(allPayments.flat());
      });
      listServicesFn().then(setServices);
    }
  }, [project?.id]);

  return (
    <div className="rounded-xl bg-stone-900/80 backdrop-blur border border-stone-800/30 p-4">
      <button type="button" onClick={onClose} className="text-xs text-stone-500 hover:text-white mb-3">← Назад</button>
      {project && (
        <>
          <div className="flex items-start justify-between mb-1">
            {editing ? (
              <input defaultValue={project.title} onBlur={(e) => fetch("/api/admin/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, title: e.target.value }) })} className="text-lg font-semibold bg-transparent border-b border-stone-600 focus:outline-none w-full" />
            ) : (
              <div className="flex items-center gap-2">
                <div className="text-lg font-semibold">{project.title}</div>
                <select defaultValue={project.status} onChange={(e) => fetch("/api/admin/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, status: e.target.value }) })} className={`text-xs rounded-full px-3 py-1.5 border-0 cursor-pointer ${project.status === "active" ? "bg-emerald-500/20 text-emerald-400" : project.status === "paused" ? "bg-amber-500/20 text-amber-400" : project.status === "done" ? "bg-stone-600 text-stone-300" : "bg-blue-500/20 text-blue-400"}`}>
                  <option value="planned">Планируется</option>
                  <option value="active">В работе</option>
                  <option value="paused">На паузе</option>
                  <option value="done">Завершён</option>
                </select>
              </div>
            )}
            <div className="flex gap-1 shrink-0">
              <button type="button" onClick={() => setEditing(!editing)} className="size-7 rounded-full bg-stone-700 hover:bg-stone-600 grid place-items-center text-xs" title="Редактировать">✎</button>
              <button type="button" onClick={() => setShowActions(!showActions)} className="size-7 rounded-full bg-stone-700 hover:bg-stone-600 grid place-items-center text-xs">⋮</button>
            </div>
          </div>
          {showActions && !action && (
            <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowActions(false)}>
              <div className="absolute right-4 top-20 bg-stone-900 rounded-xl border border-stone-700/50 shadow-2xl p-2 min-w-[180px]" onClick={(e) => e.stopPropagation()}>
                <button type="button" onClick={() => { setAction("work"); loadServices(); setShowActions(false); }} className="w-full text-left text-sm px-3 py-2.5 rounded-lg hover:bg-stone-800 flex items-center gap-2">
                  <span className="text-emerald-400">+</span> Добавить работу
                </button>
                <button type="button" onClick={() => { setAction("event"); setShowActions(false); }} className="w-full text-left text-sm px-3 py-2.5 rounded-lg hover:bg-stone-800 flex items-center gap-2">
                  <span className="text-blue-400">+</span> Добавить событие
                </button>
                <button type="button" onClick={() => { setAction("master"); setShowActions(false); }} className="w-full text-left text-sm px-3 py-2.5 rounded-lg hover:bg-stone-800 flex items-center gap-2">
                  <span className="text-amber-400">+</span> Назначить мастера
                </button>
              </div>
            </div>
          )}
          {action === "work" && project && (
            <form className="mb-3 p-2 rounded-lg bg-stone-800/50 space-y-2" onSubmit={async (e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const masterPay = Number(fd.get("master_pay")) || 0; const income = Number(fd.get("income")) || 0; await saveWorkItemFn({ data: { project_id: project.id, service_id: fd.get("service"), master_id: fd.get("master"), rate: masterPay, client_amount: masterPay + income, start_date: fd.get("start"), deadline: fd.get("end"), description: fd.get("desc") } }); setAction(null); window.location.reload(); }}>
              <select name="service" className="w-full rounded bg-stone-900 px-2 py-1 text-sm"><option value="">Услуга</option>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
              <select name="master" className="w-full rounded bg-stone-900 px-2 py-1 text-sm"><option value="">Мастер</option>{masters.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
              <div className="grid grid-cols-2 gap-2"><input name="start" type="date" className="rounded bg-stone-900 px-2 py-1 text-sm text-white [color-scheme:dark]" /><input name="end" type="date" className="rounded bg-stone-900 px-2 py-1 text-sm text-white [color-scheme:dark]" /></div>
              <div className="grid grid-cols-2 gap-2"><input name="master_pay" type="number" placeholder="Мастеру €" className="rounded bg-stone-900 px-2 py-1 text-sm" /><input name="income" type="number" placeholder="Доход €" className="rounded bg-stone-900 px-2 py-1 text-sm" /></div>
              <textarea name="desc" placeholder="Описание" rows={2} className="w-full rounded bg-stone-900 px-2 py-1 text-sm resize-none" />
              <div className="flex gap-2"><button type="submit" className="flex-1 rounded bg-white text-stone-950 py-1 text-sm">Сохранить</button><button type="button" onClick={() => setAction(null)} className="px-3 text-sm text-stone-400">Отмена</button></div>
            </form>
          )}
          {action === "event" && project && (
            <form className="mb-3 p-2 rounded-lg bg-stone-800/50 space-y-2" onSubmit={async (e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); await savePaymentFn({ data: { work_item_id: "pending", type: fd.get("type"), amount: Number(fd.get("amount")), date: fd.get("date"), note: `${project.title}: ${fd.get("note")}` } }); setAction(null); }}>
              <select name="type" className="w-full rounded bg-stone-900 px-2 py-1 text-sm"><option value="payout">Выплата мастеру</option><option value="payment">Получка</option><option value="start">Старт</option></select>
              <select name="master" className="w-full rounded bg-stone-900 px-2 py-1 text-sm"><option value="">Мастер</option>{masters.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
              <input name="date" type="date" className="w-full rounded bg-stone-900 px-2 py-1 text-sm text-white [color-scheme:dark]" />
              <input name="amount" type="number" placeholder="Сумма €" className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
              <input name="note" placeholder="Заметка" className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
              <div className="flex gap-2"><button type="submit" className="flex-1 rounded bg-white text-stone-950 py-1 text-sm">Сохранить</button><button type="button" onClick={() => setAction(null)} className="px-3 text-sm text-stone-400">Отмена</button></div>
            </form>
          )}
          {action === "master" && project && (
            <form className="mb-3 p-2 rounded-lg bg-stone-800/50 space-y-2" onSubmit={async (e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const masterId = fd.get("master") as string; if (masterId && !project.master_ids?.includes(masterId)) { /* TODO: update project master_ids */ } setAction(null); }}>
              <select name="master" className="w-full rounded bg-stone-900 px-2 py-1 text-sm"><option value="">Выбрать мастера</option>{masters.filter(m => !project.master_ids?.includes(m.id)).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
              <div className="flex gap-2"><button type="submit" className="flex-1 rounded bg-white text-stone-950 py-1 text-sm">Назначить</button><button type="button" onClick={() => setAction(null)} className="px-3 text-sm text-stone-400">Отмена</button></div>
            </form>
          )}
          {editing ? (
            <>
              <input defaultValue={project.address ?? ""} onBlur={(e) => fetch("/api/admin/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, address: e.target.value }) })} className="w-full text-sm text-stone-400 bg-transparent border-b border-stone-600 focus:outline-none mb-3" />
              <textarea defaultValue={project.estimate ?? ""} onBlur={(e) => fetch("/api/admin/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, estimate: e.target.value }) })} rows={4} className="w-full text-sm bg-transparent border border-stone-600 rounded p-2 focus:outline-none mb-3 resize-none" />
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-sm text-stone-400 truncate flex-1">{project.city ?? "—"} · {(project.address ?? "").split(",")[0]}</div>
                {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener" className="text-xs text-blue-400 shrink-0">Маршрут ↗</a>}
              </div>
              <Timeline start={project.start_date} end={project.end_date} />
              {project.estimate && <div className="text-sm mb-3 whitespace-pre-line">{project.estimate}</div>}
            </>
          )}
          <PhotoSlider projectId={project.id} initialPhotos={(project as { photos?: string }).photos} />
          {selectedWork && (() => {
            const w = works.find((x) => x.id === selectedWork);
            if (!w) return null;
            const master = masters.find((m) => m.id === w.master_id);
            const workPayments = payments.filter((p) => p.work_item_id === w.id);
            const paid = workPayments.reduce((s, p) => s + Number(p.amount), 0);
            return (
              <div className="fixed inset-0 bg-black/70 grid place-items-center z-50 p-4" onClick={() => setSelectedWork(null)}>
                <div className="bg-stone-900 rounded-2xl p-5 w-full max-w-md max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold">{w.description || master?.name || "Работа"}</span>
                    <div className="flex gap-2">
                      <button type="button" onClick={async () => { await deleteWorkItemFn({ data: w.id }); setWorks((ws) => ws.filter((x) => x.id !== w.id)); setSelectedWork(null); }} className="text-xs text-red-400">Удалить</button>
                      <button type="button" onClick={() => setSelectedWork(null)} className="text-stone-400">✕</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="text-sm"><span className="text-stone-500 text-xs block">Мастер</span>{master?.name ?? "—"}</div>
                    <select defaultValue={w.status} onChange={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, status: e.target.value } })} className="bg-stone-800 rounded-lg px-3 py-2.5 text-sm h-10">
                      <option value="planned">Планируется</option>
                      <option value="active">В работе</option>
                      <option value="done">Готово</option>
                    </select>
                    <div><span className="text-stone-500 text-xs block mb-1">Мастеру €</span><input type="number" defaultValue={w.rate ?? ""} onBlur={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, rate: Number(e.target.value) } })} className="w-full bg-stone-800 rounded-lg px-3 py-2 text-sm" /></div>
                    <div><span className="text-stone-500 text-xs block mb-1">Сумма €</span><input type="number" defaultValue={w.client_amount ?? ""} onBlur={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, client_amount: Number(e.target.value) } })} className="w-full bg-stone-800 rounded-lg px-3 py-2 text-sm" /></div>
                    <div><span className="text-stone-500 text-xs block mb-1">Старт</span><input type="date" defaultValue={w.start_date ?? ""} onBlur={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, start_date: e.target.value } })} className="w-full bg-stone-800 rounded-lg px-3 py-2 text-sm [color-scheme:dark]" /></div>
                    <div><span className="text-stone-500 text-xs block mb-1">Дедлайн</span><input type="date" defaultValue={w.deadline ?? ""} onBlur={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, deadline: e.target.value } })} className="w-full bg-stone-800 rounded-lg px-3 py-2 text-sm [color-scheme:dark]" /></div>
                  </div>
                  <div className="mb-4 p-3 rounded-lg bg-stone-800/50">
                    <div className="text-xs text-stone-500 mb-1">Остаток: {Math.max(0, Number(w.client_amount || 0) - paid)}€ из {w.client_amount || 0}€</div>
                    <div className="h-1.5 bg-stone-700 rounded-full overflow-hidden"><div className="h-full bg-emerald-400" style={{ width: `${w.client_amount ? Math.min(100, (paid / Number(w.client_amount)) * 100) : 0}%` }} /></div>
                  </div>
                  <div className="mb-4">
                    <div className="text-xs text-stone-500 mb-2">Выплаты ({workPayments.length})</div>
                    {workPayments.map((p, i) => (
                      <div key={i} className="text-sm py-1.5 flex justify-between items-center group">
                        <span>Выплата</span>
                        <div className="flex items-center gap-2">
                          <span>{p.amount}€</span>
                          <button type="button" onClick={async () => { await fetch("/api/admin/payments", { method: "DELETE", body: JSON.stringify({ id: p.id }) }); setPayments((ps) => ps.filter((_, j) => j !== i)); }} className="text-red-400 opacity-0 group-hover:opacity-100 text-xs">✕</button>
                        </div>
                      </div>
                    ))}
                    {workPayments.length === 0 && <div className="text-xs text-stone-500">Нет выплат</div>}
                  </div>
                  <textarea defaultValue={w.description ?? ""} placeholder="Описание" onBlur={(e) => saveWorkItemFn({ data: { id: w.id, project_id: project.id, description: e.target.value } })} rows={2} className="w-full rounded-lg bg-stone-800 px-3 py-2 text-sm resize-none mb-4" />
                  <WorkPhotos workId={w.id} />
                </div>
              </div>
            );
          })()}
          {works.length > 0 && (
            <Widget title="Работы" count={works.length}>
              {works.map((w) => {
                const master = masters.find((m) => m.id === w.master_id);
                const service = services.find((s) => s.id === (w as { service_id?: string }).service_id);
                const progress = w.start_date && w.deadline ? Math.min(100, Math.max(0, Math.round(((Date.now() - new Date(w.start_date).getTime()) / (new Date(w.deadline).getTime() - new Date(w.start_date).getTime())) * 100))) : 0;
                return (
                  <button key={w.id} type="button" onClick={() => setSelectedWork(w.id)} className="relative flex items-center gap-2 py-2 px-2 text-sm w-full text-left rounded-lg overflow-hidden bg-stone-800/30 mb-2">
                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500/30 to-emerald-400/10" style={{ width: `${progress}%` }} />
                    <div className="relative flex-1 min-w-0">
                      <div className="font-medium truncate">{service?.name || w.description || "Работа"}</div>
                      <div className="text-xs text-stone-500">{master?.name ?? "—"}</div>
                    </div>
                    <span className="relative text-xs font-medium text-stone-300">
                      {(() => {
                        const total = Number(w.client_amount) || 0;
                        const paid = payments.filter((p) => p.work_item_id === w.id).reduce((s, p) => s + Number(p.amount), 0);
                        const remaining = Math.max(0, total - paid);
                        return <span className="relative text-xs font-medium text-stone-300">{remaining}€</span>;
                      })()}
                    </span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); onPayment({ id: w.id, amount: w.client_amount ?? 0, title: service?.name || w.description || "Работа" }); }} className="relative size-6 rounded-full bg-stone-700 hover:bg-stone-600 grid place-items-center text-xs">⋮</button>
                  </button>
                );
              })}
            </Widget>
          )}
          <Widget title="Мастера" count={workMasters.length}>
            {workMasters.map((m) => (
              <div key={m.id} className="flex items-center gap-2 py-1">
                {m.avatar ? <img src={m.avatar} alt="" className="size-6 rounded-full object-cover" /> : <span className="size-6 rounded-full bg-stone-700 grid place-items-center text-xs">{m.name[0]}</span>}
                <span className="text-sm flex-1">{m.name}</span>
                {m.telegram && <a href={`https://t.me/${m.telegram.replace("@", "")}`} className="text-xs text-blue-400">{m.telegram}</a>}
              </div>
            ))}
          </Widget>
          <Widget title="События" count={projectEvents.length}>
            <button type="button" onClick={() => setShowCalendar(!showCalendar)} className="text-xs text-stone-400 hover:text-white mb-2">{showCalendar ? "Список" : "Календарь"}</button>
            {showCalendar ? (
              <div className="grid grid-cols-7 gap-1 text-xs">
                {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => <div key={d} className="text-center text-stone-500">{d}</div>)}
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1;
                  const dateStr = `2026-12-${String(day).padStart(2, "0")}`;
                  const hasEvent = projectEvents.some((e) => e.date === dateStr) || works.some((w) => w.start_date === dateStr || w.deadline === dateStr);
                  return <div key={day} className={`text-center py-1 rounded ${hasEvent ? "bg-blue-500/30" : ""}`}>{day}</div>;
                })}
              </div>
            ) : (
              <>
                {projectEvents.map((e, i) => (
                  <div key={i} className="flex items-center gap-2 py-1 text-sm group">
                    <span className="size-2 rounded-full bg-blue-400" />
                    <span className="flex-1 truncate">{e.title}</span>
                    <span className="text-xs text-stone-500">{e.date}</span>
                    <button type="button" className="opacity-0 group-hover:opacity-100 text-xs text-stone-400 hover:text-white">✎</button>
                    <button type="button" className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300">×</button>
                  </div>
                ))}
                {works.filter((w) => w.start_date || w.deadline).map((w) => (
                  <div key={w.id} className="flex items-center gap-2 py-1 text-sm text-stone-400">
                    <span className="size-2 rounded-full bg-amber-400" />
                    <span className="flex-1 truncate">{w.description || "Работа"}: {w.start_date} → {w.deadline}</span>
                  </div>
                ))}
                {projectEvents.length === 0 && works.every((w) => !w.start_date) && <div className="text-xs text-stone-500 py-1">Нет событий</div>}
              </>
            )}
          </Widget>
        </>
      )}
      {master && (
        <MasterCard master={master} projects={masterProjects} />
      )}
    </div>
  );
}

function Timeline({ start, end }: { start: string | null; end: string | null }) {
  if (!start || !end) return <div className="text-xs text-stone-500 mb-2">{start ?? "—"} → {end ?? "—"}</div>;
  const startDate = new Date(start);
  const endDate = new Date(end);
  const now = new Date();
  const total = endDate.getTime() - startDate.getTime();
  const elapsed = Math.max(0, Math.min(total, now.getTime() - startDate.getTime()));
  const progress = total > 0 ? Math.round((elapsed / total) * 100) : 0;
  const daysLeft = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="mb-3">
      <div className="flex justify-between text-[10px] text-stone-500 mb-1">
        <span>{start}</span>
        <span className={daysLeft < 0 ? "text-red-400" : daysLeft < 7 ? "text-amber-400" : "text-emerald-400"}>{daysLeft < 0 ? "Завершено" : `${daysLeft} дн.`}</span>
        <span>{end}</span>
      </div>
      <div className="relative h-2 bg-stone-800 rounded-full overflow-hidden">
        <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" style={{ width: `${Math.min(progress, 100)}%` }} />
        <div className="absolute inset-0 flex pointer-events-none">
          {[...Array(10)].map((_, i) => <div key={i} className="flex-1 border-r border-black/20 last:border-0" />)}
        </div>
      </div>
    </div>
  );
}

function WorkPhotos({ workId }: { workId: string }) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/works/${workId}`).then(r => r.json()).then(d => {
      if (d.photos) setPhotos(JSON.parse(d.photos));
    }).catch(() => {});
  }, [workId]);

  async function savePhotos(newPhotos: string[]) {
    await fetch(`/api/admin/works/${workId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photos: JSON.stringify(newPhotos) }),
    });
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    const newUrls: string[] = [];
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const { url } = await res.json();
      if (url) newUrls.push(url);
    }
    const updated = [...photos, ...newUrls];
    setPhotos(updated);
    await savePhotos(updated);
    setUploading(false);
  }

  async function removePhoto(index: number) {
    const updated = photos.filter((_, j) => j !== index);
    setPhotos(updated);
    await savePhotos(updated);
  }

  return (
    <div className="grid grid-cols-4 gap-1">
      {photos.map((src, i) => (
        <div key={i} className="relative aspect-square">
          <img src={src} alt="" className="w-full h-full object-cover rounded" />
          <button type="button" onClick={() => removePhoto(i)} className="absolute top-0.5 right-0.5 size-4 rounded-full bg-black/60 text-white text-[10px]">×</button>
        </div>
      ))}
      <label className="aspect-square rounded border border-dashed border-stone-600 grid place-items-center cursor-pointer hover:border-stone-400">
        <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
        <span className="text-xs text-stone-500">{uploading ? "..." : "+"}</span>
      </label>
    </div>
  );
}

function PhotoSlider({ projectId, initialPhotos }: { projectId: string; initialPhotos?: string }) {
  const [photos, setPhotos] = useState<string[]>(initialPhotos ? JSON.parse(initialPhotos) : []);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (preview === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setPreview((i) => i !== null ? (i - 1 + photos.length) % photos.length : null);
      if (e.key === "ArrowRight") setPreview((i) => i !== null ? (i + 1) % photos.length : null);
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [preview, photos.length]);

  async function savePhotos(newPhotos: string[]) {
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: projectId, photos: JSON.stringify(newPhotos) }),
      });
      if (!res.ok) console.error("Failed to save photos");
    } catch (e) {
      console.error("Save photos error:", e);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    const newUrls: string[] = [];
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const { url } = await res.json();
      if (url) newUrls.push(url);
    }
    const updated = [...photos, ...newUrls];
    setPhotos(updated);
    await savePhotos(updated);
    setUploading(false);
  }

  async function removePhoto(index: number) {
    const updated = photos.filter((_, j) => j !== index);
    setPhotos(updated);
    await savePhotos(updated);
  }

  return (
    <div className="mb-3">
      <div className="grid grid-cols-4 gap-1.5">
        {photos.map((src, i) => (
          <div key={i} className="relative aspect-square">
            <img src={src} alt="" className="w-full h-full object-cover rounded-lg cursor-pointer" onClick={() => setPreview(i)} />
            <button type="button" onClick={() => removePhoto(i)} className="absolute top-1 right-1 size-5 rounded-full bg-black/60 text-white text-xs">×</button>
          </div>
        ))}
        <label className="aspect-square rounded-lg border border-dashed border-stone-700 grid place-items-center cursor-pointer hover:border-stone-500">
          <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
          <span className="text-xs text-stone-500">{uploading ? "..." : "+"}</span>
        </label>
      </div>
      {preview !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={() => setPreview(null)}
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStart.current;
            if (diff > 50) setPreview((i) => i !== null ? (i - 1 + photos.length) % photos.length : null);
            if (diff < -50) setPreview((i) => i !== null ? (i + 1) % photos.length : null);
            touchStart.current = null;
          }}>
          <button type="button" onClick={(e) => { e.stopPropagation(); setPreview((i) => i !== null ? (i - 1 + photos.length) % photos.length : null); }} className="absolute left-4 text-white text-3xl p-2">←</button>
          <img src={photos[preview]} alt="" className="max-w-[90vw] max-h-[90vh] object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" onClick={(e) => { e.stopPropagation(); setPreview((i) => i !== null ? (i + 1) % photos.length : null); }} className="absolute right-4 text-white text-3xl p-2">→</button>
          <button type="button" onClick={() => setPreview(null)} className="absolute top-4 right-4 text-white text-2xl">✕</button>
          <div className="absolute bottom-4 text-white text-sm">{preview + 1} / {photos.length}</div>
        </div>
      )}
    </div>
  );
}

function MasterCard({ master, projects }: {
  master: { id: string; name: string; status: string | null; telegram: string | null; specs: string[]; avatar: string | null; phone: string | null; prices?: string };
  projects: { id: string; title: string; city: string | null; start_date?: string | null }[];
}) {
  const [editing, setEditing] = useState(false);
  const [showCal, setShowCal] = useState(false);
  const [form, setForm] = useState({ name: master.name, telegram: master.telegram || "", phone: master.phone || "", specs: master.specs.join(", "), avatar: master.avatar || "" });

  if (editing) {
    return (
      <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); setEditing(false); }}>
        <div className="flex items-center gap-3 mb-2">
          {form.avatar ? <img src={form.avatar} alt="" className="size-12 rounded-xl object-cover" /> : <span className="size-12 rounded-xl bg-stone-700 grid place-items-center text-lg">{form.name[0]}</span>}
          <input value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} placeholder="URL аватара" className="flex-1 rounded bg-stone-900 px-2 py-1 text-xs" />
        </div>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
        <input value={form.telegram} onChange={(e) => setForm({ ...form, telegram: e.target.value })} placeholder="@telegram" className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Телефон" className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
        <input value={form.specs} onChange={(e) => setForm({ ...form, specs: e.target.value })} placeholder="Специальности через запятую" className="w-full rounded bg-stone-900 px-2 py-1 text-sm" />
        <div className="flex gap-2">
          <button type="submit" className="flex-1 rounded bg-white text-stone-950 py-1 text-sm">Сохранить</button>
          <button type="button" onClick={() => setEditing(false)} className="px-3 text-sm text-stone-400">Отмена</button>
        </div>
      </form>
    );
  }

  return (
    <>
      <div className="flex items-center gap-3 mb-3">
        {master.avatar ? <img src={master.avatar} alt="" className="size-12 rounded-xl object-cover" /> : <span className="size-12 rounded-xl bg-stone-700 grid place-items-center text-lg">{master.name[0]}</span>}
        <div className="flex-1">
          <div className="font-semibold">{master.name}</div>
          <div className="text-xs text-stone-500">{master.specs.join(", ") || "—"}</div>
        </div>
        <button type="button" onClick={() => setEditing(true)} className="text-xs text-stone-400 hover:text-white">✎</button>
      </div>
      {master.telegram && <a href={`https://t.me/${master.telegram.replace("@", "")}`} className="text-sm text-blue-400 block mb-2">{master.telegram}</a>}
      {master.phone && <a href={`tel:${master.phone}`} className="text-sm text-stone-400 block mb-3">{master.phone}</a>}
      {master.prices && (
        <div className="text-xs text-stone-400 mb-3 whitespace-pre-line bg-stone-800/50 rounded p-2">{master.prices}</div>
      )}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-stone-500">Работы ({projects.length})</span>
        <button type="button" onClick={() => setShowCal(!showCal)} className="text-xs text-stone-400 hover:text-white">{showCal ? "Список" : "Календарь"}</button>
      </div>
      {showCal ? (
        <div className="grid grid-cols-7 gap-1 text-xs mb-3">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => <div key={d} className="text-center text-stone-500">{d}</div>)}
          {Array.from({ length: 31 }, (_, i) => {
            const day = i + 1;
            const hasWork = projects.some((p) => p.start_date?.endsWith(`-${String(day).padStart(2, "0")}`));
            return <div key={day} className={`text-center py-1 rounded ${hasWork ? "bg-emerald-500/30" : ""}`}>{day}</div>;
          })}
        </div>
      ) : (
        projects.map((p) => <div key={p.id} className="text-sm py-1">{p.title} · {p.city}</div>)
      )}
    </>
  );
}

function AddModal({ projects, masters, onClose }: {
  projects: { id: string; title: string }[];
  masters: { id: string; name: string }[];
  onClose: () => void;
}) {
  const [type, setType] = useState<"event" | "work">("event");
  const [eventType, setEventType] = useState<"payout" | "payment" | "start">("payout");

  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center z-50" onClick={onClose}>
      <div className="bg-[#1a1a1a] rounded-2xl p-5 w-full max-w-md border border-stone-800" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <span className="font-semibold">Добавить</span>
          <button type="button" onClick={onClose} className="text-stone-500 hover:text-white">✕</button>
        </div>
        <div className="flex gap-2 mb-4">
          <button type="button" onClick={() => setType("event")} className={`px-3 py-1 rounded-full text-xs ${type === "event" ? "bg-white text-stone-950" : "bg-stone-800"}`}>Событие</button>
          <button type="button" onClick={() => setType("work")} className={`px-3 py-1 rounded-full text-xs ${type === "work" ? "bg-white text-stone-950" : "bg-stone-800"}`}>Работа</button>
        </div>
        {type === "event" ? (
          <div className="space-y-3">
            <select value={eventType} onChange={(e) => setEventType(e.target.value as typeof eventType)} className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm">
              <option value="payout">Выплата мастеру</option>
              <option value="payment">Получка от заказчика</option>
              <option value="start">Старт объекта</option>
            </select>
            <select className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm">
              <option value="">Объект</option>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
            {eventType === "payout" && (
              <select className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm">
                <option value="">Мастер</option>
                {masters.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            )}
            <input type="date" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
            {eventType !== "start" && <input type="number" placeholder="Сумма €" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />}
            <button type="button" className="w-full rounded-lg bg-white text-stone-950 py-2 text-sm font-medium">Сохранить</button>
          </div>
        ) : (
          <div className="space-y-3">
            <select className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm">
              <option value="">Объект</option>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
            <select className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm">
              <option value="">Мастер</option>
              {masters.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" placeholder="Старт" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
              <input type="date" placeholder="Дедлайн" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder="Сумма от заказчика €" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
              <input type="number" placeholder="Ставка мастеру €" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder="Предоплата €" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
              <input type="number" placeholder="Постоплата €" className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
            </div>
            <button type="button" className="w-full rounded-lg bg-white text-stone-950 py-2 text-sm font-medium">Сохранить</button>
          </div>
        )}
      </div>
    </div>
  );
}

