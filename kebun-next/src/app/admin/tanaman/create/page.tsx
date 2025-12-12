
type Category = { id: number; name: string };
async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/kategori`, { cache: "no-store" });
  return res.json();
}

export default async function TanamanCreate() {
  async function action(formData: FormData) {
    "use server";
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman`, { method: "POST", body: formData });
    const { revalidatePath } = await import("next/cache");
    const { redirect } = await import("next/navigation");
    revalidatePath("/admin/tanaman");
    redirect("/admin/tanaman");
  }
  const categories = await getCategories();
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Tambah Tanaman</h2>
      <form className="space-y-4 max-w-md" action={action} encType="multipart/form-data">
        <div>
          <label className="block text-sm">Nama</label>
          <input name="name" className="border p-2 w-full" placeholder="Nama tanaman" />
        </div>
        <div>
          <label className="block text-sm">Kategori</label>
          <select name="categoryId" className="border p-2 w-full">
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm">Nama Latin</label>
          <input name="latinName" className="border p-2 w-full" placeholder="Nama latin" />
        </div>
        <div>
          <label className="block text-sm">Deskripsi</label>
          <textarea name="description" className="border p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm">Manfaat</label>
          <textarea name="manfaat" className="border p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm">Perawatan</label>
          <textarea name="perawatan" className="border p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm">Gambar</label>
          <input name="image" type="file" accept="image/*" className="border p-2 w-full" />
        </div>
        <button type="submit" className="px-4 py-2 bg-black text-white rounded">Simpan</button>
      </form>
    </>
  );
}
