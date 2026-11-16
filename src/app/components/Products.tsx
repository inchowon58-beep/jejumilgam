import Image from "next/image";
import { Box, Truck } from "lucide-react";
import { ORDER_PRODUCT, PRODUCT_GALLERY_IMAGES } from "@/lib/site";
import { imageUrl, galleryAlt } from "@/lib/images";

function formatWon(n: number) {
  return n.toLocaleString("ko-KR");
}

export default function Products() {
  return (
    <section id="products" className="section">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide text-[var(--orange)]">PRODUCT</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[var(--navy)] md:text-4xl">
            서귀포 감귤 {ORDER_PRODUCT.weight} 박스
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            한 가지 상품만 판매합니다. 농장에서 선별한 감귤을 박스 단위로 주문하시면 산지에서 바로
            보내드립니다.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--green)] px-3 py-1.5 text-xs font-bold text-white">
            <Truck size={14} /> 무료 배송 · 산지 직송
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-bold text-[var(--navy)]">
            <Box size={14} /> 박스당 {formatWon(ORDER_PRODUCT.unitPrice)}원
          </span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-4">
          {PRODUCT_GALLERY_IMAGES.map((idx) => (
            <div
              key={idx}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--orange-soft)] shadow-sm"
            >
              <Image
                src={imageUrl(idx)}
                alt={`${ORDER_PRODUCT.name} — ${galleryAlt(idx)}`}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width:640px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <ProductDetailCard />
      </div>
    </section>
  );
}

function ProductDetailCard() {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.06)] md:mt-10">
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <div className="border-b border-[var(--line)] p-6 md:border-b-0 md:border-r md:p-8">
          <p className="text-xs font-bold tracking-wide text-[var(--orange)]">단일 상품</p>
          <h3 className="mt-2 text-2xl font-extrabold text-[var(--navy)] md:text-3xl">
            {ORDER_PRODUCT.name}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-[var(--ink)] md:text-[0.95rem]">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
              서귀포 농장에서 당일 선별·포장 후 농장주 직배송
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
              가정·직장·지인 나눔에 맞는 {ORDER_PRODUCT.weight} 실속 분량
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
              주문 폼에서 박스 수만 조절 — 여러 박스 한 번에 신청 가능
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-center bg-[var(--orange-soft)]/50 p-6 md:p-8">
          <p className="text-sm font-semibold text-[var(--muted)]">판매가</p>
          <p className="mt-1 text-3xl font-extrabold text-[var(--navy)] md:text-4xl">
            {formatWon(ORDER_PRODUCT.unitPrice)}
            <span className="text-lg font-bold text-[var(--muted)]">원 / 박스</span>
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            VAT 포함 · 무료배송 · 산지 직송
          </p>
          <a href="#order" className="btn-primary mt-6 w-full sm:w-auto">
            박스 수 선택하고 주문하기
          </a>
        </div>
      </div>
    </div>
  );
}