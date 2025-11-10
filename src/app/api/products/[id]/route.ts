import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

// PATCH /api/products/:id
export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const body = await req.json();

    const data: any = {};
    if (typeof body.name === "string") data.name = body.name;
    if (body.description !== undefined) data.description = body.description ?? null;

    if (body.price !== undefined) {
      const n = Number(body.price);
      if (!Number.isFinite(n)) throw new Error("Invalid price");
      data.priceCents = Math.round(n * 100);
    }

    if (body.stock !== undefined) {
      const s = Number(body.stock);
      if (!Number.isInteger(s)) throw new Error("Invalid stock");
      data.stock = s;
    }

    if (typeof body.categoryId === "string" && body.categoryId.length > 0) {
      data.categoryId = body.categoryId;
    }

    const updated = await prisma.product.update({ where: { id }, data });
    return NextResponse.json(updated, { status: 200 });
  } catch (err: any) {
    console.error("PATCH error:", err);
    return NextResponse.json({ error: err.message ?? "Failed to update" }, { status: 500 });
  }
}

// DELETE /api/products/:id
export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err: any) {
    console.error("DELETE error:", err);
    return NextResponse.json({ error: err.message ?? "Failed to delete" }, { status: 500 });
  }
}
