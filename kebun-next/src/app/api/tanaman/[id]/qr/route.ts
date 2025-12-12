import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generatePlantQR } from "@/lib/qr";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plant = await prisma.plant.findUnique({ where: { id: Number(id) } });
  if (!plant) return NextResponse.json({ message: "Not found" }, { status: 404 });
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const qrPath = await generatePlantQR(plant.id, base);
  const updated = await prisma.plant.update({ where: { id: plant.id }, data: { qrPath } });
  return NextResponse.json(updated);
}

