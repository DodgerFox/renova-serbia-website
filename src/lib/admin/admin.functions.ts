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

// Services
export const listServicesFn = createServerFn({ method: "GET" }).handler(async () => {
  await assertAdmin();
  const { listServices } = await import("@/lib/admin/services.server");
  return listServices();
});

export const saveServiceFn = createServerFn({ method: "POST" })
  .inputValidator((p: Record<string, unknown>) => p)
  .handler(async ({ data }) => {
    await assertAdmin();
    const { saveService } = await import("@/lib/admin/services.server");
    return saveService(data as Parameters<typeof saveService>[0]);
  });

export const deleteServiceFn = createServerFn({ method: "POST" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    await assertAdmin();
    const { deleteService } = await import("@/lib/admin/services.server");
    await deleteService(id);
    return { ok: true };
  });

// Rooms
export const listRoomsFn = createServerFn({ method: "GET" })
  .inputValidator((projectId: string) => projectId)
  .handler(async ({ data: projectId }) => {
    await assertAdmin();
    const { listRooms } = await import("@/lib/admin/services.server");
    return listRooms(projectId);
  });

export const saveRoomFn = createServerFn({ method: "POST" })
  .inputValidator((p: Record<string, unknown>) => p)
  .handler(async ({ data }) => {
    await assertAdmin();
    const { saveRoom } = await import("@/lib/admin/services.server");
    return saveRoom(data as Parameters<typeof saveRoom>[0]);
  });

// Work items
export const listWorkItemsFn = createServerFn({ method: "GET" })
  .inputValidator((projectId: string) => projectId)
  .handler(async ({ data: projectId }) => {
    await assertAdmin();
    const { listWorkItems } = await import("@/lib/admin/services.server");
    return listWorkItems(projectId);
  });

export const saveWorkItemFn = createServerFn({ method: "POST" })
  .inputValidator((p: Record<string, unknown>) => p)
  .handler(async ({ data }) => {
    await assertAdmin();
    const { saveWorkItem } = await import("@/lib/admin/services.server");
    return saveWorkItem(data as Parameters<typeof saveWorkItem>[0]);
  });

export const deleteWorkItemFn = createServerFn({ method: "POST" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    await assertAdmin();
    const { deleteWorkItem } = await import("@/lib/admin/services.server");
    await deleteWorkItem(id);
    return { ok: true };
  });

// Payments
export const listPaymentsFn = createServerFn({ method: "GET" })
  .inputValidator((workItemId: string) => workItemId)
  .handler(async ({ data: workItemId }) => {
    await assertAdmin();
    const { listPayments } = await import("@/lib/admin/services.server");
    return listPayments(workItemId);
  });

export const savePaymentFn = createServerFn({ method: "POST" })
  .inputValidator((p: Record<string, unknown>) => p)
  .handler(async ({ data }) => {
    await assertAdmin();
    const { savePayment } = await import("@/lib/admin/services.server");
    return savePayment(data as Parameters<typeof savePayment>[0]);
  });
