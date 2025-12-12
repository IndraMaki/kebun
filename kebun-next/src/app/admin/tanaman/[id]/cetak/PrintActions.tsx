"use client";
import Link from "next/link";

export default function PrintActions({ id }: { id: string }) {
  return (
    <div className="mt-8 print-actions">
      <button onClick={() => window.print()} className="px-4 py-2 bg-black text-white rounded">Print / Simpan PDF</button>
      <Link href={`/user/tanaman/${id}`} className="ml-4 underline">Lihat halaman</Link>
    </div>
  );
}

