import { createFileRoute, redirect, Outlet, useRouterState } from "@tanstack/react-router";
import { getAdminSession } from "@/lib/admin/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "NOVA Admin" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  beforeLoad: async ({ location }) => {
    if (location.pathname !== "/admin") return;
    const { authed } = await getAdminSession();
    if (authed) throw redirect({ to: "/admin/projects" });
  },
  component: AdminLayout,
});

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Login form only on the exact /admin path. Child routes render via Outlet.
  if (pathname === "/admin") return <AdminLogin />;
  return <Outlet />;
}

function AdminLogin() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
      <form action="/api/admin/login" method="post" className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">NOVA Admin</h1>
        <input
          name="password"
          type="password"
          required
          autoFocus
          placeholder="Пароль"
          className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 outline-none focus:border-stone-400"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-white text-stone-950 py-2 font-medium hover:bg-stone-200"
        >
          Войти
        </button>
      </form>
    </div>
  );
}
