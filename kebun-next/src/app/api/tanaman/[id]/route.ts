import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generatePlantQR } from "@/lib/qr";
import { saveFile } from "@/lib/fs";
import path from "path";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const plant = await prisma.plant.findUnique({ where: { id: Number(id) }, include: { category: true } });
  if (!plant) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(plant);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contentType = req.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = await req.json();
    const updated = await prisma.plant.update({ where: { id: Number(id) }, data: {
      name: body.name,
      latinName: body.latinName,
      description: body.description,
      manfaat: body.manfaat,
      perawatan: body.perawatan,
      categoryId: Number(body.categoryId),
    } });
    const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
    const qrPath = await generatePlantQR(updated.id, base);
    await prisma.plant.update({ where: { id: updated.id }, data: { qrPath } });
    return NextResponse.json(await prisma.plant.findUnique({ where: { id: updated.id } }));
  }
  const form = await req.formData();
  const name = String(form.get("name"));
  const latinName = String(form.get("latinName") ?? "");
  const description = String(form.get("description") ?? "");
  const manfaat = String(form.get("manfaat") ?? "");
  const perawatan = String(form.get("perawatan") ?? "");
  const categoryId = Number(form.get("categoryId"));
  let imagePath: string | undefined;
  const file = form.get("image") as File | null;
  if (file) {
    const arrayBuffer = await file.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const rel = path.join("public", "uploads", `plant-${id}-${Date.now()}.png`);
    const abs = path.join(process.cwd(), rel);
    await saveFile(buf, abs);
    imagePath = "/uploads/" + `plant-${id}-${Date.now()}.png`;
  }
  const updated = await prisma.plant.update({ where: { id: Number(id) }, data: { name, latinName, description, manfaat, perawatan, categoryId, imagePath } });
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const qrPath = await generatePlantQR(updated.id, base);
  await prisma.plant.update({ where: { id: updated.id }, data: { qrPath } });
  return NextResponse.json(await prisma.plant.findUnique({ where: { id: updated.id } }));
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.plant.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
