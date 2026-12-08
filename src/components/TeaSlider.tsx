import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ASSETS, TEA_SLIDES } from '../data/chaverseData';
import {
  buildInkSmearDataUrl,
  extractIngredientsFromSheet,
  getCropStyle,
} from '../utils/canvasAssets';
import { PetalsCanvas } from './PetalsCanvas';

interface TeaSliderProps {
  overlayOpen: boolean;
  onNavigate: (target: 'top' | 'teas' | 'offers' | 'menu') => void;
  onOpenOfferById: (offerId: string) => void;
}

const SWEEP_MS = 900;
const STEP_GAP_MS = 1250;
const HOLD_MS = 4200;

export function TeaSlider({ overlayOpen, onNavigate, onOpenOfferById }: TeaSliderProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tlRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [preHidden, setPreHidden] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [smearUrl, setSmearUrl] = useState<string>('');
  const [ingredientUrls, setIngredientUrls] = useState<string[] | null>(null);

  const currentRef = useRef(0);
  const busyRef = useRef(false);
  const queuedRef = useRef<number | null>(null);
  const lastStepAtRef = useRef(0);
  const pendingStepDirRef = useRef<number | null>(null);
  const pendingStepTimerRef = useRef<number | null>(null);
  const autoplayTimerRef = useRef<number | null>(null);
  const enteredOnceRef = useRef(false);
  const draggingRef = useRef(false);
  const overlayOpenRef = useRef(overlayOpen);
  const snappingRef = useRef(false);

  useEffect(() => {
    overlayOpenRef.current = overlayOpen;
  }, [overlayOpen]);

  useEffect(() => {
    let active = true;
    buildInkSmearDataUrl(ASSETS.inkBrushSource).then((url) => {
      if (active) setSmearUrl(url);
    });
    extractIngredientsFromSheet(ASSETS.ingredientSheet).then((list) => {
      if (active && list) setIngredientUrls(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const positionThumbLine = useCallback((idx: number) => {
    const thumb = thumbRefs.current[idx];
    const tl = tlRef.current;
    if (!thumb || !tl) return;
    const x = thumb.offsetLeft + thumb.offsetWidth / 2 - tl.offsetWidth / 2;
    tl.style.transform = `translateX(${x}px)`;
  }, []);

  useEffect(() => {
    positionThumbLine(activeIndex);
    const onResize = () => positionThumbLine(currentRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, positionThumbLine]);

  // Exact letter-by-letter typing + popping ingredients + rippling gold rings
  const runEnterAnimation = useCallback((layerIdx: number, t0: number) => {
    setPreHidden(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const layer = layerRefs.current[layerIdx];
    if (!layer) return;

    const E = 'cubic-bezier(0.22, 0.7, 0.25, 1)';
    const fadeSlide = (el: Element | null, delay: number, duration: number, yPx: number) => {
      if (!el) return;
      el.animate(
        [
          { opacity: 0, translate: `0 ${yPx}px` },
          { opacity: 1, translate: '0 0' },
        ],
        { duration, delay, easing: E, fill: 'both' }
      );
    };

    const eyebrow = layer.querySelector('.eyebrow');
    const jp = layer.querySelector('.jp');
    const letters = Array.from(layer.querySelectorAll('.title b.w span'));
    const tag = layer.querySelector('.tag');
    const side = layer.querySelector('.side');
    const ings = Array.from(layer.querySelectorAll('.ing'));
    const rings = Array.from(layer.querySelectorAll('.rings i'));

    fadeSlide(eyebrow, t0, 560, 10);
    fadeSlide(jp, t0 + 70, 560, 10);

    letters.forEach((charEl, k) => {
      charEl.animate(
        [
          { opacity: 0, transform: 'translateY(0.28em)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 520,
          delay: t0 + 120 + k * 38,
          easing: E,
          fill: 'both',
        }
      );
    });

    const n = letters.length;
    fadeSlide(tag, t0 + 160 + n * 38, 620, 8);
    fadeSlide(side, t0 + 260 + n * 24, 700, 14);

    ings.forEach((ingEl, k) => {
      ingEl.animate(
        [
          { transform: 'scale(0.45)', opacity: 0 },
          { transform: 'scale(1.07)', opacity: 1, offset: 0.62 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        {
          duration: 620,
          delay: t0 + 240 + k * 150,
          easing: 'cubic-bezier(0.3, 0.7, 0.35, 1)',
          fill: 'both',
        }
      );
    });

    rings.forEach((ringEl, k) => {
      ringEl.animate(
        [
          { transform: 'scale(0.42)', opacity: 0 },
          { transform: 'scale(0.62)', opacity: 0.95, offset: 0.14 },
          { transform: 'scale(1.32)', opacity: 0 },
        ],
        {
          duration: 1400,
          delay: t0 + 120 + k * 260,
          easing: 'cubic-bezier(0.2, 0.6, 0.3, 1)',
          fill: 'both',
        }
      );
    });
  }, []);

  const clearAutoplay = useCallback(() => {
    if (autoplayTimerRef.current !== null) {
      window.clearTimeout(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
  }, []);

  const isSliderInView = useCallback(() => {
    const sec = sectionRef.current;
    if (!sec) return false;
    const rect = sec.getBoundingClientRect();
    const vh = window.innerHeight;
    return rect.top < vh * 0.35 && rect.bottom > vh * 0.65;
  }, []);

  const jumpRef = useRef<(targetIdx: number) => void>(() => {});
  const stepRef = useRef<(dir: number) => void>(() => {});

  const armAutoplay = useCallback(
    (delay = HOLD_MS) => {
      clearAutoplay();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      autoplayTimerRef.current = window.setTimeout(() => {
        if (
          document.hidden ||
          busyRef.current ||
          pendingStepDirRef.current !== null ||
          draggingRef.current ||
          overlayOpenRef.current ||
          !isSliderInView()
        ) {
          armAutoplay(900);
          return;
        }
        stepRef.current(1);
      }, delay);
    },
    [clearAutoplay, isSliderInView]
  );

  const jump = useCallback(
    async (targetIdx: number) => {
      const n = TEA_SLIDES.length;
      const nextIdx = ((targetIdx % n) + n) % n;

      if (nextIdx === currentRef.current && !busyRef.current) return;
      if (busyRef.current) {
        queuedRef.current = nextIdx;
        return;
      }

      clearAutoplay();
      busyRef.current = true;

      const fromIdx = currentRef.current;
      const fromEl = layerRefs.current[fromIdx];
      const toEl = layerRefs.current[nextIdx];

      if (!fromEl || !toEl) {
        busyRef.current = false;
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      toEl.getAnimations({ subtree: true }).forEach((a) => a.cancel());

      const imgs = Array.from(toEl.querySelectorAll('img'));
      const decodePromise = Promise.all(
        imgs.map((img) =>
          typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve()
        )
      );
      await Promise.race([
        decodePromise,
        new Promise<void>((res) => window.setTimeout(res, 700)),
      ]);

      currentRef.current = nextIdx;
      setActiveIndex(nextIdx);
      positionThumbLine(nextIdx);

      if (reduced) {
        fromEl.style.zIndex = '1';
        toEl.style.zIndex = '2';
        busyRef.current = false;
        return;
      }

      toEl.classList.add('sweep');
      toEl.style.zIndex = '3';
      fromEl.style.zIndex = '2';

      const mover = toEl.querySelector<HTMLElement>('.mover');
      const inner = toEl.querySelector<HTMLElement>('.inner');
      const smear = toEl.querySelector<HTMLElement>('.smear');

      const span = mover ? mover.getBoundingClientRect().width : window.innerWidth * 1.36;
      const sweepEase = 'cubic-bezier(0.62, 0.04, 0.3, 1)';

      if (mover) {
        mover.animate(
          [{ transform: `translateX(${-span}px)` }, { transform: 'translateX(0px)' }],
          { duration: SWEEP_MS, easing: sweepEase, fill: 'both' }
        );
      }

      if (inner) {
        inner.animate(
          [{ transform: `translateX(${span}px)` }, { transform: 'translateX(0px)' }],
          { duration: SWEEP_MS, easing: sweepEase, fill: 'both' }
        );
      }

      if (smear) {
        smear.animate(
          [{ opacity: 0.92 }, { opacity: 0.92, offset: 0.8 }, { opacity: 0 }],
          { duration: SWEEP_MS + 300, easing: 'ease-in', fill: 'both' }
        );
      }

      runEnterAnimation(nextIdx, SWEEP_MS * 0.45);

      window.setTimeout(() => {
        fromEl.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        fromEl.style.zIndex = '1';
        toEl.classList.remove('sweep');
        toEl.style.zIndex = '2';
        busyRef.current = false;

        if (queuedRef.current !== null && queuedRef.current !== currentRef.current) {
          const nextQueued = queuedRef.current;
          queuedRef.current = null;
          jumpRef.current(nextQueued);
        } else {
          queuedRef.current = null;
          armAutoplay(HOLD_MS);
        }
      }, SWEEP_MS + 330);
    },
    [armAutoplay, clearAutoplay, positionThumbLine, runEnterAnimation]
  );

  jumpRef.current = jump;

  const step = useCallback((dir: number) => {
    const now = performance.now();
    const elapsed = now - lastStepAtRef.current;

    if (elapsed >= STEP_GAP_MS) {
      lastStepAtRef.current = now;
      pendingStepDirRef.current = null;
      if (pendingStepTimerRef.current !== null) {
        window.clearTimeout(pendingStepTimerRef.current);
        pendingStepTimerRef.current = null;
      }
      jumpRef.current(currentRef.current + dir);
    } else {
      pendingStepDirRef.current = dir;
      if (pendingStepTimerRef.current === null) {
        pendingStepTimerRef.current = window.setTimeout(() => {
          pendingStepTimerRef.current = null;
          const queuedDir = pendingStepDirRef.current;
          pendingStepDirRef.current = null;
          if (queuedDir !== null) {
            lastStepAtRef.current = performance.now();
            jumpRef.current(currentRef.current + queuedDir);
          }
        }, STEP_GAP_MS - elapsed);
      }
    }
  }, []);

  stepRef.current = step;

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !enteredOnceRef.current) {
          enteredOnceRef.current = true;
          runEnterAnimation(0, 0);
          armAutoplay(HOLD_MS + 600);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(sec);

    const onVisibility = () => {
      if (!document.hidden && enteredOnceRef.current) {
        armAutoplay(HOLD_MS);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      clearAutoplay();
      if (pendingStepTimerRef.current !== null) {
        window.clearTimeout(pendingStepTimerRef.current);
      }
    };
  }, [armAutoplay, clearAutoplay, runEnterAnimation]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (overlayOpenRef.current || document.body.classList.contains('locked')) return;
      if (!isSliderInView()) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepRef.current(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepRef.current(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSliderInView]);

  useEffect(() => {
    let deltas: number[] = [];
    let lastWheelAt = 0;
    let armed = true;
    let lastWheelStepAt = 0;

    const animScroll = (to: number, dur = 1000) => {
      snappingRef.current = true;
      const startY = window.scrollY;
      const diff = to - startY;
      const startT = performance.now();

      const easeInOutCubic = (p: number) =>
        p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      const frame = (now: number) => {
        const p = Math.min(1, (now - startT) / dur);
        window.scrollTo(0, startY + diff * easeInOutCubic(p));
        if (p < 1) {
          requestAnimationFrame(frame);
        } else {
          window.setTimeout(() => {
            snappingRef.current = false;
            deltas = [];
            armed = false;
          }, 160);
        }
      };
      requestAnimationFrame(frame);
    };

    const onWheel = (e: WheelEvent) => {
      if (overlayOpenRef.current) return;

      if (document.body.classList.contains('locked') || snappingRef.current) {
        e.preventDefault();
        return;
      }

      const sec = sectionRef.current;
      if (!sec) return;

      let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) d *= 33;
      else if (e.deltaMode === 2) d *= window.innerHeight;
      if (Math.abs(d) < 1) return;

      const now = performance.now();
      const a = Math.abs(d);
      if (now - lastWheelAt > 180) {
        deltas = [];
        armed = true;
      }
      lastWheelAt = now;

      const prev = deltas.slice(-4);
      const avg = prev.length ? prev.reduce((s, v) => s + v, 0) / prev.length : 0;
      const lastDelta = deltas[deltas.length - 1];
      if (lastDelta !== undefined && a < lastDelta * 0.97) {
        armed = true;
      }

      const impulse = armed && (deltas.length === 0 || a > avg * 1.35 + 2);
      if (impulse) armed = false;

      const sustained =
        prev.length >= 2 && a >= avg * 0.98 && a >= 8 && now - lastWheelStepAt >= 1100;

      deltas.push(a);
      if (deltas.length > 8) deltas.shift();

      const rect = sec.getBoundingClientRect();
      const top = rect.top;
      const dir = d > 0 ? 1 : -1;

      if (top > 2) {
        if (dir > 0) {
          e.preventDefault();
          animScroll(sec.offsetTop, 1000);
        }
        return;
      }

      if (top < -2) {
        if (dir < 0 && Math.abs(top) <= window.innerHeight * 0.95) {
          e.preventDefault();
          animScroll(sec.offsetTop, 1000);
        }
        return;
      }

      e.preventDefault();
      if (!impulse && !sustained) return;

      if (dir > 0 && currentRef.current === TEA_SLIDES.length - 1) {
        if (impulse) {
          const offersEl = document.getElementById('offers');
          if (offersEl) {
            animScroll(offersEl.offsetTop, 1100);
          }
        }
        return;
      }

      if (dir < 0 && currentRef.current === 0) {
        if (impulse) {
          animScroll(0, 1100);
        }
        return;
      }

      lastWheelStepAt = now;
      stepRef.current(dir);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  const pointerStateRef = useRef<{
    active: boolean;
    fired: boolean;
    startX: number;
    startY: number;
  }>({ active: false, fired: false, startX: 0, startY: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input')) return;
    pointerStateRef.current = {
      active: true,
      fired: false,
      startX: e.clientX,
      startY: e.clientY,
    };
    if (e.pointerType === 'mouse') {
      draggingRef.current = true;
      setDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const st = pointerStateRef.current;
    if (!st.active || st.fired) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
      st.fired = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const endPointer = () => {
    pointerStateRef.current.active = false;
    pointerStateRef.current.fired = false;
    draggingRef.current = false;
    setDragging(false);
  };

  const currentTea = TEA_SLIDES[activeIndex];
  const isDark = currentTea.theme === 'dark';

  const bowlStyles = useMemo(
    () => TEA_SLIDES.map((slide) => getCropStyle(slide.bowlUrl, slide.bowlBox)),
    []
  );

  return (
    <section
      id="teas"
      ref={sectionRef}
      className={`${isDark ? 'dark' : ''} ${preHidden ? 'pre' : ''} ${dragging ? 'drag' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      aria-label="Six Signature Tea Rituals"
    >
      <div id="layers">
        {TEA_SLIDES.map((slide, idx) => {
          const words = slide.title.split(' ');
          return (
            <div
              key={slide.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className={`layer ${slide.theme === 'dark' ? 'dark' : ''} ${idx === 0 ? 'current' : ''}`}
              style={{ zIndex: idx === 0 ? 2 : 1 }}
            >
              <div className="mover">
                <div className="clip">
                  <div className="inner">
                    <img
                      src={slide.plateUrl}
                      alt={slide.title}
                      className="plate"
                      referrerPolicy="no-referrer"
                    />

                    {/* Slide Header */}
                    <div className="head">
                      <div className="eyebrow">
                        <span>No. {slide.num}</span>
                        <i aria-hidden="true" />
                        <span>{slide.region}</span>
                      </div>
                      <div className="jp">{slide.jp}</div>
                      <h2 className="title">
                        {words.map((word, wIdx) => (
                          <b key={`${slide.id}-w-${wIdx}`} className="w">
                            {word.split('').map((ch, cIdx) => (
                              <span key={`${slide.id}-c-${wIdx}-${cIdx}`}>{ch}</span>
                            ))}
                          </b>
                        ))}
                      </h2>
                      <div className="tag">{slide.tagline}</div>
                    </div>

                    {/* 3 Popping Ingredients */}
                    <div className="ings">
                      {slide.ingredients.map((ing) => {
                        const extracted = ingredientUrls?.[ing.sheetIndex];
                        return (
                          <div key={ing.key} className="ing">
                            <div className="im">
                              {extracted ? (
                                <img src={extracted} alt={ing.label} draggable={false} />
                              ) : (
                                <div
                                  className="w-12 h-12 rounded-full border border-current/25 flex items-center justify-center text-xs font-jp opacity-80"
                                  aria-hidden="true"
                                >
                                  {slide.kanji[0]}
                                </div>
                              )}
                            </div>
                            <span>{ing.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Vertical Kanji */}
                    <div className="kanji" aria-hidden="true">
                      {slide.kanji}
                    </div>

                    {/* Center Bowl & Gold Rings */}
                    <div className="bowl">
                      <div
                        className="bw"
                        role="img"
                        aria-label={slide.title}
                        style={bowlStyles[idx]}
                      />
                      <div className="rings" aria-hidden="true">
                        <i />
                        <i />
                      </div>
                    </div>

                    {/* Side Description & Paired Chinese Food Offer CTA */}
                    <div className="side">
                      <p>{slide.description}</p>
                      <div className="pairing-note">{slide.pairingCallout}</div>
                      <button
                        type="button"
                        onClick={() => onOpenOfferById(slide.pairingOfferId)}
                        className="btn"
                      >
                        <span>VIEW PAIRED OFFER</span>
                        <svg width="7" height="8" viewBox="0 0 7 8" fill="currentColor" aria-hidden="true">
                          <path d="M0 0L7 4L0 8V0Z" />
                        </svg>
                      </button>
                    </div>

                    <div className="dim" aria-hidden="true" />
                  </div>
                </div>

                {smearUrl && (
                  <img
                    src={smearUrl}
                    alt=""
                    className="smear"
                    aria-hidden="true"
                    draggable={false}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Gold Pinstripe Borders */}
      <div className="stripes l" aria-hidden="true" />
      <div className="stripes r" aria-hidden="true" />

      {/* Slider Top Navigation (Clean 3-Zone Contract, Zero Cart) */}
      <nav className="slider-nav" aria-label="Main navigation">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="font-serif-display text-lg md:text-xl tracking-[0.42em] whitespace-nowrap shrink-0 text-current no-underline"
        >
          CHAVERSE
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs tracking-[0.22em]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="whitespace-nowrap shrink-0 text-current opacity-85 hover:opacity-100 transition-opacity no-underline"
          >
            HOME
          </a>
          <a
            href="#teas"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('teas');
            }}
            className="whitespace-nowrap shrink-0 text-current opacity-100 no-underline"
          >
            OUR TEAS
          </a>
          <a
            href="#offers"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('offers');
            }}
            className="whitespace-nowrap shrink-0 text-current opacity-85 hover:opacity-100 transition-opacity no-underline"
          >
            CHINESE OFFERS
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('menu');
            }}
            className="whitespace-nowrap shrink-0 text-current opacity-85 hover:opacity-100 transition-opacity no-underline"
          >
            OUR MENU
          </a>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('offers')}
          className="border border-current/60 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] text-current hover:bg-current/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          ALL OFFERS
        </button>
      </nav>

      {/* Wooden Counter Bottom Control Bar */}
      <div className="bar">
        <div className="count tabular-nums" aria-live="polite">
          <b id="cur">{currentTea.num}</b>
          <span className="dash" aria-hidden="true" />
          <small>06</small>
        </div>

        <div className="rail">
          <button
            id="prev"
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous tea"
            className="arrow-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="thumbwrap">
            <div id="thumbs" role="tablist" aria-label="Select tea">
              {TEA_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={slide.title}
                  onClick={() => jump(idx)}
                  className={`thumb ${idx === activeIndex ? 'on' : ''}`}
                >
                  <div className="thumb-bw" style={bowlStyles[idx]} />
                </button>
              ))}
            </div>
            <div id="tl" ref={tlRef} aria-hidden="true" />
          </div>

          <button
            id="next"
            type="button"
            onClick={() => step(1)}
            aria-label="Next tea"
            className="arrow-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="hint" aria-hidden="true">
          <svg width="40" height="8" viewBox="0 0 40 8" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="40" y1="4" x2="2" y2="4" />
            <polyline points="7,1 2,4 7,7" />
          </svg>
          <span>DRAG TO EXPLORE</span>
        </div>
      </div>

      {/* Foreground Floating Sakura Petals */}
      <PetalsCanvas desktopCount={8} mobileCount={5} />
    </section>
  );
}
