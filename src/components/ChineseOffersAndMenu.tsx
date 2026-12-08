import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Clock,
  Users,
  Flame,
  Copy,
  Check,
  ArrowUpRight,
  CalendarDays,
} from 'lucide-react';
import {
  ASSETS,
  CHINESE_OFFERS,
  DINING_WINDOWS,
  OFFER_CATEGORIES,
  TEA_SLIDES,
  WEEKLY_SPECIALS,
  type ChineseOffer,
  type DiningWindow,
  type OfferCategory,
} from '../data/chaverseData';
import { getCropStyle } from '../utils/canvasAssets';

interface ChineseOffersAndMenuProps {
  onOpenOffer: (offer: ChineseOffer) => void;
  onCopyCode: (code: string, offerTitle: string) => void;
  onNavigate: (target: 'top' | 'teas' | 'offers' | 'menu') => void;
}

export function ChineseOffersAndMenu({
  onOpenOffer,
  onCopyCode,
  onNavigate,
}: ChineseOffersAndMenuProps) {
  const menuRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<OfferCategory>('all');
  const [selectedWindow, setSelectedWindow] = useState<DiningWindow>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scroll reveal for #menu .rv elements
  useEffect(() => {
    const menuEl = menuRef.current;
    if (!menuEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rvNodes = Array.from(menuEl.querySelectorAll<HTMLElement>('.rv'));

    if (reduced) {
      rvNodes.forEach((node) => node.classList.add('shown'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);

          const parent = el.parentElement;
          const siblings = parent
            ? Array.from(parent.children).filter((c) => c.classList.contains('rv'))
            : [el];
          const idx = Math.max(0, siblings.indexOf(el));
          const delay = (idx % 2) * 140;

          el.animate(
            [
              { opacity: 0, transform: 'translateY(40px)' },
              { opacity: 1, transform: 'translateY(0px)' },
            ],
            {
              duration: 900,
              delay,
              easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
              fill: 'forwards',
            }
          );
          el.classList.add('shown');
        });
      },
      { threshold: 0.18 }
    );

    rvNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const bowlStyles = useMemo(
    () => TEA_SLIDES.map((slide) => getCropStyle(slide.bowlUrl, slide.bowlBox)),
    []
  );

  const plumStyle = useMemo(
    () => ({
      backgroundImage: `url("${ASSETS.plumCorner}")`,
    }),
    []
  );

  const spotlightOffer = CHINESE_OFFERS[0];

  const filteredOffers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHINESE_OFFERS.filter((offer) => {
      if (selectedCategory !== 'all' && offer.category !== selectedCategory) return false;
      if (selectedWindow !== 'all' && offer.diningWindow !== selectedWindow) return false;
      if (!q) return true;
      return (
        offer.title.toLowerCase().includes(q) ||
        offer.subtitle.toLowerCase().includes(q) ||
        offer.categoryLabel.toLowerCase().includes(q) ||
        offer.includedDishes.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, selectedWindow]);

  const handleCopy = (offer: ChineseOffer) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(offer.voucherCode).catch(() => {});
    }
    setCopiedId(offer.id);
    onCopyCode(offer.voucherCode, offer.title);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === offer.id ? null : curr));
    }, 1800);
  };

  return (
    <>
      {/* 4. CHINESE FOOD OFFERS & DINING DEALS SHOWCASE (#offers) */}
      <section
        id="offers"
        aria-label="Chinese Food Offers and Dining Specials"
        className="relative bg-[#efe0d2] text-[#2a1210] py-20 md:py-28 px-6 md:px-14 border-b border-[#2a1210]/10"
      >
        <div className="max-w-[1260px] mx-auto">
          {/* Editorial Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#2a1210]/12">
            <div>
              <div className="flex items-center gap-3 text-xs tracking-[0.28em] text-[#6e5a52]">
                <span>CHINESE CULINARY OFFERS</span>
                <span aria-hidden="true">·</span>
                <span className="font-jp tracking-widest">中华美食特惠</span>
                <span aria-hidden="true">·</span>
                <span>DINE-IN &amp; TAKEAWAY</span>
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal text-[#2a1210] mt-3 leading-[1.06] text-balance">
                Twelve Chinese Feasts.{' '}
                <span className="text-[#a8823c] italic">Exclusive House Offers.</span>
              </h2>
              <p className="text-sm md:text-base font-light text-[#6e5a52] max-w-2xl mt-4 leading-relaxed">
                From tableside-carved Peking duck banquets and stacked Cantonese dim sum towers to
                fiery Chengdu mala clay pots and simmering brass hot pots. Browse our seasonal
                dining offers and present any voucher code at the table — no online payment required.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6e5a52] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search duck, dim sum, hot pot..."
                  aria-label="Search Chinese food offers"
                  className="w-full sm:w-64 bg-[#f7efe6] border border-[#2a1210]/18 pl-10 pr-4 py-2.5 text-sm text-[#2a1210] placeholder:text-[#6e5a52]/70 focus:outline-none focus:border-[#7a1c1a]"
                />
              </div>

              <select
                value={selectedWindow}
                onChange={(e) => setSelectedWindow(e.target.value as DiningWindow)}
                aria-label="Filter by dining hours"
                className="bg-[#f7efe6] border border-[#2a1210]/18 px-4 py-2.5 text-sm text-[#2a1210] focus:outline-none focus:border-[#7a1c1a] cursor-pointer"
              >
                {DINING_WINDOWS.map((win) => (
                  <option key={win.id} value={win.id}>
                    {win.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Marquee Featured Chinese Banquet Spotlight */}
          <div className="mt-10 bg-[#1a0d0b] text-[#f7f2e9] border border-[#e0b860]/25 grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px]">
              <img
                src={spotlightOffer.imageUrl}
                alt={spotlightOffer.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-[#e0b860]">
                  <span>SIGNATURE HOUSE OFFER</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightOffer.savingsLabel.toUpperCase()}</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightOffer.serves.toUpperCase()}</span>
                </div>

                <h3 className="font-serif-display text-3xl md:text-5xl font-normal text-[#f7f2e9] mt-3 leading-tight">
                  {spotlightOffer.title}
                </h3>

                <p className="text-sm md:text-base font-light text-[#f7f2e9]/78 mt-3 leading-relaxed">
                  {spotlightOffer.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#f7f2e9]/82">
                  {spotlightOffer.includedDishes.slice(0, 4).map((dish) => (
                    <li key={dish} className="flex items-start gap-2">
                      <span className="text-[#e0b860] mt-0.5" aria-hidden="true">•</span>
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-6 border-t border-[#f7f2e9]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="font-serif-display text-4xl text-[#e0b860]">
                    {spotlightOffer.offerPrice}
                  </span>
                  <span className="text-sm text-[#f7f2e9]/50 line-through">
                    {spotlightOffer.regularPrice}
                  </span>
                  <span className="text-xs text-[#f7f2e9]/70">menu rate at table</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(spotlightOffer)}
                    className="inline-flex items-center gap-2 border border-[#e0b860]/60 px-4 py-2.5 text-xs font-medium tracking-[0.18em] text-[#e0b860] hover:bg-[#e0b860] hover:text-[#1a0d0b] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === spotlightOffer.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>COPIED {spotlightOffer.voucherCode}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>CODE: {spotlightOffer.voucherCode}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenOffer(spotlightOffer)}
                    className="inline-flex items-center gap-2 bg-[#7a1c1a] text-[#f7f2e9] px-5 py-2.5 text-xs font-medium tracking-[0.18em] hover:bg-[#932422] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>FULL FEAST DETAILS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-8">
            <div role="tablist" aria-label="Chinese food offer categories" className="flex flex-wrap items-center gap-2">
              {OFFER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'bg-[#2a1210] text-[#f7f2e9] border-[#2a1210]'
                        : 'bg-transparent text-[#2a1210] border-[#2a1210]/20 hover:border-[#7a1c1a] hover:text-[#7a1c1a]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs tracking-[0.14em] text-[#6e5a52] tabular-nums">
              SHOWING {filteredOffers.length} OF {CHINESE_OFFERS.length} OFFERS
            </div>
          </div>

          {/* 3-Column Uniform Offers Grid */}
          {filteredOffers.length === 0 ? (
            <div className="py-16 text-center border border-[#2a1210]/12 bg-[#f7efe6]">
              <p className="font-serif-display text-3xl text-[#2a1210]">
                No matching Chinese food offers found
              </p>
              <p className="text-sm text-[#6e5a52] mt-2">
                Try clearing your search or switching to all dining hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedWindow('all');
                }}
                className="mt-5 px-5 py-2.5 bg-[#2a1210] text-[#f7f2e9] text-xs tracking-[0.2em] uppercase hover:bg-[#7a1c1a] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredOffers.map((offer) => {
                const isCopied = copiedId === offer.id;
                return (
                  <article
                    key={offer.id}
                    className="group bg-[#f7efe6] border border-[#2a1210]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {/* Consistent 4:3 Culinary Photography */}
                    <button
                      type="button"
                      onClick={() => onOpenOffer(offer)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8d5c2] p-0 border-0 cursor-pointer text-left"
                      aria-label={`View details for ${offer.title}`}
                    >
                      <img
                        src={offer.imageUrl}
                        alt={offer.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Clean Editorial Metadata & Deal Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6e5a52]">
                        <div className="flex items-center gap-1.5 truncate">
                          <span>{offer.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{offer.serves}</span>
                        </div>
                        <span className="text-[#7a1c1a] font-medium whitespace-nowrap shrink-0">
                          {offer.savingsLabel}
                        </span>
                      </div>

                      <h3 className="font-serif-display text-2xl font-medium text-[#2a1210] mt-2 leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenOffer(offer)}
                          className="text-left hover:text-[#7a1c1a] transition-colors cursor-pointer bg-transparent border-0 p-0"
                        >
                          {offer.title}
                        </button>
                      </h3>

                      <p className="text-sm font-light text-[#6e5a52] mt-1.5 leading-relaxed line-clamp-2">
                        {offer.subtitle}
                      </p>

                      {/* Key Specs as Clean Unboxed Metadata */}
                      <div className="mt-4 pt-3 border-t border-[#2a1210]/10 space-y-1.5 text-xs text-[#6e5a52]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#a8823c] shrink-0" />
                          <span>{offer.validHours}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-[#7a1c1a] shrink-0" />
                            <span>{offer.spiceLevel}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[#a8823c] shrink-0" />
                            <span>{offer.includedDishes.length} Courses Included</span>
                          </span>
                        </div>
                      </div>

                      {/* Informational Menu Offer Rate + Voucher & Details Actions (Zero Payment) */}
                      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="font-serif-display text-3xl font-medium text-[#2a1210]">
                            {offer.offerPrice}
                          </span>
                          <span className="text-xs text-[#6e5a52] line-through">
                            {offer.regularPrice}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopy(offer)}
                            title="Copy dine-in voucher code"
                            className="inline-flex items-center gap-1.5 border border-[#2a1210]/20 px-3 py-2 text-xs font-medium text-[#2a1210] hover:border-[#7a1c1a] hover:text-[#7a1c1a] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#2a5c3f]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{offer.voucherCode}</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenOffer(offer)}
                            className="px-3.5 py-2 bg-[#7a1c1a] text-[#f7f2e9] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#5f1413] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Weekly Chinese Dining Calendar */}
          <div className="mt-16 pt-12 border-t border-[#2a1210]/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 text-xs tracking-[0.24em] text-[#6e5a52]">
                  <CalendarDays className="w-4 h-4 text-[#7a1c1a]" />
                  <span>WEEKLY DINING CALENDAR</span>
                </div>
                <h3 className="font-serif-display text-3xl md:text-4xl text-[#2a1210] mt-2">
                  Recurring House Specials Every Week
                </h3>
              </div>
              <p className="text-xs text-[#6e5a52]">
                Mention the offer code to your server — no deposits or online checkout.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WEEKLY_SPECIALS.map((spec) => {
                const matched = CHINESE_OFFERS.find((o) => o.id === spec.offerId);
                return (
                  <div
                    key={spec.day}
                    className="bg-[#f7efe6] border border-[#2a1210]/12 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#6e5a52]">
                        <span className="font-medium text-[#7a1c1a] uppercase tracking-[0.16em]">
                          {spec.day}
                        </span>
                        <span>{spec.highlight}</span>
                      </div>
                      <h4 className="font-serif-display text-2xl font-medium text-[#2a1210] mt-2">
                        {spec.title}
                      </h4>
                      <p className="text-xs font-light text-[#6e5a52] mt-2 leading-relaxed">
                        {spec.detail}
                      </p>
                    </div>
                    {matched && (
                      <button
                        type="button"
                        onClick={() => onOpenOffer(matched)}
                        className="mt-4 text-left text-xs font-medium tracking-[0.16em] uppercase text-[#7a1c1a] hover:text-[#2a1210] transition-colors cursor-pointer bg-transparent border-0 p-0 inline-flex items-center gap-1"
                      >
                        <span>Inspect Offer</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL TEA RITUALS MENU (#menu) */}
      <section id="menu" ref={menuRef} aria-label="Six Teas, Six Rituals">
        <div className="plum l" style={plumStyle} aria-hidden="true" />
        <div className="plum r" style={plumStyle} aria-hidden="true" />

        <div className="mhead">
          <div>
            <div className="meyebrow rv">
              <span>OUR MENU</span>
              <span className="dash" aria-hidden="true" />
              <span className="font-jp">六種</span>
            </div>
            <h2 className="rv">
              SIX TEAS.
              <em>SIX RITUALS.</em>
            </h2>
          </div>

          <p className="rv">
            Six distinct teas, six mindful moments. From vibrant matcha to mellow hojicha, each
            cup accompanies our Chinese banquets and invites you to slow down, breathe, and be
            present.
          </p>
        </div>

        <div id="cards">
          {TEA_SLIDES.map((slide, idx) => (
            <article key={slide.id} className="menu-card rv">
              <div className="cimg">
                <div className="bw" role="img" aria-label={slide.menuTitle} style={bowlStyles[idx]} />
              </div>
              <h3>{slide.menuTitle}</h3>
              <p>
                {slide.menuCaptionLine1}
                <br />
                {slide.menuCaptionLine2}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. QUIET ENGLISH FOOTER (ZERO PAYMENT) */}
      <footer className="bg-[#180c0a] text-[#f7f2e9] border-t border-[#e0b860]/20 py-14 px-6 md:px-14">
        <div className="max-w-[1260px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-serif-display text-2xl tracking-[0.38em] text-[#f7f2e9]">
              CHAVERSE
            </div>
            <p className="text-sm font-light text-[#f7f2e9]/70 mt-2 max-w-md leading-relaxed">
              Authentic Chinese dining offers, banquet feasts, and curated tea rituals. All offers
              and voucher codes are redeemed directly in-house — no online payment or checkout
              required.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-xs tracking-[0.2em]">
            <button
              type="button"
              onClick={() => onNavigate('top')}
              className="text-[#f7f2e9]/80 hover:text-[#e0b860] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              HOME
            </button>
            <button
              type="button"
              onClick={() => onNavigate('teas')}
              className="text-[#f7f2e9]/80 hover:text-[#e0b860] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              OUR TEAS
            </button>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="text-[#f7f2e9]/80 hover:text-[#e0b860] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              CHINESE OFFERS
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-[#f7f2e9]/80 hover:text-[#e0b860] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              OUR MENU
            </button>
          </div>
        </div>

        <div className="max-w-[1260px] mx-auto mt-10 pt-6 border-t border-[#f7f2e9]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f7f2e9]/55">
          <span>© 2026 Chaverse Culinary &amp; Tea House. All rights reserved.</span>
          <span>Open Daily 12:00 PM – 11:30 PM · Dine-In &amp; Takeaway Offers Only</span>
        </div>
      </footer>
    </>
  );
}
