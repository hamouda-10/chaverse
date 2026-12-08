import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS, TEA_SLIDES } from '../data/chaverseData';
import { PetalsCanvas } from './PetalsCanvas';

interface IntroAndHeroProps {
  onNavigate: (target: 'top' | 'teas' | 'offers' | 'menu') => void;
  onIntroFinished: () => void;
}

const WORDMARK_LETTERS = 'CHAVERSE'.split('');

export function IntroAndHero({ onNavigate, onIntroFinished }: IntroAndHeroProps) {
  const introRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroBgRef = useRef<HTMLImageElement | null>(null);
  const wordRef = useRef<HTMLHeadingElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const endedRef = useRef(false);

  const [introPlaying, setIntroPlaying] = useState(false);
  const [introGone, setIntroGone] = useState(false);

  const triggerEndIntro = () => {
    if (endedRef.current) return;
    endedRef.current = true;

    const introEl = introRef.current;
    const bgEl = heroBgRef.current;
    const wordEl = wordRef.current;
    const taglineEl = taglineRef.current;
    const navEl = navRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (introEl) {
      if (reducedMotion) {
        setIntroGone(true);
      } else {
        const fade = introEl.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 450,
          easing: 'ease-out',
          fill: 'forwards',
        });
        fade.onfinish = () => setIntroGone(true);
      }
    }

    if (bgEl) {
      bgEl.animate([{ transform: 'scale(1.55)' }, { transform: 'scale(1)' }], {
        duration: reducedMotion ? 1 : 1100,
        easing: 'cubic-bezier(0.22, 0.8, 0.3, 1)',
        fill: 'forwards',
      });
    }

    if (wordEl) {
      const letters = wordEl.querySelectorAll<HTMLElement>('span');
      letters.forEach((letter, idx) => {
        letter.animate(
          [
            { opacity: 0, transform: 'translateY(0.18em)', filter: 'blur(8px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
          ],
          {
            duration: reducedMotion ? 1 : 700,
            delay: reducedMotion ? 0 : 700 + idx * 70,
            easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
            fill: 'forwards',
          }
        );
      });
    }

    if (taglineEl) {
      taglineEl.animate(
        [
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 0.92, transform: 'translateY(0)' },
        ],
        {
          duration: reducedMotion ? 1 : 800,
          delay: reducedMotion ? 0 : 1500,
          easing: 'ease-out',
          fill: 'forwards',
        }
      );
    }

    if (navEl) {
      navEl.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reducedMotion ? 1 : 700,
        delay: reducedMotion ? 0 : 1200,
        easing: 'ease-out',
        fill: 'forwards',
      });
    }

    window.setTimeout(
      () => {
        document.body.classList.remove('locked');
        onIntroFinished();
      },
      reducedMotion ? 0 : 1600
    );
  };

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const preloadUrls = [
      ASSETS.heroScene,
      ...TEA_SLIDES.map((s) => s.plateUrl),
      ...TEA_SLIDES.map((s) => s.bowlUrl),
    ];
    preloadUrls.forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      triggerEndIntro();
      return;
    }

    document.body.classList.add('locked');

    const video = videoRef.current;
    let started = false;
    const RATE = 2.5;

    const startPlayback = () => {
      if (started || endedRef.current || !video) return;
      started = true;
      video.playbackRate = RATE;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          window.setTimeout(triggerEndIntro, 600);
        });
      }
    };

    const onCanPlayThrough = () => startPlayback();
    const onPlaying = () => setIntroPlaying(true);
    const onTimeUpdate = () => {
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      if (video.currentTime >= video.duration - 0.35 * RATE) {
        triggerEndIntro();
      }
    };
    const onEnded = () => triggerEndIntro();
    const onError = () => window.setTimeout(triggerEndIntro, 400);

    if (video) {
      video.addEventListener('canplaythrough', onCanPlayThrough);
      video.addEventListener('playing', onPlaying);
      video.addEventListener('timeupdate', onTimeUpdate);
      video.addEventListener('ended', onEnded);
      video.addEventListener('error', onError);
      if (video.readyState >= 3) {
        startPlayback();
      }
    }

    const fallbackPlayTimer = window.setTimeout(startPlayback, 3500);
    const hardFailsafeTimer = window.setTimeout(triggerEndIntro, 12000);

    return () => {
      window.clearTimeout(fallbackPlayTimer);
      window.clearTimeout(hardFailsafeTimer);
      document.body.classList.remove('locked');
      if (video) {
        video.removeEventListener('canplaythrough', onCanPlayThrough);
        video.removeEventListener('playing', onPlaying);
        video.removeEventListener('timeupdate', onTimeUpdate);
        video.removeEventListener('ended', onEnded);
        video.removeEventListener('error', onError);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* 1. Intro Walk-In Overlay */}
      <div
        id="intro"
        ref={introRef}
        className={`${introPlaying ? 'playing' : ''} ${introGone ? 'gone' : ''}`}
      >
        <img
          src={ASSETS.walkPoster}
          alt="Lantern-lit entrance walk into Chaverse"
          className="intro-poster"
          referrerPolicy="no-referrer"
        />
        <video
          ref={videoRef}
          className="intro-video"
          src={ASSETS.walkVideo}
          muted
          playsInline
          preload="auto"
        />
        {!introGone && (
          <button
            type="button"
            onClick={triggerEndIntro}
            className="fixed bottom-6 right-6 z-[65] border border-[#f7f2e9]/45 bg-[#120a08]/55 px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#f7f2e9] backdrop-blur-sm transition-colors hover:bg-[#f7f2e9] hover:text-[#2a1210] cursor-pointer"
          >
            SKIP INTRO
          </button>
        )}
      </div>

      {/* 2. Hero Section (#top) */}
      <section id="top" aria-label="Chaverse — Chinese Culinary Offers and Tea House">
        <img
          ref={heroBgRef}
          src={ASSETS.heroScene}
          alt="Lacquer-red stage with gold sun disc, ink mountains, lanterns, and counter bowl"
          className="bg"
          referrerPolicy="no-referrer"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <PetalsCanvas desktopCount={22} mobileCount={12} />

        {/* Clean 3-Zone Top Navigation Bar (Zero Cart / Zero Payment) */}
        <header
          ref={navRef}
          style={{ opacity: 0 }}
          className="absolute top-0 inset-x-0 z-10 flex items-center justify-between gap-8 px-6 md:px-14 py-5 text-[#f7f2e9]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="font-serif-display text-lg md:text-xl tracking-[0.38em] whitespace-nowrap shrink-0 text-[#f7f2e9] hover:text-[#e0b860] transition-colors"
          >
            CHAVERSE
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.22em] font-normal">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              className="whitespace-nowrap shrink-0 text-[#f7f2e9]/90 hover:text-[#e0b860] transition-colors"
            >
              HOME
            </a>
            <a
              href="#teas"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('teas');
              }}
              className="whitespace-nowrap shrink-0 text-[#f7f2e9]/90 hover:text-[#e0b860] transition-colors"
            >
              OUR TEAS
            </a>
            <a
              href="#offers"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('offers');
              }}
              className="whitespace-nowrap shrink-0 text-[#f7f2e9]/90 hover:text-[#e0b860] transition-colors"
            >
              CHINESE OFFERS
            </a>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('menu');
              }}
              className="whitespace-nowrap shrink-0 text-[#f7f2e9]/90 hover:text-[#e0b860] transition-colors"
            >
              OUR MENU
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('offers')}
            className="border border-[#e0b860] bg-[#e0b860] px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#2a1210] transition-colors hover:bg-[#ecd08a] whitespace-nowrap shrink-0 cursor-pointer"
          >
            VIEW OFFERS
          </button>
        </header>

        {/* Center Wordmark & Tagline */}
        <div className="mark">
          <h1 id="word" ref={wordRef}>
            {WORDMARK_LETTERS.map((ch, idx) => (
              <span key={`wm-${idx}`}>{ch}</span>
            ))}
          </h1>
          <p id="tagline" ref={taglineRef}>
            CHINESE CULINARY OFFERS &amp; A TASTE OF STILLNESS IN EVERY CUP
          </p>
        </div>

        {/* Quiet Bottom Navigation Cue */}
        <div className="absolute bottom-7 inset-x-0 z-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="border border-[#e0b860] bg-[#e0b860] px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#2a1210] transition-colors hover:bg-[#ecd08a] cursor-pointer whitespace-nowrap"
            >
              EXPLORE CHINESE FOOD OFFERS
            </button>
            <button
              type="button"
              onClick={() => onNavigate('teas')}
              className="border border-[#f7f2e9]/65 bg-[#140b09]/35 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f7f2e9] backdrop-blur-sm transition-colors hover:bg-[#f7f2e9] hover:text-[#2a1210] cursor-pointer whitespace-nowrap"
            >
              TEA RITUALS
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('teas')}
            aria-label="Scroll to tea showcase"
            className="text-[#f7f2e9]/75 hover:text-[#e0b860] transition-colors cursor-pointer"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </section>
    </>
  );
}
