import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getAdminSession } from "@/lib/admin/admin.functions";

export const Route = createFileRoute("/admin/events/$id")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (!session) throw redirect({ to: "/admin" });
  },
  component: EventPage,
});

function EventPage() {
  const { id } = Route.useParams();
  return (
    <div className="fixed inset-0 bg-black/70 grid place-items-center z-50 p-4">
      <div className="bg-stone-900 rounded-2xl p-5 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold">Событие</span>
          <Link to="/admin/projects" className="text-stone-400">✕</Link>
        </div>
        <div className="text-sm text-stone-400">ID: {id}</div>
        <div className="mt-4 flex gap-2">
          <button type="button" className="flex-1 rounded bg-white text-stone-950 py-2 text-sm">Редактировать</button>
          <button type="button" className="px-4 text-red-400 text-sm">Удалить</button>
        </div>
      </div>
    </div>
  );
}
