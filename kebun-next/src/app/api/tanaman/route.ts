import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generatePlantQR } from "@/lib/qr";
import { saveFile } from "@/lib/fs";
import path from "path";

export async function GET() {
  const data = await prisma.plant.findMany({ include: { category: true }, orderBy: { id: "asc" } });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = await req.json();
    const created = await prisma.plant.create({ data: {
      name: body.name,
      latinName: body.latinName,
      description: body.description,
      manfaat: body.manfaat,
      perawatan: body.perawatan,
      categoryId: Number(body.categoryId),
    } });
    const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
    const qrPath = await generatePlantQR(created.id, base);
    await prisma.plant.update({ where: { id: created.id }, data: { qrPath } });
    return NextResponse.json(await prisma.plant.findUnique({ where: { id: created.id } }), { status: 201 });
  }
  const form = await req.formData();
  const name = String(form.get("name"));
  const latinName = String(form.get("latinName") ?? "");
  const description = String(form.get("description") ?? "");
  const manfaat = String(form.get("manfaat") ?? "");
  const perawatan = String(form.get("perawatan") ?? "");
  const categoryId = Number(form.get("categoryId"));
  const created = await prisma.plant.create({ data: { name, latinName, description, manfaat, perawatan, categoryId } });
  const file = form.get("image") as File | null;
  let imagePath: string | undefined;
  if (file) {
    const arrayBuffer = await file.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const ts = Date.now();
    const rel = path.join("public", "uploads", `plant-${created.id}-${ts}.png`);
    const abs = path.join(process.cwd(), rel);
    await saveFile(buf, abs);
    imagePath = "/uploads/" + `plant-${created.id}-${ts}.png`;
    await prisma.plant.update({ where: { id: created.id }, data: { imagePath } });
  }
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const qrPath = await generatePlantQR(created.id, base);
  await prisma.plant.update({ where: { id: created.id }, data: { qrPath } });
  const result = await prisma.plant.findUnique({ where: { id: created.id } });
  return NextResponse.json(result, { status: 201 });
}
