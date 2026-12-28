import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getAdminSession, listWorkItemsFn } from "@/lib/admin/admin.functions";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/admin/works/$id")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  component: WorkPage,
});

function WorkPage() {
  const { id } = Route.useParams();
  const [work, setWork] = useState<{ id: string; project_id: string; service_id: string; master_id: string | null; rate: number | null; client_amount: number | null; start_date: string | null; deadline: string | null; status: string } | null>(null);

  useEffect(() => {
    // Load work item by id - for now we'll need to fetch all and find
  }, [id]);

  return (
    <div className="p-6 max-w-2xl">
      <Link to="/admin/projects" className="text-xs text-stone-500 hover:text-white mb-4 block">← Назад</Link>
      <h1 className="text-xl font-semibold mb-4">Работа</h1>
      {work ? (
        <div className="space-y-3">
          <div className="text-sm"><span className="text-stone-500">Статус:</span> {work.status}</div>
          <div className="text-sm"><span className="text-stone-500">Мастеру:</span> {work.rate ?? "—"} €</div>
          <div className="text-sm"><span className="text-stone-500">Сумма:</span> {work.client_amount ?? "—"} €</div>
          <div className="text-sm"><span className="text-stone-500">Даты:</span> {work.start_date ?? "—"} → {work.deadline ?? "—"}</div>
          <Link to="/admin/projects/$id" params={{ id: work.project_id }} className="text-sm text-blue-400">Открыть объект</Link>
        </div>
      ) : (
        <div className="text-sm text-stone-500">Загрузка...</div>
      )}
    </div>
  );
}
