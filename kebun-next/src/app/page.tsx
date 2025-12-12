import Link from "next/link";
export default function Home() {
  return (
    <div className="bg-[#FDFDFC] dark:bg-[#0a0a0a] text-[#1b1b18] flex p-6 items-center justify-center min-h-screen flex-col">
      <header className="w-full max-w-4xl text-sm mb-6">
        <nav className="flex items-center justify-end gap-4">
          <Link href="/admin" className="px-5 py-1.5 border rounded-sm">Dashboard</Link>
          <Link href="/admin/kategori" className="px-5 py-1.5 border rounded-sm">Kategori</Link>
          <Link href="/admin/tanaman" className="px-5 py-1.5 border rounded-sm">Tanaman</Link>
        </nav>
      </header>
      <main className="flex max-w-4xl w-full">
        <div className="text-[13px] leading-[20px] flex-1 p-6 bg-white rounded">
          <h1 className="mb-1 font-medium">Selamat datang</h1>
          <p className="mb-2 text-[#706f6c]">UI Next.js ini meniru halaman Laravel welcome.</p>
          <ul className="flex gap-3 text-sm">
            <li>
              <Link href="/user/tanaman/1" className="inline-block px-5 py-1.5 bg-black text-white rounded-sm">Contoh Tanaman</Link>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
