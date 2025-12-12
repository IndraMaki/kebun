"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Plant = { id: number; name: string; latinName?: string | null; description?: string | null; manfaat?: string | null; perawatan?: string | null; imagePath?: string | null; category?: { name: string } };
export default function UserPlantShow({ params }: { params: { id: string } }) {
  const [plant, setPlant] = useState<Plant | null>(null);
  const [openM, setOpenM] = useState(false);
  const [openP, setOpenP] = useState(false);
  useEffect(() => {
    const run = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${params.id}`);
      if (res.ok) setPlant(await res.json());
    };
    run();
  }, [params.id]);
  if (!plant) return <div className="p-6">Data tidak ditemukan</div>;
  return (
    <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] p-6">
      <Link href="/" className="underline">Kembali</Link>
      <div className="max-w-2xl bg-[#e6fff2] border rounded p-6 mt-4">
        <h1 className="text-3xl font-semibold mb-1">{plant.name}</h1>
        <div className="italic text-gray-600">{plant.latinName}</div>
        <div className="text-sm text-gray-500">Kategori {plant.category?.name}</div>
        {plant.imagePath && (
          <div className="mt-4">
            <Image src={plant.imagePath} alt={plant.name} width={480} height={320} />
          </div>
        )}
        <div className="mt-6">
          <div className="font-semibold">Deskripsi</div>
          <div className="text-gray-700">{plant.description}</div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={() => setOpenM(true)} className="px-4 py-2 bg-black text-white rounded">Manfaat →</button>
          <button onClick={() => setOpenP(true)} className="px-4 py-2 bg-black text-white rounded">Perawatan →</button>
        </div>
      </div>
      {openM && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded max-w-lg w-full">
            <div className="text-xl font-semibold mb-2">Manfaat</div>
            <div className="text-gray-700 whitespace-pre-wrap">{plant.manfaat ?? "Belum ada data"}</div>
            <div className="mt-4 flex justify-end"><button onClick={() => setOpenM(false)} className="px-3 py-1 border">Tutup</button></div>
          </div>
        </div>
      )}
      {openP && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded max-w-lg w-full">
            <div className="text-xl font-semibold mb-2">Perawatan</div>
            <div className="text-gray-700 whitespace-pre-wrap">{plant.perawatan ?? "Belum ada data"}</div>
            <div className="mt-4 flex justify-end"><button onClick={() => setOpenP(false)} className="px-3 py-1 border">Tutup</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
