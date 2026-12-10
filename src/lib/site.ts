/** 제주도감귤농장 뽕순이네 — 사이트 공통 설정 */

export const SITE = {
  name: "제주도감귤농장 뽕순이네",
  brand: "뽕순이네",
  farm: "제주도감귤농장",
  tagline: "제주도 서귀포 농장에서 농장주가 직접 보내는 진짜 감귤",
  taglineEn: "Farm-Direct Seogwipo Tangerines",
  description:
    "가짜 서귀포 감귤(박스갈이)에 속지 마세요. 제주도감귤농장 뽕순이네는 서귀포 자체 농장에서 수확한 감귤을 농장주가 직배송합니다. 100% 서귀포 산지직송 보증. 문의 010-2374-0401.",
  keywords: [
    "제주도감귤농장",
    "서귀포감귤",
    "제주감귤",
    "감귤직송",
    "서귀포산지직송",
    "박스갈이",
    "뽕순이네",
    "감귤농장",
    "밀감",
    "제주밀감",
  ],
  phone: "010-2374-0401",
  phoneTel: "tel:01023740401",
  phoneDisplay: "010-2374-0401",
  logo: "https://image.cattery.co.kr/jejumilgam/01.webp",
  imageBase: "https://image.cattery.co.kr/jejumilgam",
  imageCount: 13,
  location: "제주특별자치도 서귀포시",
  address: "제주특별자치도 서귀포시",
  domain: "jejumilgam",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://jejumilgam.vercel.app",
} as const;

export const CTA_LABEL = "진짜 서귀포 감귤 주문하기";

/** 주문 폼 단일 상품 */
export const ORDER_PRODUCT = {
  id: "10kg",
  name: "서귀포 감귤 10kg",
  weight: "10kg",
  unitPrice: 35_000,
} as const;

/** 계좌이체 결제 안내 */
export const BANK_ACCOUNT = {
  bankName: "신한은행",
  accountNumber: "110-222-824827",
  accountNumberDigits: "110222824827",
  holder: "조춘원",
} as const;

/** 상품 섹션 갤러리 이미지 (기존 4컷 유지) */
export const PRODUCT_GALLERY_IMAGES = [3, 5, 8, 10] as const;
