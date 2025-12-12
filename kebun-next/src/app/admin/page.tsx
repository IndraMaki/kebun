import { prisma } from "@/lib/db";

export default async function AdminDashboard() {
  const [plantCount, categoryCount] = await Promise.all([
    prisma.plant.count(),
    prisma.category.count(),
  ]);
  return (
    <>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded border bg-white p-4">
          <div className="text-sm text-gray-500">Total Tanaman</div>
          <div className="text-3xl font-bold">{plantCount}</div>
        </div>
        <div className="rounded border bg-white p-4">
          <div className="text-sm text-gray-500">Total Kategori</div>
          <div className="text-3xl font-bold">{categoryCount}</div>
        </div>
      </div>
    </>
  );
}
