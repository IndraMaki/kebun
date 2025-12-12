import Link from "next/link";
import Image from "next/image";

type PlantRow = { id: number; name: string; imagePath?: string | null; qrPath?: string | null; category?: { name: string } };
async function getPlants(): Promise<PlantRow[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman`, { cache: "no-store" });
  return res.json();
}

export default async function TanamanIndex() {
  const plants = await getPlants();
  async function del(formData: FormData) {
    "use server";
    const id = Number(formData.get("id"));
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${id}`, { method: "DELETE" });
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/admin/tanaman");
  }
  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tanaman</h2>
        <Link href="/admin/tanaman/create" className="px-3 py-2 bg-black text-white rounded">Tambah</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Nama</th>
              <th className="p-2 border">Kategori</th>
              <th className="p-2 border">Gambar</th>
              <th className="p-2 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((p) => (
              <tr key={p.id}>
                <td className="p-2 border">{p.id}</td>
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">{p.category?.name}</td>
                <td className="p-2 border">
                  {(
                    <Image
                      src={
                        p.qrPath ?? `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(`${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/user/tanaman/${p.id}`)}`
                      }
                      alt={`QR ${p.name}`}
                      width={40}
                      height={40}
                    />
                  )}
                </td>
                <td className="p-2 border space-x-3">
                  <Link href={`/admin/tanaman/${p.id}/edit`} className="px-3 py-1 bg-yellow-500 text-white rounded">Edit</Link>
                  <Link href={`/admin/tanaman/${p.id}/cetak`} className="px-3 py-1 bg-gray-700 text-white rounded">Cetak</Link>
                  <form action={del} className="inline">
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="px-3 py-1 bg-red-600 text-white rounded">Hapus</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
