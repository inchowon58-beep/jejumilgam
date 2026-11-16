import { NextResponse } from "next/server";
import { createOrder } from "@/lib/orders";
import { ORDER_PRODUCT } from "@/lib/site";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const address = String(body.address || "").trim();
    const product = String(body.product || ORDER_PRODUCT.id).trim();
    const quantity = String(body.quantity || "1").trim();
    const memo = String(body.memo || "").trim();
    const rawTotal = Number(body.totalAmount);
    const qtyNum = Math.max(1, parseInt(quantity, 10) || 1);
    const totalAmount =
      Number.isFinite(rawTotal) && rawTotal > 0
        ? Math.round(rawTotal)
        : qtyNum * ORDER_PRODUCT.unitPrice;

    if (!name || !phone || !address) {
      return NextResponse.json(
        { error: "이름, 연락처, 주소는 필수입니다." },
        { status: 400 }
      );
    }

    const productLabel =
      product === ORDER_PRODUCT.id
        ? ORDER_PRODUCT.name
        : product;

    const order = await createOrder({
      name,
      phone,
      address,
      product,
      productLabel,
      quantity,
      totalAmount,
      memo,
    });

    return NextResponse.json({ ok: true, id: order.id });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "주문 접수 실패";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
