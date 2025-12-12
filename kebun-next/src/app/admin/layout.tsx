"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const active = (href: string) => (pathname?.startsWith(href) ? "bg-gray-100" : "");
  return (
    <div className="min-h-screen flex bg-[#FDFDFC] text-[#1b1b18]">
      <aside className="w-64 bg-white border-r">
        <div className="p-4 text-lg font-semibold">Admin</div>
        <nav className="space-y-1 p-2">
          <Link href="/admin" className={`block px-3 py-2 rounded ${active("/admin")}`}>Dashboard</Link>
          <Link href="/admin/kategori" className={`block px-3 py-2 rounded ${active("/admin/kategori")}`}>Kategori</Link>
          <Link href="/admin/tanaman" className={`block px-3 py-2 rounded ${active("/admin/tanaman")}`}>Tanaman</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

