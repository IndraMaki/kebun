import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const data = await prisma.category.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const created = await prisma.category.create({ data: { name: body.name } });
  return NextResponse.json(created, { status: 201 });
}
