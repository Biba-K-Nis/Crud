import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET /api/products
export async function GET() {
  const items = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(items);
}

// POST /api/products
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body?.name || !body?.categoryId) {
      return NextResponse.json(
        { error: 'name и categoryId обязательны' },
        { status: 400 }
      );
    }

    const priceCents = Number.isFinite(+body.price)
      ? Math.round(+body.price * 100)
      : 0;

    const item = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description ?? null,
        stock: Number.isFinite(+body.stock) ? +body.stock : 0,
        priceCents,
        categoryId: body.categoryId,
      },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'failed to create' }, { status: 500 });
  }
}
