import Link from "next/link";

type Category = { id: number; name: string };
async function getData(): Promise<Category[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/kategori`, { cache: "no-store" });
  return res.json();
}

export default async function KategoriIndex() {
  const categories = await getData();
  async function del(formData: FormData) {
    "use server";
    const id = Number(formData.get("id"));
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/kategori/${id}`, { method: "DELETE" });
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/admin/kategori");
  }
  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Kategori</h2>
        <Link href="/admin/kategori/create" className="px-3 py-2 bg-black text-white rounded">Tambah</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Nama</th>
              <th className="p-2 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="p-2 border">{c.id}</td>
                <td className="p-2 border">{c.name}</td>
                <td className="p-2 border">
                  <div className="flex gap-2">
                    <Link href={`/admin/kategori/${c.id}/edit`} className="px-3 py-1 bg-yellow-500 text-white rounded">Edit</Link>
                    <form action={del}>
                      <input type="hidden" name="id" value={c.id} />
                      <button type="submit" className="px-3 py-1 bg-red-600 text-white rounded">Hapus</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
