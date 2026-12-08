import { useCallback, useEffect, useState } from 'react';
import { CHINESE_OFFERS, type ChineseOffer } from './data/chaverseData';
import { IntroAndHero } from './components/IntroAndHero';
import { TeaSlider } from './components/TeaSlider';
import { ChineseOffersAndMenu } from './components/ChineseOffersAndMenu';
import { OfferDetailModal } from './components/OfferDetailModal';

export default function App() {
  const [activeOffer, setActiveOffer] = useState<ChineseOffer | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showFloatingBar, setShowFloatingBar] = useState(false);

  // Show minimal sticky navigation bar once scrolled into Offers / Menu
  useEffect(() => {
    const onScroll = () => {
      const offersEl = document.getElementById('offers');
      if (!offersEl) return;
      setShowFloatingBar(window.scrollY >= offersEl.offsetTop - 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyCode = useCallback((code: string, offerTitle: string) => {
    const msg = `Code ${code} copied for ${offerTitle} — show at table`;
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const handleOpenOfferById = useCallback((offerId: string) => {
    const found = CHINESE_OFFERS.find((o) => o.id === offerId);
    if (found) setActiveOffer(found);
  }, []);

  const handleNavigate = useCallback((target: 'top' | 'teas' | 'offers' | 'menu') => {
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen w-full relative">
      {/* Minimal Sticky Top Navigation (3-Zone Contract, Zero Cart / Zero Payment) */}
      {showFloatingBar && (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#f3e3d6]/95 backdrop-blur-md border-b border-[#2a1210]/12 px-6 md:px-14 py-3.5 flex items-center justify-between gap-8 text-[#2a1210]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('top');
            }}
            className="font-serif-display text-lg md:text-xl tracking-[0.38em] whitespace-nowrap shrink-0 text-[#2a1210] hover:text-[#7a1c1a] transition-colors"
          >
            CHAVERSE
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.22em]">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('top');
              }}
              className="whitespace-nowrap shrink-0 text-[#6e5a52] hover:text-[#2a1210] transition-colors"
            >
              HOME
            </a>
            <a
              href="#teas"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('teas');
              }}
              className="whitespace-nowrap shrink-0 text-[#6e5a52] hover:text-[#2a1210] transition-colors"
            >
              OUR TEAS
            </a>
            <a
              href="#offers"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('offers');
              }}
              className="whitespace-nowrap shrink-0 text-[#2a1210] font-medium hover:text-[#7a1c1a] transition-colors"
            >
              CHINESE OFFERS
            </a>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('menu');
              }}
              className="whitespace-nowrap shrink-0 text-[#6e5a52] hover:text-[#2a1210] transition-colors"
            >
              OUR MENU
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleNavigate('offers')}
            className="bg-[#7a1c1a] text-[#f7f2e9] px-4 py-2 text-xs font-medium tracking-[0.18em] hover:bg-[#5f1413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ALL OFFERS
          </button>
        </header>
      )}

      <main>
        <IntroAndHero onNavigate={handleNavigate} onIntroFinished={() => {}} />

        <TeaSlider
          overlayOpen={activeOffer !== null}
          onNavigate={handleNavigate}
          onOpenOfferById={handleOpenOfferById}
        />

        <ChineseOffersAndMenu
          onOpenOffer={(offer) => setActiveOffer(offer)}
          onCopyCode={handleCopyCode}
          onNavigate={handleNavigate}
        />
      </main>

      {/* Offer Details Modal */}
      <OfferDetailModal
        offer={activeOffer}
        onClose={() => setActiveOffer(null)}
        onCopyCode={handleCopyCode}
      />

      {/* Quiet Voucher Copy Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[95] bg-[#2a1210] text-[#f7f2e9] border border-[#e0b860]/35 px-5 py-3.5 text-xs tracking-wide shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
