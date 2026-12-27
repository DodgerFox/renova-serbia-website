import { createFileRoute, redirect, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { getAdminSession, listProjectsFn } from "@/lib/admin/admin.functions";

export const Route = createFileRoute("/admin/projects")({
  beforeLoad: async () => {
    const { authed } = await getAdminSession();
    if (!authed) throw redirect({ to: "/admin" });
  },
  loader: () => listProjectsFn(),
  component: ProjectsLayout,
});

function ProjectsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Child routes (new / $id) render themselves. List only on the exact path.
  if (pathname !== "/admin/projects") return <Outlet />;
  return <ProjectsList />;
}

function ProjectsList() {
  const projects = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Объекты</h1>
        <div className="flex gap-2">
          <Link to="/admin/services" className="text-sm px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700">
            Услуги
          </Link>
          <Link to="/admin/map" className="text-sm px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700">
            Карта
          </Link>
          <Link to="/admin/projects/new" className="text-sm px-3 py-1.5 rounded-lg bg-white text-stone-950">
            + Объект
          </Link>
        </div>
      </header>
      <main className="p-4 max-w-4xl mx-auto">
        {projects.length === 0 && (
          <p className="text-stone-400">Объектов пока нет.</p>
        )}
        <ul className="space-y-2">
          {projects.map((p: { id: string; title: string; city: string | null; status: string; start_date: string | null }) => (
            <li key={p.id}>
              <Link
                to="/admin/projects/$id"
                params={{ id: p.id }}
                className="block rounded-lg border border-stone-800 p-3 hover:bg-stone-900"
              >
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-stone-400">
                  {p.city ?? "—"} · {p.status}
                  {p.start_date ? ` · ${p.start_date}` : ""}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
