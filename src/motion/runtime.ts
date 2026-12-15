import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { splitWords } from './split';
import { MOTION_TOKENS } from './tokens';

gsap.registerPlugin(ScrollTrigger);

export function initMotionRuntime(): () => void {
  const mm = gsap.matchMedia();
  let lenis: Lenis | null = null;
  let tickerFn: ((time: number) => void) | null = null;

  const setProgressVar = (el: HTMLElement, p: number) => {
    el.style.setProperty('--p', p.toFixed(3));
  };

  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));

  mm.add(
    {
      full: '(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
      lite: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      none: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { full, lite, none } = context.conditions as {
        full: boolean;
        lite: boolean;
        none: boolean;
      };

      if (none) {
        scenes.forEach((s) => setProgressVar(s, 1));
        return;
      }

      if (full) {
        lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
        });
        lenis.on('scroll', ScrollTrigger.update);
        tickerFn = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      // Hero entrance (Chapter 1 — desktop + mobile)
      const hero = document.querySelector<HTMLElement>('[data-scene="hero"]');
      if (hero) {
        const h1 = hero.querySelector<HTMLElement>('[data-hero-h1]');
        const strip = hero.querySelector<HTMLElement>('[data-hero-strip]');
        const ctas = hero.querySelector<HTMLElement>('[data-hero-ctas]');

        const words = h1 ? splitWords(h1) : [];
        const tl = gsap.timeline({ delay: 0.08 });

        if (words.length > 0) {
          gsap.set(words, { yPercent: 110 });
          tl.to(words, {
            yPercent: 0,
            duration: full ? 0.9 : 0.7,
            stagger: 0.06,
            ease: MOTION_TOKENS.easeOutExpo,
          });
        }

        if (strip) {
          gsap.set(strip, { y: 60, opacity: 0, rotate: 4 });
          tl.to(
            strip,
            {
              y: 0,
              opacity: 1,
              rotate: -3,
              duration: full ? 1.0 : 0.8,
              ease: MOTION_TOKENS.easeOutExpo,
            },
            0.18,
          );

          if (lite) {
            // Subtle living sway on mobile
            gsap.to(strip, {
              y: -8,
              rotate: -1.5,
              duration: 3.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: 1.0,
            });
          }
        }

        if (ctas) {
          gsap.set(ctas, { y: 16, opacity: 0 });
          tl.to(
            ctas,
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: MOTION_TOKENS.easeOutExpo,
            },
            0.4,
          );
        }

        if (full && strip) {
          const xTo = gsap.quickTo(strip, 'x', { duration: 0.6, ease: 'power3.out' });
          const yTo = gsap.quickTo(strip, 'y', { duration: 0.6, ease: 'power3.out' });
          hero.addEventListener('pointermove', (e) => {
            const dx = (e.clientX / window.innerWidth - 0.5) * 18;
            const dy = (e.clientY / window.innerHeight - 0.5) * 18;
            xTo(dx);
            yTo(dy);
          });
        }
      }

      if (full) {
        // Magnetic CTAs
        document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });
          btn.addEventListener('pointermove', (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
            const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
            xTo(dx);
            yTo(dy);
          });
          btn.addEventListener('pointerleave', () => {
            xTo(0);
            yTo(0);
          });
        });

        // Pinned Step Inside
        const stepInside = document.querySelector<HTMLElement>('[data-scene="step-inside"]');
        if (stepInside) {
          const mock = stepInside.querySelector<HTMLElement>('[data-step-mockup]');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stepInside,
              start: 'top top',
              end: '+=130%',
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => setProgressVar(stepInside, self.progress),
            },
          });
          if (mock) {
            tl.fromTo(
              mock,
              { scale: 0.88, y: 40, opacity: 0.5 },
              { scale: 1, y: 0, opacity: 1, ease: 'power2.inOut' },
            );
          }
        }

        // Pinned Countdown
        const countdown = document.querySelector<HTMLElement>('[data-scene="countdown"]');
        if (countdown) {
          const nums = countdown.querySelectorAll<HTMLElement>('[data-countdown-num]');
          const flash = countdown.querySelector<HTMLElement>('[data-countdown-flash]');
          const frames = countdown.querySelectorAll<HTMLElement>('[data-countdown-frame]');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: countdown,
              start: 'top top',
              end: '+=160%',
              pin: true,
              scrub: 0.5,
              snap: {
                snapTo: [0, 0.33, 0.66, 1],
                duration: { min: 0.2, max: 0.45 },
                ease: 'power2.out',
              },
              invalidateOnRefresh: true,
              onUpdate: (self) => setProgressVar(countdown, self.progress),
            },
          });
          nums.forEach((n, idx) => {
            tl.fromTo(
              n,
              { opacity: 0.25, scale: 1.2 },
              { opacity: 1, scale: 1, duration: 0.25 },
              idx * 0.28,
            );
          });
          frames.forEach((f, idx) => {
            tl.fromTo(
              f,
              { opacity: 0.25, filter: 'blur(6px)' },
              { opacity: 1, filter: 'blur(0px)', duration: 0.2 },
              idx * 0.22 + 0.1,
            );
          });
          if (flash) {
            tl.to(flash, { opacity: 0.8, duration: 0.08 }).to(flash, {
              opacity: 0,
              duration: 0.2,
            });
          }
        }

        // Pinned Four Ways horizontal scroll
        const fourWays = document.querySelector<HTMLElement>('[data-scene="four-ways"]');
        if (fourWays) {
          const viewport = fourWays.querySelector<HTMLElement>('[data-horizontal-viewport]');
          const track = fourWays.querySelector<HTMLElement>('[data-horizontal-track]');
          if (viewport && track) {
            const getDistance = () =>
              Math.max(0, track.scrollWidth - viewport.clientWidth);

            gsap.to(track, {
              x: () => -getDistance(),
              ease: 'none',
              scrollTrigger: {
                trigger: fourWays,
                start: 'top top',
                end: () => `+=${Math.max(500, getDistance() + 200)}`,
                pin: true,
                scrub: 0.7,
                invalidateOnRefresh: true,
                onUpdate: (self) => setProgressVar(fourWays, self.progress),
              },
            });
          }
        }
      } else if (lite) {
        // Mobile scrubbed & tactile animations (no pinning)
        const stepMock = document.querySelector<HTMLElement>('[data-step-mockup]');
        if (stepMock) {
          gsap.fromTo(
            stepMock,
            { scale: 0.9, y: 36, opacity: 0.6 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stepMock,
                start: 'top 90%',
                end: 'top 35%',
                scrub: 0.5,
              },
            },
          );
        }

        const countdown = document.querySelector<HTMLElement>('[data-scene="countdown"]');
        if (countdown) {
          const nums = countdown.querySelectorAll<HTMLElement>('[data-countdown-num]');
          const flash = countdown.querySelector<HTMLElement>('[data-countdown-flash]');
          const frames = countdown.querySelectorAll<HTMLElement>('[data-countdown-frame]');
          gsap.fromTo(
            nums,
            { scale: 1.25, opacity: 0.2 },
            {
              scale: 1,
              opacity: 1,
              stagger: 0.15,
              duration: 0.6,
              ease: MOTION_TOKENS.easeOutExpo,
              scrollTrigger: { trigger: countdown, start: 'top 70%', once: true },
            },
          );
          gsap.fromTo(
            frames,
            { y: 20, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.55,
              ease: MOTION_TOKENS.easeOutExpo,
              scrollTrigger: { trigger: countdown, start: 'top 60%', once: true },
            },
          );
          if (flash) {
            gsap.timeline({
              scrollTrigger: { trigger: countdown, start: 'top 55%', once: true },
            })
              .to(flash, { opacity: 0.65, duration: 0.12 })
              .to(flash, { opacity: 0, duration: 0.3 });
          }
        }
      }

      // Universal reveal-on-view for both desktop & mobile
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: MOTION_TOKENS.easeOutExpo,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      // Finale strip drop
      const finaleStrip = document.querySelector<HTMLElement>('[data-finale-strip]');
      if (finaleStrip) {
        gsap.fromTo(
          finaleStrip,
          { y: -60, rotate: -6, opacity: 0 },
          {
            y: 0,
            rotate: 2,
            opacity: 1,
            duration: 0.9,
            ease: MOTION_TOKENS.easeOutBackSoft,
            scrollTrigger: {
              trigger: finaleStrip,
              start: 'top 85%',
              once: true,
            },
          },
        );
      }

      return () => {
        if (tickerFn) gsap.ticker.remove(tickerFn);
        lenis?.destroy();
        lenis = null;
      };
    },
  );

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  return () => {
    mm.revert();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}
