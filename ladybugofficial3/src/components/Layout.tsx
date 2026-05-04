import { useState, useEffect } from 'react';
import { Phone, Menu, X, MessageCircle } from 'lucide-react';

const KAKAO_URL = 'http://pf.kakao.com/_xcbbxbX/chat';
const TEL = '1555-1829';

export function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/97 backdrop-blur-md shadow-md py-3 border-b border-border/60' : 'bg-white/98 backdrop-blur-sm py-4 border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div
            className="font-heading text-2xl font-black text-primary cursor-pointer tracking-tighter select-none hover:text-accent transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            LB<span className="text-accent">·</span>TRUST
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            <button onClick={() => scrollToSection('process')} className="text-[13px] font-semibold text-muted-foreground hover:text-primary transition-colors">매입 절차</button>
            <button onClick={() => scrollToSection('status')} className="text-[13px] font-semibold text-muted-foreground hover:text-primary transition-colors">매입 현황</button>
            <button onClick={() => scrollToSection('why')} className="text-[13px] font-semibold text-muted-foreground hover:text-primary transition-colors">LB TRUST 강점</button>
            <button onClick={() => scrollToSection('auction')} className="text-[13px] font-semibold text-accent hover:text-primary transition-colors">경매 출품문의</button>
            <button onClick={() => scrollToSection('faq')} className="text-[13px] font-semibold text-muted-foreground hover:text-primary transition-colors">FAQ</button>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href={KAKAO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#FEE500] text-[#3C1E1E] px-4 py-2 rounded-full font-bold text-[13px] hover:brightness-95 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              카카오 상담
            </a>
            <a
              href={`tel:${TEL}`}
              className="flex items-center gap-1.5 border-2 border-accent text-accent px-4 py-2 rounded-full font-bold text-[13px] hover:bg-accent hover:text-white transition-all"
            >
              <Phone className="w-4 h-4" />
              {TEL}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="메뉴"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-border shadow-lg py-4 px-6 flex flex-col gap-3">
            <button onClick={() => scrollToSection('process')} className="text-left text-base font-semibold text-foreground py-2">매입 절차</button>
            <button onClick={() => scrollToSection('status')} className="text-left text-base font-semibold text-foreground py-2">매입 현황</button>
            <button onClick={() => scrollToSection('why')} className="text-left text-base font-semibold text-foreground py-2">LB TRUST 강점</button>
            <button onClick={() => scrollToSection('auction')} className="text-left text-base font-semibold text-accent py-2">경매 출품문의</button>
            <button onClick={() => scrollToSection('faq')} className="text-left text-base font-semibold text-foreground py-2">FAQ</button>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 bg-[#FEE500] text-[#3C1E1E] px-4 py-3 rounded-lg font-bold">
                <MessageCircle className="w-5 h-5" /> 카카오 상담
              </a>
              <a href={`tel:${TEL}`} className="flex items-center justify-center gap-1.5 bg-primary text-white px-4 py-3 rounded-lg font-bold">
                <Phone className="w-5 h-5" /> 전화 상담
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-[76px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#081327] text-white/70 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-1">
              <div className="font-heading text-2xl font-black text-white mb-4 tracking-tighter">
                LB<span className="text-accent">·</span>TRUST
              </div>
              <p className="text-sm leading-relaxed mb-6 text-white/60">
                중고차 수출매입 · 경매 출품대행 전문<br />
                레이디버그 트러스트 오토
              </p>
              <a href={`tel:${TEL}`} className="font-heading text-3xl font-black text-accent block mb-2">{TEL}</a>
              <p className="text-xs text-white/40">평일·주말·공휴일 09:00 ~ 21:00</p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5 text-sm">서비스</h4>
              <ul className="space-y-3 text-sm text-white/60">
                <li><button onClick={() => scrollToSection('hero')} className="hover:text-accent transition-colors">즉시 수출매입</button></li>
                <li><button onClick={() => scrollToSection('auction')} className="hover:text-accent transition-colors">경매 출품대행</button></li>
                <li><button onClick={() => scrollToSection('process')} className="hover:text-accent transition-colors">매입 절차 안내</button></li>
                <li><button onClick={() => scrollToSection('faq')} className="hover:text-accent transition-colors">자주 묻는 질문</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5 text-sm">회사 정보</h4>
              <ul className="space-y-3 text-sm text-white/60">
                <li>상호 · 레이디버그 트러스트 오토</li>
                <li>대표 · 김기성</li>
                <li>이메일 · nnbc43@naver.com</li>
                <li>영업 지역 · 경기 화성 · 용인 · 수원 외 전국</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5 text-sm">개인정보 보호</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                본 페이지에서 수집하는 개인정보(차량번호·연락처)는<br />
                상담 목적 외에는 사용되지 않으며,<br />
                상담 완료 후 즉시 파기합니다.
              </p>
              <div className="flex gap-3 mt-4">
                <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">카카오톡 상담</a>
                <span className="text-white/20">|</span>
                <a href={`tel:${TEL}`} className="text-xs text-accent hover:underline">전화 상담</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 text-center text-xs text-white/40 flex flex-col md:flex-row justify-between items-center gap-3">
            <p>© 2026 LB TRUST · 레이디버그 트러스트 오토. All Rights Reserved.</p>
            <p>부당감가 ZERO · 시세 내역 투명 공개 · 상세하고 친절한 안내 약속</p>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          href={KAKAO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FEE500] text-[#3C1E1E] w-14 h-14 rounded-full shadow-xl hover:scale-110 transition-all flex items-center justify-center"
          aria-label="카카오톡 상담"
          title="카카오톡 상담"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a
          href={`tel:${TEL}`}
          className="bg-accent text-white w-14 h-14 rounded-full shadow-xl hover:bg-accent-600 hover:scale-110 transition-all flex items-center justify-center"
          aria-label="전화 상담"
          title="전화 상담"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
