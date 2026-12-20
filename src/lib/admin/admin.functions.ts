import { createServerFn } from "@tanstack/react-start";

// Server functions: the only way client-reachable routes touch the server-only
// admin modules (auth.server / projects.server). Each handler re-checks the session.

export const getAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const { getSession } = await import("@/lib/admin/auth.server");
  const session = await getSession();
  return { authed: !!session };
});

async function assertAdmin() {
  const { requireAdmin } = await import("@/lib/admin/auth.server");
  await requireAdmin();
}

export const listProjectsFn = createServerFn({ method: "GET" }).handler(async () => {
  await assertAdmin();
  const { listProjects } = await import("@/lib/admin/projects.server");
  return listProjects();
});

export const getProjectFormData = createServerFn({ method: "GET" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    await assertAdmin();
    const { getProject, fetchMasters } = await import("@/lib/admin/projects.server");
    const [project, masters] = await Promise.all([
      id === "new" ? null : getProject(id),
      fetchMasters(),
    ]);
    return { project, masters };
  });

export const saveProjectFn = createServerFn({ method: "POST" })
  .inputValidator((p: Record<string, unknown>) => p)
  .handler(async ({ data }) => {
    await assertAdmin();
    const { upsertProject } = await import("@/lib/admin/projects.server");
    const id = await upsertProject(data as Parameters<typeof upsertProject>[0]);
    return { id };
  });
