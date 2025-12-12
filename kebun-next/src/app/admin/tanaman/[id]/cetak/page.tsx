import Image from "next/image";
import PrintActions from "./PrintActions";

async function getPlant(id: string) {
  if (!id) return null;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/tanaman/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  try { return await res.json(); } catch { return null; }
}

// logo path static; jika file tidak ada, placeholder akan muncul via CSS

export default async function TanamanPrint({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plant = await getPlant(id);
  const leftLogo = "/images/logo_kementan.png";
  const rightLogo = "/images/logo_brmp.png";
  const fallbackQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/user/tanaman/${id || ""}`)}`;
  const localQr = plant?.qrPath ?? "/storage/qrcodes/plant-" + id + ".png";
  const qrSrc = plant?.qrPath ? localQr : fallbackQrUrl;
  return (
    <div className="p-6">
      <style>{`
        @page { size: 25cm 15cm; margin: 0 }
        @media print {
          body { margin: 0 }
          .no-print { display: none !important }
          .print-card { width: 25cm; height: 15cm; border: none }
          .print-actions { display: none !important }
        }
      `}</style>
      <div className="bg-white border p-8 print-card" style={{ width: "25cm", height: "15cm" }}>
        <div className="flex items-start justify-between mb-8 no-print">
          <Image src={leftLogo} alt="logo kiri" width={64} height={64} />
          <Image src={rightLogo} alt="logo kanan" width={64} height={64} />
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="text-5xl font-bold">{plant?.name ?? "Nama Tanaman"}</div>
            <div className="italic text-2xl text-gray-600">{plant?.latinName ?? "nama latin"}</div>
            <div className="mt-6 text-gray-700 no-print">Scan untuk lihat detail tanaman</div>
            <div className="text-sm text-gray-500 no-print">{`${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/user/tanaman/${id}`}</div>
            <PrintActions id={id} />
          </div>
          <div className="flex items-center justify-center">
            <Image src={qrSrc} alt="QR" width={240} height={240} style={{ width: "6cm", height: "6cm" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
