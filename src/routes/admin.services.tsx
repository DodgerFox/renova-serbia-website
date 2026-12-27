import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getAdminSession, listServicesFn, saveServiceFn, deleteServiceFn } from "@/lib/admin/admin.functions";
import { useState } from "react";

export const Route = createFileRoute("/admin/services")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  loader: () => listServicesFn(),
  component: ServicesPage,
});

function ServicesPage() {
  const initial = Route.useLoaderData();
  const [services, setServices] = useState(initial);
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("m2");
  const [rate, setRate] = useState("");

  async function add() {
    if (!name.trim()) return;
    const saved = await saveServiceFn({ data: { name, unit, default_rate: rate ? Number(rate) : null } });
    setServices((s) => [...s, saved]);
    setName("");
    setRate("");
  }

  async function remove(id: string) {
    await deleteServiceFn({ data: id });
    setServices((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Услуги</h1>
        <Link to="/admin/projects" className="text-sm px-3 py-1.5 rounded-lg bg-stone-800">Назад</Link>
      </header>
      <div className="p-4 max-w-2xl mx-auto space-y-4">
        <div className="flex gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Название" className="flex-1 rounded-lg bg-stone-900 border border-stone-700 px-3 py-2" />
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-2">
            <option value="m2">м²</option>
            <option value="pcs">шт</option>
            <option value="fixed">фикс</option>
          </select>
          <input value={rate} onChange={(e) => setRate(e.target.value)} placeholder="Ставка" type="number" className="w-24 rounded-lg bg-stone-900 border border-stone-700 px-3 py-2" />
          <button type="button" onClick={add} className="rounded-lg bg-white text-stone-950 px-4 py-2 font-medium">Добавить</button>
        </div>
        <ul className="space-y-2">
          {services.map((s) => (
            <li key={s.id} className="flex items-center justify-between rounded-lg border border-stone-700 px-3 py-2">
              <span>{s.name} <span className="text-stone-500">· {s.unit === "m2" ? "м²" : s.unit === "pcs" ? "шт" : "фикс"}{s.default_rate ? ` · ${s.default_rate} €` : ""}</span></span>
              <button type="button" onClick={() => remove(s.id)} className="text-red-400 text-sm">Удалить</button>
            </li>
          ))}
          {services.length === 0 && <li className="text-stone-500">Нет услуг</li>}
        </ul>
      </div>
    </div>
  );
}
