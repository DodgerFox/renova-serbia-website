import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { getAdminSession, getProjectFormData, saveProjectFn, listWorkItemsFn } from "@/lib/admin/admin.functions";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/admin/projects/$id")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  loader: ({ params }) => getProjectFormData({ data: params.id }),
  component: ProjectForm,
});

function ProjectForm() {
  const { project, masters } = Route.useLoaderData();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: project?.title ?? "",
    address: project?.address ?? "",
    city: project?.city ?? "",
    lat: project?.lat?.toString() ?? "",
    lng: project?.lng?.toString() ?? "",
    estimate: project?.estimate ?? "",
    start_date: project?.start_date ?? "",
    end_date: project?.end_date ?? "",
    status: project?.status ?? "planned",
    notes: project?.notes ?? "",
    master_ids: project?.master_ids ?? [],
  });

  const [error, setError] = useState<string | null>(null);
  const [works, setWorks] = useState<{ id: string; service_id: string; master_id: string | null; rate: number | null; client_amount: number | null; start_date: string | null; deadline: string | null; status: string }[]>([]);
  const mapRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<import("leaflet").Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    let map: import("leaflet").Map | null = null;
    (async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      const start: [number, number] = form.lat && form.lng ? [Number(form.lat), Number(form.lng)] : [44.8, 20.5];
      map = L.map(mapRef.current!, { attributionControl: false }).setView(start, 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
      const icon = L.divIcon({
        className: "",
        html: `<div style="width:24px;height:24px;background:#f97316;border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.5)"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      if (form.lat && form.lng) {
        markerRef.current = L.marker(start, { icon }).addTo(map);
      }
      map.on("click", async (e: import("leaflet").LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        setForm((f) => ({ ...f, lat: lat.toFixed(6), lng: lng.toFixed(6) }));
        if (markerRef.current) markerRef.current.setLatLng([lat, lng]);
        else markerRef.current = L.marker([lat, lng], { icon }).addTo(map!);
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`);
          const data = await res.json();
          const city = data.address?.city ?? data.address?.town ?? data.address?.village ?? data.address?.municipality ?? "";
          setForm((f) => ({ ...f, address: data.display_name ?? f.address, city: city || f.city }));
        } catch {}
      });
    })();
    return () => { map?.remove(); };
  }, []);

  useEffect(() => {
    if (project?.id) listWorkItemsFn({ data: project.id }).then(setWorks);
  }, [project?.id]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await saveProjectFn({
        data: {
          id: project?.id,
          ...form,
          lat: form.lat ? Number(form.lat) : null,
          lng: form.lng ? Number(form.lng) : null,
        },
      });
      navigate({ to: "/admin/projects" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить");
    }
  }

  function toggleMaster(id: string) {
    setForm((f) => ({
      ...f,
      master_ids: f.master_ids.includes(id)
        ? f.master_ids.filter((m: string) => m !== id)
        : [...f.master_ids, id],
    }));
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">{project ? "Объект" : "Новый объект"}</h1>
        <button type="button" onClick={() => navigate({ to: "/admin/projects" })} className="text-sm px-3 py-1.5 rounded-lg bg-stone-800">Закрыть</button>
      </header>
      <form onSubmit={onSubmit} className="p-4 max-w-2xl mx-auto space-y-3">
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Название"
          className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
        />
        <input
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Адрес"
          className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
        />
        <div ref={mapRef} className="h-64 rounded-lg border border-stone-700" />
        <div className="grid grid-cols-2 gap-2">
          <input
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Город"
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          >
            <option value="planned">Планируется</option>
            <option value="active">В работе</option>
            <option value="paused">На паузе</option>
            <option value="done">Завершён</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            value={form.start_date}
            onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          />
          <input
            type="date"
            value={form.end_date}
            onChange={(e) => setForm({ ...form, end_date: e.target.value })}
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input
            value={form.lat}
            onChange={(e) => setForm({ ...form, lat: e.target.value })}
            placeholder="Широта"
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          />
          <input
            value={form.lng}
            onChange={(e) => setForm({ ...form, lng: e.target.value })}
            placeholder="Долгота"
            className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
          />
        </div>
        <textarea
          value={form.estimate}
          onChange={(e) => setForm({ ...form, estimate: e.target.value })}
          placeholder="Смета"
          rows={4}
          className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
        />
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Заметки"
          rows={3}
          className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2"
        />
        <div>
          <div className="text-sm text-stone-400 mb-2">Мастера</div>
          <div className="overflow-x-auto rounded-lg border border-stone-700">
            <table className="w-full text-sm">
              <thead className="bg-stone-900 text-stone-400">
                <tr>
                  <th className="px-3 py-2 text-left w-8"></th>
                  <th className="px-3 py-2 text-left">Имя</th>
                  <th className="px-3 py-2 text-left">Категория</th>
                  <th className="px-3 py-2 text-left">Навыки</th>
                  <th className="px-3 py-2 text-left">Статус</th>
                  <th className="px-3 py-2 text-left">Контакт</th>
                </tr>
              </thead>
              <tbody>
                {masters.map((m: { id: string; name: string; status: string | null; avatar: string | null; category: string | null; specs: string[]; phone: string | null; telegram: string | null }) => {
                  const statusColor = m.status === "Доступен" ? "text-emerald-400" : m.status === "Занят" ? "text-amber-400" : "text-stone-400";
                  const icon = m.specs[0]?.toLowerCase().includes("электр") ? "⚡" : m.specs[0]?.toLowerCase().includes("сантех") ? "🔧" : m.specs[0]?.toLowerCase().includes("плит") ? "🧱" : m.specs[0]?.toLowerCase().includes("маляр") ? "🎨" : "👷";
                  return (
                    <tr key={m.id} onClick={() => toggleMaster(m.id)} className={`border-t border-stone-800 cursor-pointer ${form.master_ids.includes(m.id) ? "bg-stone-800" : "hover:bg-stone-900"}`}>
                      <td className="px-3 py-2">
                        {m.avatar ? <img src={m.avatar} alt="" className="size-8 rounded-full object-cover" /> : <div className="size-8 rounded-full bg-stone-700 grid place-items-center text-lg">{icon}</div>}
                      </td>
                      <td className="px-3 py-2 font-medium">{m.name}</td>
                      <td className="px-3 py-2 text-stone-400">{m.category ?? "—"}</td>
                      <td className="px-3 py-2 text-stone-400">{m.specs.slice(0, 3).join(", ") || "—"}</td>
                      <td className={`px-3 py-2 ${statusColor}`}>{m.status ?? "—"}</td>
                      <td className="px-3 py-2">
                        {m.telegram ? <a href={`https://t.me/${m.telegram.replace("@", "")}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-copper-text hover:underline">{m.telegram}</a> : m.phone ? <a href={`tel:${m.phone}`} onClick={(e) => e.stopPropagation()} className="text-stone-400 hover:underline">{m.phone}</a> : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {masters.length === 0 && (
              <p className="p-3 text-sm text-stone-500">База мастеров недоступна (нужен NOTION_TOKEN)</p>
            )}
          </div>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" className="rounded-lg bg-white text-stone-950 px-4 py-2 font-medium">
          Сохранить
        </button>
      </form>

      {works.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-stone-400 mb-2">Работы ({works.length})</h3>
          <div className="space-y-2">
            {works.map((w) => {
              const statusColor = w.status === "done" ? "bg-emerald-400" : w.status === "active" ? "bg-blue-400" : "bg-stone-500";
              const master = masters.find((m) => m.id === w.master_id);
              return (
                <div key={w.id} className="flex items-center gap-3 p-3 rounded-lg bg-stone-900/50">
                  <span className={`size-2 rounded-full ${statusColor}`} />
                  <div className="flex-1">
                    <div className="text-sm">{master?.name ?? "—"}</div>
                    <div className="text-xs text-stone-500">{w.start_date ?? "—"} → {w.deadline ?? "—"}</div>
                  </div>
                  <div className="text-sm text-stone-400">{w.client_amount ? `${w.client_amount} €` : "—"}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
