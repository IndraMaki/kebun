import { saveFile } from "@/lib/fs";
import path from "path";

export async function generatePlantQR(plantId: number, baseUrl: string) {
  const targetUrl = `${baseUrl}/user/tanaman/${plantId}`;
  const api = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(targetUrl)}`;
  const res = await fetch(api);
  const arrayBuffer = await res.arrayBuffer();
  const buf = Buffer.from(arrayBuffer);
  const fileRel = path.join("public", "storage", "qrcodes", `plant-${plantId}.png`);
  const fileAbs = path.join(process.cwd(), fileRel);
  await saveFile(buf, fileAbs);
  return "/storage/qrcodes/" + `plant-${plantId}.png`;
}

