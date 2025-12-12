
type Category = { id: number; name: string };
async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/kategori`, { cache: "no-store" });
  return res.json();
}
async function getPlant(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${id}`, { cache: "no-store" });
  return res.json();
}

export default async function TanamanEdit({ params }: { params: { id: string } }) {
  const { id } = params;
  async function action(formData: FormData) {
    "use server";
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${id}`, { method: "PUT", body: formData });
    const { revalidatePath } = await import("next/cache");
    const { redirect } = await import("next/navigation");
    revalidatePath("/admin/tanaman");
    redirect("/admin/tanaman");
  }
  const [categories, plant] = await Promise.all([getCategories(), getPlant(id)]);
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Edit Tanaman #{id}</h2>
      <form className="space-y-4 max-w-md" action={action} encType="multipart/form-data">
        <div>
          <label className="block text-sm">Nama</label>
          <input name="name" className="border p-2 w-full" defaultValue={`Tanaman ${id}`} />
        </div>
        <div>
          <label className="block text-sm">Nama Latin</label>
          <input name="latinName" className="border p-2 w-full" defaultValue={plant?.latinName ?? ""} />
        </div>
        <div>
          <label className="block text-sm">Deskripsi</label>
          <textarea name="description" className="border p-2 w-full" defaultValue={plant?.description ?? ""} />
        </div>
        <div>
          <label className="block textsm">Manfaat</label>
          <textarea name="manfaat" className="border p-2 w-full" defaultValue={plant?.manfaat ?? ""} />
        </div>
        <div>
          <label className="block textsm">Perawatan</label>
          <textarea name="perawatan" className="border p-2 w-full" defaultValue={plant?.perawatan ?? ""} />
        </div>
        <div>
          <label className="block text-sm">Kategori</label>
          <select name="categoryId" className="border p-2 w-full" defaultValue={String(plant?.categoryId ?? "")}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm">Gambar</label>
          <input name="image" type="file" accept="image/*" className="border p-2 w-full" />
        </div>
        {plant?.qrPath && (
          <div className="mt-2">
            <label className="block text-sm mb-1">QR saat ini</label>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={plant.qrPath} alt="QR" style={{ width: "120px", height: "120px" }} />
          </div>
        )}
        <button type="submit" className="px-4 py-2 bg-black text-white rounded">Update</button>
        <form
          action={async () => {
            "use server";
            await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${id}/qr`, { method: "POST" });
            const { revalidatePath } = await import("next/cache");
            revalidatePath(`/admin/tanaman/${id}/edit`);
          }}
          className="inline-block ml-2"
        >
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Regenerate QR</button>
        </form>
      </form>
    </>
  );
}
