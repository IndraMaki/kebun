
export default function KategoriCreate() {
  async function action(formData: FormData) {
    "use server";
    const name = String(formData.get("name"));
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/kategori`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name }) });
    const { revalidatePath } = await import("next/cache");
    const { redirect } = await import("next/navigation");
    revalidatePath("/admin/kategori");
    redirect("/admin/kategori");
  }
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Tambah Kategori</h2>
      <form className="space-y-4 max-w-md" action={action}>
        <div>
          <label className="block text-sm">Nama</label>
          <input name="name" className="border p-2 w-full" placeholder="Nama kategori" />
        </div>
        <button type="submit" className="px-4 py-2 bg-black text-white rounded">Simpan</button>
      </form>
    </>
  );
}
