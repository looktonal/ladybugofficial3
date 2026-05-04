// ── Routes ──────────────────────────────────────────────────────────────────
export const ROUTE_PATHS = {
  HOME: '/',
} as const;

// ── Types ────────────────────────────────────────────────────────────────────
export interface CarData {
  rank: string;
  name: string;
  model: string;
  buyPrice: string;
  exportUSD: string;
  margin: string;
  turnover: string;
  countries: string[];
  theme: 'work' | 'suv' | 'sedan' | 'luxury';
}

export interface PriceTableRow {
  car: string;
  domestic: string;
  heydealer: string;
  targetBuy: string;
  cisExport: string;
  middleEastExport: string;
  logistics: string;
  margin: string;
  recommendation: 'top' | 'recommended' | 'conditional' | 'special';
}

export interface SopStep {
  num: string;
  title: string;
  desc: string;
  time: string;
}

export interface ChannelRow {
  platform: string;
  targets: string;
  format: string;
  frequency: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// ── Data: Price Table (Module 01) ────────────────────────────────────────────
export const PRICE_TABLE: PriceTableRow[] = [
  {
    car: '현대 포터2 더블캡',
    domestic: '1,800–2,500만',
    heydealer: '1,650만',
    targetBuy: '1,700–1,850만',
    cisExport: 'USD 15,500',
    middleEastExport: 'USD 14,500',
    logistics: 'USD 1,800',
    margin: '+200–350만',
    recommendation: 'top',
  },
  {
    car: '기아 봉고3 냉동탑',
    domestic: '1,500–2,200만',
    heydealer: '1,380만',
    targetBuy: '1,400–1,550만',
    cisExport: 'USD 14,000',
    middleEastExport: 'USD 13,000',
    logistics: 'USD 1,800',
    margin: '+150–280만',
    recommendation: 'recommended',
  },
  {
    car: '기아 소렌토 3·4세대',
    domestic: '2,200–3,200만',
    heydealer: '2,050만',
    targetBuy: '2,100–2,300만',
    cisExport: 'USD 21,000',
    middleEastExport: 'USD 24,000',
    logistics: 'USD 2,200',
    margin: '+350–550만',
    recommendation: 'top',
  },
  {
    car: '현대 팰리세이드',
    domestic: '2,800–4,000만',
    heydealer: '2,650만',
    targetBuy: '2,700–2,950만',
    cisExport: 'USD 27,000',
    middleEastExport: 'USD 31,000',
    logistics: 'USD 2,200',
    margin: '+450–750만',
    recommendation: 'top',
  },
  {
    car: '현대 스타렉스 9인승',
    domestic: '1,800–2,800만',
    heydealer: '1,700만',
    targetBuy: '1,750–1,900만',
    cisExport: 'USD 18,500',
    middleEastExport: 'USD 20,000',
    logistics: 'USD 1,900',
    margin: '+250–400만',
    recommendation: 'recommended',
  },
  {
    car: '현대 아반떼 (무사고)',
    domestic: '1,000–1,800만',
    heydealer: '950만',
    targetBuy: '970–1,050만',
    cisExport: 'USD 8,500',
    middleEastExport: 'USD 9,000',
    logistics: 'USD 1,500',
    margin: '+60–150만',
    recommendation: 'conditional',
  },
  {
    car: '쌍용 렉스턴 G4',
    domestic: '1,600–2,600만',
    heydealer: '1,480만',
    targetBuy: '1,500–1,650만',
    cisExport: 'USD 13,500',
    middleEastExport: 'USD 14,500',
    logistics: 'USD 1,900',
    margin: '+80–200만',
    recommendation: 'conditional',
  },
  {
    car: '제네시스 GV80 풀옵',
    domestic: '3,500–5,500만',
    heydealer: '3,350만',
    targetBuy: '3,400–3,700만',
    cisExport: '—',
    middleEastExport: 'USD 42,000',
    logistics: 'USD 2,500',
    margin: '+600–1,000만',
    recommendation: 'special',
  },
];

// ── Data: SOP Steps (Module 02) ──────────────────────────────────────────────
export const SOP_STEPS: SopStep[] = [
  {
    num: '01',
    title: '현장 도착 샷 — 로케이션 신뢰 확보',
    desc: '간판이나 배경이 보이도록 세로로 촬영. "지금 [장소] 왔습니다" 한 줄이면 충분합니다.',
    time: '30초',
  },
  {
    num: '02',
    title: '차량 외관 4컷 — 앞·옆·뒤·실내',
    desc: '자연광에서 짐벌 없이도 가능. 타사 로고가 프레임에 걸리지 않도록 주의합니다.',
    time: '1분',
  },
  {
    num: '03',
    title: '가격 공개 — 국내 시세 vs 수출가 화면',
    desc: '스마트폰 화면에 헤이딜러와 Auto.ru를 나란히 열고 촬영. 숫자가 선명하게 보여야 합니다.',
    time: '30초',
  },
  {
    num: '04',
    title: '핵심 메시지 직캠 — 차액 강조',
    desc: '삼각대 고정 후 정면 촬영. "이 차, 지금 X만 원에 매입해서 Y달러에 수출합니다." 딱 한 문장.',
    time: '20초',
  },
  {
    num: '05',
    title: 'AI 더빙 + 자막 + 채널 발행',
    desc: 'HeyGen에 영상 업로드 → 러시아어·아랍어 버전 생성 → CapCut 자막 → Make.com 자동 예약 발행.',
    time: '10분',
  },
];

// ── Data: Channel Strategy (Module 02) ───────────────────────────────────────
export const CHANNEL_TABLE: ChannelRow[] = [
  { platform: 'YouTube Shorts', targets: '러시아, CIS 전역', format: '30–60초 차량 소개', frequency: '주 3–5편', difficulty: 'easy' },
  { platform: 'Instagram Reels', targets: 'UAE, 요르단', format: '고급 SUV 비주얼 중심', frequency: '주 3–4편', difficulty: 'medium' },
  { platform: 'TikTok', targets: '요르단, 리비아', format: '15–30초 임팩트 컷', frequency: '매일 1편', difficulty: 'medium' },
  { platform: 'Telegram 채널', targets: 'CIS 전역, 이란', format: '입고 즉시 사진+견적', frequency: '입고 당일', difficulty: 'easy' },
  { platform: 'WhatsApp 브로드캐스트', targets: '중동 전역', format: '신차 입고 알림', frequency: '입고 당일', difficulty: 'easy' },
];

// ── Data: Cars (Module 03) ────────────────────────────────────────────────────
export const CARS_WORK: CarData[] = [
  {
    rank: '#01', name: '현대 포터2', model: '더블캡 / 슈퍼캡',
    buyPrice: '1,650–1,850만', exportUSD: '15,000–17,000', margin: '+200–350만', turnover: '14–21일',
    countries: ['🇷🇺 러시아', '🇰🇬 키르기스스탄', '🇯🇴 요르단'], theme: 'work',
  },
  {
    rank: '#02', name: '기아 봉고3', model: '냉동탑 / 일반탑',
    buyPrice: '1,380–1,600만', exportUSD: '13,000–15,500', margin: '+150–280만', turnover: '18–25일',
    countries: ['🇷🇺 러시아', '🇺🇿 우즈베키스탄', '🇱🇾 리비아'], theme: 'work',
  },
  {
    rank: '#03', name: '현대 스타렉스', model: '9인승 / 화물',
    buyPrice: '1,700–2,200만', exportUSD: '18,000–21,000', margin: '+250–420만', turnover: '20–30일',
    countries: ['🇯🇴 요르단', '🇸🇦 사우디', '🇱🇾 리비아'], theme: 'work',
  },
  {
    rank: '#04', name: '기아 카니발', model: '9인승 미니밴',
    buyPrice: '2,200–3,500만', exportUSD: '25,000–32,000', margin: '+350–600만', turnover: '15–25일',
    countries: ['🇦🇪 UAE', '🇯🇴 요르단'], theme: 'work',
  },
  {
    rank: '#05', name: '현대 마이티', model: '중형 화물 / 2.5t',
    buyPrice: '2,000–3,200만', exportUSD: '20,000–28,000', margin: '+200–400만', turnover: '25–40일',
    countries: ['🇰🇿 카자흐스탄', '🇷🇺 러시아'], theme: 'work',
  },
];

export const CARS_SUV: CarData[] = [
  {
    rank: '#06', name: '기아 소렌토', model: '3·4세대 / AWD',
    buyPrice: '2,050–2,800만', exportUSD: '22,000–26,000', margin: '+350–550만', turnover: '10–20일',
    countries: ['🇦🇪 UAE', '🇯🇴 요르단', '🇷🇺 러시아'], theme: 'suv',
  },
  {
    rank: '#07', name: '현대 팰리세이드', model: '8인승 / AWD',
    buyPrice: '2,650–3,800만', exportUSD: '28,000–36,000', margin: '+450–750만', turnover: '12–22일',
    countries: ['🇦🇪 UAE', '🇸🇦 사우디'], theme: 'suv',
  },
  {
    rank: '#08', name: '현대 투싼', model: '4세대 / NX4',
    buyPrice: '1,600–2,500만', exportUSD: '18,000–23,000', margin: '+250–420만', turnover: '14–22일',
    countries: ['🇯🇴 요르단', '🇦🇪 UAE', '🇷🇺 러시아'], theme: 'suv',
  },
  {
    rank: '#09', name: '기아 스포티지', model: 'NQ5 / 5세대',
    buyPrice: '1,900–2,800만', exportUSD: '20,000–26,000', margin: '+280–480만', turnover: '12–20일',
    countries: ['🇦🇪 UAE', '🇰🇿 카자흐스탄'], theme: 'suv',
  },
  {
    rank: '#10', name: '쌍용 렉스턴', model: 'G4 / 4WD',
    buyPrice: '1,480–2,200만', exportUSD: '13,500–17,000', margin: '+100–250만', turnover: '20–35일',
    countries: ['🇷🇺 러시아', '🇱🇾 리비아'], theme: 'suv',
  },
];

export const CARS_SEDAN: CarData[] = [
  {
    rank: '#11', name: '현대 아반떼', model: '무사고 / CN7',
    buyPrice: '970–1,500만', exportUSD: '8,500–12,000', margin: '+80–200만', turnover: '7–15일',
    countries: ['🇷🇺 러시아', '🇰🇿 카자흐스탄', '🇺🇿 우즈베키스탄'], theme: 'sedan',
  },
  {
    rank: '#12', name: '현대 쏘나타', model: 'DN8 / 8세대',
    buyPrice: '1,600–2,400만', exportUSD: '14,000–20,000', margin: '+120–280만', turnover: '14–25일',
    countries: ['🇷🇺 러시아', '🇱🇾 리비아'], theme: 'sedan',
  },
  {
    rank: '#13', name: '기아 K5', model: 'Optima / 3세대',
    buyPrice: '1,400–2,200만', exportUSD: '13,000–18,000', margin: '+120–280만', turnover: '12–22일',
    countries: ['🇷🇺 러시아', '🇯🇴 요르단'], theme: 'sedan',
  },
  {
    rank: '#14', name: '현대 그랜저', model: 'GN7 / 7세대',
    buyPrice: '2,200–3,800만', exportUSD: '22,000–30,000', margin: '+200–420만', turnover: '18–30일',
    countries: ['🇦🇪 UAE', '🇯🇴 요르단'], theme: 'sedan',
  },
  {
    rank: '#15', name: '기아 모닝', model: 'Picanto / JA',
    buyPrice: '500–900만', exportUSD: '5,000–8,000', margin: '+60–120만', turnover: '5–10일',
    countries: ['🇷🇺 러시아', '🇰🇬 키르기스스탄'], theme: 'sedan',
  },
];

export const CARS_LUXURY: CarData[] = [
  {
    rank: '#16', name: '제네시스 GV80', model: '풀옵션 / AWD',
    buyPrice: '3,400–5,000만', exportUSD: '40,000–52,000', margin: '+600–1,100만', turnover: '25–45일',
    countries: ['🇦🇪 UAE', '🇸🇦 사우디'], theme: 'luxury',
  },
  {
    rank: '#17', name: '제네시스 G80', model: '3세대 / RG3',
    buyPrice: '2,800–4,200만', exportUSD: '32,000–42,000', margin: '+450–800만', turnover: '20–40일',
    countries: ['🇦🇪 UAE', '🇯🇴 요르단'], theme: 'luxury',
  },
  {
    rank: '#18', name: '기아 EV6', model: '롱레인지 / AWD',
    buyPrice: '2,800–4,000만', exportUSD: '28,000–38,000', margin: '+300–600만', turnover: '20–35일',
    countries: ['🇦🇪 UAE', '🇸🇦 사우디'], theme: 'luxury',
  },
  {
    rank: '#19', name: '현대 아이오닉5', model: 'NE / 전기차',
    buyPrice: '2,600–3,800만', exportUSD: '26,000–36,000', margin: '+280–560만', turnover: '20–38일',
    countries: ['🇦🇪 UAE'], theme: 'luxury',
  },
  {
    rank: '#20', name: '현대 넥쏘', model: '수소전기 / FCEV',
    buyPrice: '4,500–6,500만', exportUSD: '50,000–70,000', margin: '+700–1,500만', turnover: '40–90일',
    countries: ['🇸🇦 사우디 NEOM'], theme: 'luxury',
  },
];

// ── CTA Links ─────────────────────────────────────────────────────────────────
export const CTA_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfZ7D_LBiEocAdvHxOjbzEoL1S-quEVoERJSnLjagu-7nJAhg/viewform';
export const CURRICULUM_URL = 'https://sites.google.com/view/class-aimaster/%ED%99%88';
