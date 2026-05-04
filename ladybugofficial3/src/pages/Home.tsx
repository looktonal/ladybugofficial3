import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, ArrowRight, ShieldCheck, TrendingUp, MapPin, FileText, Car,
  Users, Zap, BadgeCheck, MessageCircle, CheckCircle2, ChevronDown,
  Clock, Award, Search, Truck, FileCheck, CreditCard, Package,
  Sparkles, Star, Quote, Shield
} from 'lucide-react';

const KAKAO_URL = 'http://pf.kakao.com/_xcbbxbX/chat';
const TEL = '1555-1829';

const Reveal = ({ children, delay = 0, className = '', y = 28 }: {
  children: React.ReactNode; delay?: number; className?: string; y?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const SectionHead = ({ eyebrow, title, desc }: {
  eyebrow: string; title: React.ReactNode; desc?: string;
}) => (
  <div className="text-center max-w-3xl mx-auto mb-14 md:mb-18">
    <span className="kicker justify-center mb-4">{eyebrow}</span>
    <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black text-foreground tracking-tight leading-[1.18] mb-5">
      {title}
    </h2>
    {desc && (
      <p className="text-muted-foreground text-[15px] md:text-base leading-relaxed">{desc}</p>
    )}
    <div className="w-10 h-[3px] bg-accent mx-auto mt-7 rounded-full" />
  </div>
);

/* ─── 데이터 ─── */

const HERO_SLIDES = [
  {
    image: '/images/hero/hero_export.jpg',
    kb: 'kb-a',
    title: '부당감가 없이',
    hi: '평균 50~100만 원',
    end: '더 받으세요',
    sub: '전국 2,000명 수출 바이어 경쟁 입찰 · 시장 최고가 달성',
  },
  {
    image: '/images/hero/hero_premium.jpg',
    kb: 'kb-b',
    title: '즉시 매입 + 경매 출품',
    hi: '모두 가능',
    end: '합니다',
    sub: '고객님 상황에 맞는 최적의 방법 — 상세하고 친절하게 안내드립니다',
  },
  {
    image: '/images/hero/hero_trust.jpg',
    kb: 'kb-c',
    title: '사고·고주행·폐차도',
    hi: '전 차종 매입',
    end: '가능',
    sub: '어떤 차든 최선의 방법으로 최고가를 찾아드립니다',
  },
];

const STATS = [
  { num: '18,000+', label: '누적 매입 실적' },
  { num: '98.4%', label: '고객 재추천율' },
  { num: '30분', label: '방문 후 평균 입금' },
  { num: '2,000명', label: '수출 바이어 경쟁 입찰' },
  { num: '365일', label: '연중무휴 상담' },
];

const MARQUEE = [
  '방금 전 용인시 벤츠 E클래스 — 타 업체 거절 후 LB TRUST 경매 출품, 최고가 80만 원 추가 수령',
  '화성시 포터2 냉동탑차 — 전국 2,000명 수출 바이어 경쟁 입찰, 시세보다 100만 원 더',
  '카카오톡 비대면 상담 가능 — 차량번호만 입력하면 평균 시세 무료 확인, 전국 무료 출장',
  '수원시 그랜저 IG — 경매 출품 대행 3일 만에 낙찰, 즉시 매입가보다 80만 원 추가 수령',
  '오산시 산타페 DM — 사고차·고주행·폐차도 전 차종 매입 가능, 당일 즉시 입금 완료',
];

const PROCESS_STEPS = [
  { n: 1, icon: Search,    title: '차량번호 입력 · 무료 시세 확인', desc: '차량번호 하나로 내 차 평균 시세를 무료로 즉시 확인합니다. 카카오톡 비대면 상담도 언제든 가능합니다.' },
  { n: 2, icon: Users,     title: '전문 평가사 배정 · 상세 안내',   desc: '1시간 이내 전담 평가사가 연락드립니다. 즉시 매입과 경매 출품 중 유리한 방법을 상세하고 친절하게 안내해 드립니다.' },
  { n: 3, icon: MapPin,    title: '전국 무료 출장 현장 평가',        desc: '출장비 0원. 전문 평가사가 고객님이 계신 곳으로 직접 방문합니다. 시세 산정 내역을 투명하게 공개합니다.' },
  { n: 4, icon: FileCheck, title: '계약 및 즉시 입금',               desc: '부당감가 ZERO. 투명한 가격 확정 후 계약서 작성, 30분 이내 실시간 계좌이체로 바로 입금해 드립니다.' },
  { n: 5, icon: BadgeCheck, title: '명의이전 완료 · 지속 안내',      desc: '명의이전·말소 완료 즉시 문자로 알려드립니다. 이후 중고차 관련 모든 문의도 지속적으로 안내해 드립니다.' },
];

const AUCTION_STEPS = [
  { n: 1, icon: FileText,   title: '경매 출품 신청 · 상세 상담',         desc: '카카오톡 비대면 상담도 가능합니다. 즉시 매입 대비 예상 추가 금액을 상세하고 친절하게 안내해 드립니다.' },
  { n: 2, icon: Truck,      title: '차량 탁송 · 경매장 입고 대행',       desc: '직접 가실 필요 없습니다. LB TRUST가 탁송부터 경매장 입고까지 전 과정을 대행합니다.' },
  { n: 3, icon: Users,      title: '성능점검 · 2,000명 경쟁 입찰',      desc: '공인 성능점검 후 전국 2,000명 수출 업자가 동시에 경쟁 입찰합니다. 경쟁이 가격을 높입니다.' },
  { n: 4, icon: Award,      title: '낙찰 or 유찰 — 안전 대응',          desc: '유찰돼도 걱정 없습니다. 재출품 또는 즉시 매입으로 안전하게 전환해 드립니다.' },
  { n: 5, icon: CreditCard, title: '낙찰 대금 정산 · 서류 안내',        desc: '낙찰 확정 즉시 명의이전 서류 안내, 낙찰 대금이 고객님 계좌로 즉시 입금됩니다.' },
  { n: 6, icon: Package,    title: '명의이전·말소 완료 · 지속 안내',    desc: '명의이전·말소 완료까지 LB TRUST가 끝까지 책임집니다. 이후 중고차 관련 문의도 언제든 안내드립니다.' },
];

// 실제 업로드 차량 6종 — LADYBUG TRUST MOTERS 브랜드 번호판 표기로 실번호 완전 가려짐
const STATUS_CARS = [
  {
    image: '/images/cars/car_benz_eclass.jpg',
    badge: '수입 프리미엄', badgeColor: 'bg-[#1a1200]',
    status: '경매 낙찰 완료', statusColor: 'bg-accent',
    title: '벤츠 E-클래스 E300 AMG',
    meta: ['용인시', '2019년식', '42,000km'],
    price: '경매 출품 최고가 낙찰',
    sub: '전국 2,000명 경쟁 입찰 성사',
  },
  {
    image: '/images/cars/car_porter_frig.jpg',
    badge: '수출 화물', badgeColor: 'bg-primary-800',
    status: '수출 확정', statusColor: 'bg-emerald-700',
    title: '현대 포터2 냉동탑차',
    meta: ['화성시', '2016년식', '142,000km'],
    price: '수출 직거래 매입',
    sub: '시세보다 100만 원 추가 수령',
  },
  {
    image: '/images/cars/car_sonata.jpg',
    badge: '국산 세단', badgeColor: 'bg-primary-700',
    status: '즉시 매입 완료', statusColor: 'bg-emerald-700',
    title: '현대 YF쏘나타',
    meta: ['수원시', '2010년식', '210,000km'],
    price: '즉시 매입 확정',
    sub: '고주행에도 포기 없이 최고가',
  },
  {
    image: '/images/cars/car_santafe.jpg',
    badge: '국산 SUV', badgeColor: 'bg-primary-700',
    status: '최고가 확정', statusColor: 'bg-emerald-700',
    title: '현대 산타페 DM',
    meta: ['오산시', '2013년식', '120,000km'],
    price: '즉시 매입 확정',
    sub: '당일 계좌이체 30분 완료',
  },
  {
    image: '/images/cars/car_starex.jpg',
    badge: '승합 매입', badgeColor: 'bg-primary-700',
    status: '최고가 확정', statusColor: 'bg-sky-700',
    title: '현대 스타렉스 9인승',
    meta: ['화성시', '2019년식', '78,000km'],
    price: '즉시 매입 최고가',
    sub: '계약 후 30분 이내 입금',
  },
  {
    image: '/images/cars/car_k7.jpg',
    badge: '국산 세단', badgeColor: 'bg-primary-700',
    status: '즉시 매입 완료', statusColor: 'bg-sky-700',
    title: '기아 K7 프레스티지',
    meta: ['평택시', '2016년식', '95,000km'],
    price: '즉시 매입 확정',
    sub: '야간 방문·당일 입금 완료',
  },
];

const WHY_US = [
  { icon: TrendingUp,    title: '평균 50~100만 원 추가 수익',         desc: '유통 과정을 최소화해 고객님께 더 높은 금액을 돌려드립니다.' },
  { icon: Sparkles,      title: '즉시 매입 + 경매 출품 대행',          desc: '두 가지 방법 중 고객님 상황에 맞는 최적을 안내합니다.' },
  { icon: Award,         title: '2,000명 경쟁 입찰 · 시장 최고가',    desc: '경매 출품 시 전국 2,000명 수출 업자가 동시 입찰합니다.' },
  { icon: MessageCircle, title: '비대면 카카오톡 무료 상담',            desc: '방문 없이 카카오톡으로 언제든 무료 상담 가능합니다.' },
  { icon: MapPin,        title: '전국 무료 출장 · 출장비 0원',         desc: '제주도 포함 전국 어디든 추가 비용 없이 직접 방문합니다.' },
  { icon: Zap,           title: '차량번호 1초 · 시세 무료 확인',       desc: '차량번호만 입력하면 무료로 즉시 시세 확인 가능합니다.' },
  { icon: Car,           title: '전 차종 매입 · 조건 없음',            desc: '사고차·고주행·폐차도 모든 차종 매입, 거절당하셨어도 문의해주세요.' },
  { icon: ShieldCheck,   title: '부당감가 ZERO · 시세 투명 공개',      desc: '항목별 시세 내역을 공개합니다. 설명 없는 감가는 단 1원도 없습니다.' },
  { icon: FileCheck,     title: '표준화 프로세스 · 사전 전체 안내',    desc: '모든 절차를 방문 전에 미리 명확하게 알려드립니다.' },
  { icon: Users,         title: '거래 후 지속 안내 · 파트너십',        desc: '거래 완료 후에도 중고차 관련 모든 문의에 전문 안내를 드립니다.' },
];

const REVIEWS = [
  {
    initial: '김', name: '김○○ 님', info: '수원시 · BMW 5시리즈 · 경매 출품 대행',
    text: '딜러 2곳에서 사고 이력 때문에 안 된다고 했는데, LB TRUST에서 경매 출품 대행으로 예상보다 100만 원 가까이 더 받았습니다. 상담부터 입금까지 모든 과정을 안내해 주셔서 믿음이 갔어요.',
  },
  {
    initial: '박', name: '박○○ 님', info: '화성시 · 포터2 냉동탑차 · 수출 경매',
    text: '화물차는 어디 가도 싸게 준다기에 포기하려 했는데, 전국 2,000명 수출 바이어 경쟁 입찰로 시세보다 80만 원 넘게 더 받았습니다. 카카오톡 상담이 부담 없었고 당일 입금까지 최고였어요.',
  },
  {
    initial: '이', name: '이○○ 님', info: '용인시 · 그랜저 IG · 카카오톡 상담 후 즉시 매입',
    text: '카카오톡으로 먼저 비대면 상담을 했는데 상세하게 설명해 주셔서 바로 신뢰가 갔습니다. 방문 후 시세 내역을 항목별로 친절하게 안내해 주셔서 납득하고 계약했습니다. 할부 잔금 처리까지 알아서 해주셨어요.',
  },
];

const FAQS = [
  { q: '출장 비용이 정말 무료인가요?', a: '네, 완전 무료입니다. 전국 어디든 출장 방문과 견적은 무료이며, 계약이 이루어지지 않아도 방문 비용을 요구하지 않습니다. 방문이 부담스러우신 경우 카카오톡 비대면 상담도 가능합니다.' },
  { q: '사고차, 침수차도 매입이 가능한가요?', a: '가능합니다. 사고차, 침수차, 고주행 차량, 폐차 대상까지 전 차종 매입 가능합니다. 카카오톡으로 차량 상태를 먼저 알려주시면 최적의 방법을 상세하게 안내해 드립니다.' },
  { q: '할부나 대출이 남아있는 차도 팔 수 있나요?', a: '네, 가능합니다. 잔여 할부금 및 저당 말소 처리를 LB TRUST가 대행합니다. 고객님이 따로 처리하실 필요 없이 저희가 절차를 안내하고 진행해 드립니다.' },
  { q: '경매 출품과 즉시 매입, 어느 게 더 유리한가요?', a: '차량 상태에 따라 다릅니다. 즉시 매입은 당일 빠르게 처리되고, 경매 출품 대행은 평균 50~100만 원 더 받을 수 있습니다. 상담 시 두 방법의 예상 금액을 비교해 상세히 안내드립니다.' },
  { q: '입금은 정말 그날 바로 되나요?', a: '즉시 매입의 경우 계약서 작성 완료 후 30분 이내 실시간 계좌이체로 처리됩니다. 입금 전 과정도 사전에 안내드리니 안심하고 진행하실 수 있습니다.' },
];

/* ─── MAIN ─── */
export default function Home() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [carNo,   setCarNo]   = useState('');
  const [phone,   setPhone]   = useState('');
  const [mileage, setMileage] = useState('');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [showModal, setShowModal] = useState(false);

  // Ken Burns 14s · 전환 1.4s → 7s 간격
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);

  const canSubmit = carNo.trim().length >= 4 && phone.trim().length >= 9;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setShowModal(true);
    setCarNo(''); setPhone(''); setMileage('');
  };

  const scrollToForm = () =>
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <div id="top" className="relative">

      {/* ══ HERO ══ */}
      <section className="relative bg-[#000b1f] text-white overflow-hidden min-h-[660px] lg:min-h-[740px]">
        {/* 배경 슬라이드 */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((s, i) => (
            <div key={i} className={`hero-bg-slide${heroIdx === i ? ' is-active' : ''}`} aria-hidden="true">
              <img src={s.image} alt="" className={`hero-bg-img ${s.kb}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#000b1f]/96 via-[#001533]/78 to-[#001533]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000b1f]/75 via-transparent to-[#000b1f]/25" />
          <div className="absolute inset-0 bg-dot-pattern opacity-25" />
        </div>

        <div className="relative z-10 container mx-auto px-6 py-16 md:py-24 lg:py-30 grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
          {/* 텍스트 */}
          <Reveal>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full text-[12px] font-semibold mb-6">
              <span className="w-1.5 h-1.5 bg-accent rounded-full pulse-dot flex-shrink-0" />
              전문 평가사 즉시 연결 · 카카오톡 비대면 상담 가능
            </div>

            <h1 className="font-heading text-[2.1rem] md:text-[3.2rem] lg:text-[3.7rem] font-black leading-[1.09] tracking-tight mb-6">
              내 차 팔기,<br />
              <span className="text-white/90">{HERO_SLIDES[heroIdx].title}</span><br />
              <span className="text-accent">{HERO_SLIDES[heroIdx].hi}</span>
              <span className="text-white"> {HERO_SLIDES[heroIdx].end}</span>
            </h1>

            <p className="text-white/80 text-[15px] md:text-base leading-relaxed mb-8 max-w-[560px]">
              전국 <strong className="text-accent">2,000명</strong> 수출 바이어의 경쟁 입찰로 시장 최고가를 이끌어냅니다.<br className="hidden md:block" />
              즉시 매입 · 경매 출품 대행 — 투명한 시세 공개, 사전 전체 안내.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8 flex-wrap">
              <button onClick={scrollToForm}
                className="btn-accent inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-[14px]">
                <Car className="w-4 h-4" /> 차량번호로 무료 시세 확인
              </button>
              <a href={`tel:${TEL}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-6 py-3.5 rounded-xl font-bold text-[14px] hover:bg-white hover:text-primary transition-all">
                <Phone className="w-4 h-4" /> {TEL}
              </a>
              <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer"
                className="btn-kakao inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-[14px]">
                <MessageCircle className="w-4 h-4" /> 카카오톡 상담
              </a>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {['출장비 0원', '비대면 카카오톡 상담', '당일 즉시 입금', '부당감가 ZERO'].map((t, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 text-white/70 text-[12.5px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> {t}
                </span>
              ))}
            </div>

            {/* 슬라이드 인디케이터 */}
            <div className="flex gap-2 mt-8">
              {HERO_SLIDES.map((_, i) => (
                <button key={i} onClick={() => setHeroIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${heroIdx === i ? 'w-10 bg-accent' : 'w-4 bg-white/30'}`}
                  aria-label={`슬라이드 ${i + 1}`} />
              ))}
            </div>
          </Reveal>

          {/* 시세 조회 폼 */}
          <Reveal delay={0.15}>
            <form id="quote" onSubmit={handleSubmit}
              className="frame-precision bg-white text-foreground rounded-2xl p-7 md:p-8 shadow-2xl relative">
              <div className="absolute -top-3 left-7 bg-accent text-white text-[11px] font-black px-3 py-1 rounded-full tracking-wider shadow-md">
                30초 무료 조회
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-1.5 flex items-center gap-2 mt-2">
                <Car className="w-5 h-5 text-accent" /> 내 차 최고가 무료 조회
              </h3>
              <p className="text-muted-foreground text-[13px] mb-5">
                30초면 충분합니다 — <strong className="text-primary">차량번호 하나로 시작</strong>
              </p>

              <div className="space-y-3.5">
                {[
                  { label: '차량번호', type: 'text',  val: carNo,   set: setCarNo,   ph: '예: 12가 3456' },
                  { label: '연락처',   type: 'tel',   val: phone,   set: setPhone,   ph: '010-0000-0000' },
                  { label: '주행거리', type: 'text',  val: mileage, set: setMileage, ph: '예: 85,000km' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-[12px] font-bold text-foreground mb-1.5">{f.label}</label>
                    <input
                      type={f.type} value={f.val} placeholder={f.ph}
                      onChange={e => f.set(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 text-[14px] font-medium transition-all" />
                  </div>
                ))}
              </div>

              <button type="submit" disabled={!canSubmit}
                className={`w-full mt-5 py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 transition-all ${
                  canSubmit
                    ? 'btn-accent cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                내 차 평균 시세 무료 확인하기 <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-muted-foreground mt-3 text-center">
                🔒 개인정보 안전 보호 · 스팸 없음 · 친절하고 상세한 안내 보장
              </p>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ══ STATS 바 ══ */}
      <section className="bg-[#000b1f] border-t border-white/5">
        <div className="container mx-auto px-6 py-10 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {STATS.map((s, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="text-center">
                  <div className="num-ticker text-2xl md:text-3xl font-black text-accent leading-none mb-2">{s.num}</div>
                  <div className="text-[12px] md:text-[13px] font-semibold text-white/65">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="bg-primary-900 text-white py-3.5 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="mx-8 text-[13px] font-medium inline-flex items-center gap-2">
              <span className="w-1 h-1 bg-accent rounded-full flex-shrink-0" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ══ 배너 1: 무료 출장 ══ */}
      <section className="relative h-[280px] md:h-[340px] overflow-hidden line-sweep">
        <img src="/images/cars/car_starex.jpg" alt="전국 무료 출장 매입" className="absolute inset-0 w-full h-full object-cover object-center" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000b1f]/96 via-[#001533]/75 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <Reveal>
            <div className="max-w-xl text-white">
              <span className="kicker mb-3">전국 무료 출장 서비스</span>
              <h3 className="text-2xl md:text-3xl font-black leading-tight mt-3 mb-3">전국 어디든 무료 출장 — 출장비 0원</h3>
              <p className="text-white/80 text-[14px] md:text-[15px] leading-relaxed">
                제주도 포함 전국 방문 가능. 전문 평가사가 고객님이 계신 곳으로 직접 찾아갑니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ 매입 절차 5단계 ══ */}
      <section id="process" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <Reveal><SectionHead
            eyebrow="매입 절차"
            title={<>딱 5단계, 사전에 모든 과정을 <span className="text-accent">안내</span>해 드립니다</>}
            desc="차량번호 하나로 시작해서 입금까지 — 표준화된 프로세스로 모든 절차를 미리 알려드립니다."
          /></Reveal>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="group relative h-full bg-white rounded-2xl p-6 border border-border card-hover">
                    <span className="absolute top-4 right-4 text-[11px] font-black bg-primary text-white w-7 h-7 rounded-full flex items-center justify-center">
                      {s.n}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-black text-[15px] text-foreground mb-2.5 leading-snug">{s.title}</h4>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ Split: 즉시 매입 ══ */}
      <section className="bg-secondary/50 hatch-soft">
        <div className="container mx-auto px-6 py-16 md:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] frame-precision">
              <img src="/images/cars/car_porter_frig.jpg" alt="즉시 매입" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute bottom-4 left-4 glass-ink rounded-xl px-4 py-2.5">
                <div className="text-[10px] font-bold text-accent tracking-widest uppercase">즉시 매입</div>
                <div className="text-sm font-black text-white">방문 당일 계약 · 입금</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="kicker mb-4">즉시 매입 서비스</span>
            <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mt-4 mb-5">
              즉시 매입 —<br /><span className="text-accent">빠르고 안전한 처리</span>
            </h2>
            <p className="text-muted-foreground text-[15px] leading-relaxed mb-7">
              복잡한 대기 없이 방문 당일 계약과 입금을 동시에. 화물차·트럭 등 상용차도 조건 없이 매입합니다.
              사전에 모든 과정을 안내드려 현장에서 놀라는 일이 없습니다.
            </p>
            <button onClick={scrollToForm}
              className="btn-ink inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-[14px]">
              <Car className="w-4 h-4" /> 지금 무료 시세 확인하기 <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ══ 매입 현황 6칸 ══ */}
      <section id="status" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <Reveal><SectionHead
            eyebrow="매입 현황"
            title={<>오늘도 <span className="text-accent">50~100만 원 더</span> 받은 차들</>}
            desc="즉시 매입과 경매 출품 대행 — 두 가지 방법으로 실제 거래된 차량 기록입니다."
          /></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STATUS_CARS.map((c, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="bg-white rounded-2xl overflow-hidden border border-border card-hover">
                  <div className="relative h-52 overflow-hidden plate-safe">
                    <img src={c.image} alt={c.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                    <span className={`absolute top-3 left-3 ${c.badgeColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full`}>
                      {c.badge}
                    </span>
                    <span className={`absolute top-3 right-3 ${c.statusColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1`}>
                      <CheckCircle2 className="w-3 h-3" /> {c.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-black text-[16px] text-foreground mb-2">{c.title}</h3>
                    <div className="flex flex-wrap gap-2 text-[11.5px] text-muted-foreground mb-3">
                      {c.meta.map((m, j) => (
                        <span key={j} className="inline-flex items-center gap-1 bg-muted px-2 py-0.5 rounded-full">{m}</span>
                      ))}
                    </div>
                    <div className="border-t border-border pt-3 flex items-end justify-between">
                      <div>
                        <div className="text-[13px] font-black text-accent">{c.price}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{c.sub}</div>
                      </div>
                      <Star className="w-4 h-4 text-accent fill-accent" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 배너 2: 전 차종 매입 ══ */}
      <section className="relative h-[280px] md:h-[340px] overflow-hidden line-sweep">
        <img src="/images/cars/car_santafe.jpg" alt="전 차종 매입" className="absolute inset-0 w-full h-full object-cover object-center" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#000b1f]/96 via-[#001533]/75 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center justify-end">
          <Reveal>
            <div className="max-w-xl text-white text-right">
              <span className="kicker justify-end mb-3 flex">전 차종 무조건 매입</span>
              <h3 className="text-2xl md:text-3xl font-black leading-tight mt-3 mb-3">사고차 · 고주행 · 폐차 · 화물 — 전 차종 매입</h3>
              <p className="text-white/80 text-[14px] md:text-[15px] leading-relaxed">
                다른 곳에서 거절당한 차도 괜찮습니다. 어떤 상태든 최선의 방법으로 최고가를 찾아드립니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ 경매 출품 절차 6단계 ══ */}
      <section id="auction" className="py-20 md:py-28 bg-secondary/40 hatch-soft">
        <div className="container mx-auto px-6">
          <Reveal><SectionHead
            eyebrow="경매 출품 대행"
            title={<>경매 출품 대행으로 <span className="text-accent">더 받으세요</span></>}
            desc="전국 2,000명 수출 업자가 경쟁 입찰 — 즉시 매입보다 평균 50~100만 원 더 받을 수 있습니다."
          /></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AUCTION_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="relative bg-white rounded-2xl p-6 border border-border card-hover h-full">
                    <span className="absolute top-4 right-4 text-[11px] font-black bg-accent text-white w-7 h-7 rounded-full flex items-center justify-center">
                      {s.n}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/12 to-primary/8 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h4 className="font-black text-[15px] text-foreground mb-2.5 leading-snug">{s.title}</h4>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer"
              className="btn-kakao inline-flex items-center gap-2 px-7 py-4 rounded-xl font-black text-[15px]">
              <MessageCircle className="w-5 h-5" /> 경매 출품 카카오톡 상담 <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ══ Split: 경매 최고가 (reverse) ══ */}
      <section className="bg-background">
        <div className="container mx-auto px-6 py-16 md:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <span className="kicker mb-4">경매 출품 최고가</span>
            <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mt-4 mb-5">
              경매 출품 대행으로<br /><span className="text-accent">50~100만 원 더</span>
            </h2>
            <p className="text-muted-foreground text-[15px] leading-relaxed mb-7">
              전국 2,000명 수출 업자가 동시에 입찰합니다. 경쟁이 치열할수록 낙찰가는 올라갑니다.
              LB TRUST가 탁송부터 입금까지 모든 과정을 대행합니다.
            </p>
            <button onClick={() => document.getElementById('auction')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ink inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-[14px]">
              <Award className="w-4 h-4" /> 경매 출품 절차 보기 <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] frame-precision plate-safe">
              <img src="/images/cars/car_benz_eclass.jpg" alt="경매 출품 대행 최고가" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute bottom-4 right-4 bg-accent text-white rounded-xl px-4 py-2.5 shadow-lg">
                <div className="text-[10px] font-bold tracking-widest uppercase">최고가 낙찰</div>
                <div className="text-sm font-black">2,000명 경쟁 입찰</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ Why LB TRUST 10가지 ══ */}
      <section id="why" className="py-20 md:py-28 bg-[#f4f6fa] bg-grid-pattern">
        <div className="container mx-auto px-6">
          <Reveal><SectionHead
            eyebrow="LB TRUST를 선택하는 이유"
            title={<>LB TRUST를 선택해야 하는 <span className="text-accent">10가지 이유</span></>}
            desc="단순한 중고차 매입업체가 아닙니다. 고객님 차량에 최고의 가치를 더해드리는 신뢰 파트너입니다."
          /></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {WHY_US.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={i} delay={(i % 5) * 0.06}>
                  <div className="bg-white rounded-2xl p-5 border border-border h-full card-hover">
                    <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-black text-[14px] text-foreground mb-2 leading-snug">{w.title}</h4>
                    <p className="text-[12.5px] text-muted-foreground leading-relaxed">{w.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ 고객 후기 ══ */}
      <section id="reviews" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <Reveal><SectionHead
            eyebrow="실제 고객 후기"
            title={<>실제 거래 고객의 <span className="text-accent">생생한 이야기</span></>}
            desc="광고 문구가 아닙니다. 실제로 거래하신 고객분들이 직접 남긴 이야기입니다."
          /></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative bg-white rounded-2xl p-7 border border-border card-hover h-full">
                  <Quote className="absolute top-5 right-5 w-8 h-8 text-accent/15" />
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-accent fill-accent" />)}
                  </div>
                  <p className="text-[14px] text-foreground leading-relaxed mb-6 min-h-[120px]">"{r.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-accent-700 text-white font-black flex items-center justify-center text-base">
                      {r.initial}
                    </div>
                    <div>
                      <div className="font-bold text-[13.5px] text-foreground">{r.name}</div>
                      <div className="text-[11.5px] text-muted-foreground">{r.info}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section id="faq" className="py-20 md:py-28 bg-secondary/40">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal><SectionHead
            eyebrow="자주 묻는 질문"
            title={<>자주 묻는 질문 — <span className="text-accent">솔직하게</span> 답합니다</>}
          /></Reveal>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-xl border border-border overflow-hidden">
                  <button
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-muted/30 transition-colors">
                    <span className="font-bold text-[14.5px] md:text-[15px] text-foreground pr-4">{f.q}</span>
                    <ChevronDown className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${faqOpen === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${faqOpen === i ? 'max-h-96' : 'max-h-0'}`}>
                    <p className="px-6 pb-5 text-[13.5px] text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 최종 CTA ══ */}
      <section className="relative py-20 md:py-28 bg-ink-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />
        <div className="absolute inset-0 bg-noise opacity-60" />
        <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
          <Reveal>
            <span className="kicker justify-center mb-4">지금 바로 시작하세요</span>
            <h2 className="text-3xl md:text-5xl font-black leading-[1.15] mt-4 mb-5">
              지금 차량번호 입력하고<br />
              <span className="text-accent">내 차 평균 시세</span> 무료로 확인하세요
            </h2>
            <p className="text-white/75 text-[15px] md:text-base mb-10">
              전국 무료 출장 · 카카오톡 비대면 상담 · 상세하고 친절한 안내
            </p>
            <a href={`tel:${TEL}`}
              className="inline-block font-heading text-5xl md:text-6xl font-black text-accent tracking-tight mb-3 hover:brightness-110 transition-all">
              {TEL}
            </a>
            <p className="text-white/55 text-[13px] mb-10">연중무휴 09:00~21:00 · 전화가 부담스러우시면 카카오톡으로</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={scrollToForm}
                className="btn-accent inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-black text-[14px]">
                <Car className="w-4 h-4" /> 차량번호로 무료 시세 확인
              </button>
              <a href={`tel:${TEL}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-7 py-4 rounded-xl font-black text-[14px] hover:bg-white hover:text-primary transition-all">
                <Phone className="w-4 h-4" /> 전화 상담
              </a>
              <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer"
                className="btn-kakao inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-black text-[14px]">
                <MessageCircle className="w-4 h-4" /> 카카오톡 무료 상담
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-10">
              {['연중무휴 09:00~21:00', '부당감가 ZERO', '시세 내역 투명 공개', '당일 30분 이내 입금'].map((t, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 text-white/65 text-[12.5px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ 접수 완료 모달 ══ */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setShowModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl"
            onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9 text-accent" />
            </div>
            <h3 className="text-2xl font-black text-foreground mb-3">접수 완료!</h3>
            <p className="text-muted-foreground text-[14px] leading-relaxed mb-6">
              시세 조회 신청이 완료되었습니다.<br />
              담당 전문 평가사가 <strong className="text-accent">1시간 이내</strong>에 연락드리겠습니다.
            </p>
            <p className="text-[13px] text-muted-foreground mb-2">급하신 경우 지금 바로 전화주세요</p>
            <a href={`tel:${TEL}`} className="font-heading text-3xl font-black text-accent block mb-6 hover:brightness-110 transition-colors">
              {TEL}
            </a>
            <button onClick={() => setShowModal(false)}
              className="w-full btn-accent py-3.5 rounded-xl font-black text-[14px]">
              확인
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
