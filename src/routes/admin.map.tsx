import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getSession } from "@/lib/admin/auth.server";
import { listProjects } from "@/lib/admin/projects.server";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/admin/map")({
  beforeLoad: async () => {
    const session = await getSession();
    if (!session) throw redirect({ to: "/admin" });
  },
  loader: () => listProjects(),
  component: AdminMap,
});

function AdminMap() {
  const projects = Route.useLoaderData();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let map: import("leaflet").Map | null = null;
    (async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      map = L.map(ref.current!).setView([44.8, 20.5], 11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);
      projects.forEach((p: { lat: number | null; lng: number | null; title: string; city: string | null; estimate: string | null }) => {
        if (p.lat == null || p.lng == null || !map) return;
        L.marker([p.lat, p.lng])
          .addTo(map)
          .bindPopup(`<b>${p.title}</b><br>${p.city ?? ""}<br>${p.estimate ?? ""}`);
      });
    })();
    return () => {
      map?.remove();
    };
  }, [projects]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Карта</h1>
        <Link to="/admin/projects" className="text-sm px-3 py-1.5 rounded-lg bg-stone-800">
          Список
        </Link>
      </header>
      <div ref={ref} className="flex-1" style={{ minHeight: "70vh" }} />
    </div>
  );
}
