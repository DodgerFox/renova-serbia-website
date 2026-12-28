import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getAdminSession, getProjectFormData } from "@/lib/admin/admin.functions";
import { useState } from "react";

export const Route = createFileRoute("/admin/masters/$id")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  loader: () => getProjectFormData({ data: "new" }),
  component: MasterPage,
});

function MasterPage() {
  const { id } = Route.useParams();
  const { masters, projects } = Route.useLoaderData();
  const master = masters.find((m) => m.id === id);
  const masterProjects = projects.filter((p) => p.master_ids?.includes(id));
  const [editing, setEditing] = useState(false);

  if (!master) return <div className="p-6 text-stone-400">Мастер не найден</div>;

  return (
    <div className="p-6 max-w-2xl">
      <Link to="/admin/projects" className="text-xs text-stone-500 hover:text-white mb-4 block">← Назад</Link>
      <div className="flex items-center gap-4 mb-6">
        {master.avatar ? <img src={master.avatar} alt="" className="size-16 rounded-xl object-cover" /> : <span className="size-16 rounded-xl bg-stone-700 grid place-items-center text-2xl">{master.name[0]}</span>}
        <div className="flex-1">
          <h1 className="text-xl font-semibold">{master.name}</h1>
          <div className="text-sm text-stone-500">{master.specs.join(", ") || "—"}</div>
        </div>
        <button type="button" onClick={() => setEditing(!editing)} className="text-sm text-stone-400 hover:text-white">{editing ? "Отмена" : "Редактировать"}</button>
      </div>
      {editing ? (
        <form className="space-y-3 mb-6">
          <input defaultValue={master.name} className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
          <input defaultValue={master.telegram ?? ""} placeholder="@telegram" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
          <input defaultValue={master.phone ?? ""} placeholder="Телефон" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
          <input defaultValue={master.specs.join(", ")} placeholder="Специальности" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
          <input defaultValue={master.avatar ?? ""} placeholder="URL аватара" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm" />
          <button type="submit" className="rounded-lg bg-white text-stone-950 px-4 py-2 text-sm font-medium">Сохранить</button>
        </form>
      ) : (
        <div className="space-y-2 mb-6">
          {master.telegram && <a href={`https://t.me/${master.telegram.replace("@", "")}`} className="text-sm text-blue-400 block">{master.telegram}</a>}
          {master.phone && <a href={`tel:${master.phone}`} className="text-sm text-stone-400 block">{master.phone}</a>}
          <div className="text-sm text-stone-500">Статус: {master.status ?? "—"}</div>
        </div>
      )}
      <h2 className="text-sm font-medium text-stone-400 mb-2">Объекты ({masterProjects.length})</h2>
      <div className="space-y-2">
        {masterProjects.map((p) => (
          <Link key={p.id} to="/admin/projects/$id" params={{ id: p.id }} className="block p-3 rounded-lg bg-stone-900/50 hover:bg-stone-800">
            <div className="text-sm font-medium">{p.title}</div>
            <div className="text-xs text-stone-500">{p.city}</div>
          </Link>
        ))}
        {masterProjects.length === 0 && <div className="text-sm text-stone-500">Нет объектов</div>}
      </div>
    </div>
  );
}
