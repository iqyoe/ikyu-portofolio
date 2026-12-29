'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import SojiHeroScene from './SojiHeroScene';

export default function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);
  const [showKart, setShowKart] = useState(false);
  const [kartUnavailable, setKartUnavailable] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = heroRef.current;
      const title = titleRef.current;
      const subtitle = subtitleRef.current;
      if (!hero || !title || !subtitle) return;
      if (reducedMotion.matches) {
        title.style.transform = 'translate3d(0, -50%, 0)';
        subtitle.style.transform = 'translate3d(0, 0, 0)';
        return;
      }
      const bounds = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -bounds.top / Math.max(bounds.height, 1)));
      const titleDistance = progress * 6;
      const subtitleDistance = progress * 8;
      title.style.transform = `translate3d(${titleDistance}%, -50%, 0)`;
      subtitle.style.transform = `translate3d(${subtitleDistance}%, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reducedMotion.addEventListener('change', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reducedMotion.removeEventListener('change', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const logo = logoRef.current;
    if (!hero || !logo) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      logo.style.setProperty('--logo-tilt-x', `${y * -4}deg`);
      logo.style.setProperty('--logo-tilt-y', `${x * 6}deg`);
    };
    const onPointerLeave = () => {
      logo.style.setProperty('--logo-tilt-x', '0deg');
      logo.style.setProperty('--logo-tilt-y', '0deg');
    };
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section ref={heroRef} className="brand-hero relative left-1/2 flex min-h-[calc(100svh-4.5rem)] w-screen -translate-x-1/2 flex-col items-center justify-end overflow-visible pb-5 pt-2 sm:min-h-[calc(100svh-4.75rem)] sm:pb-8 sm:pt-4" aria-labelledby="brand-hero-title">
      <h1 ref={titleRef} id="brand-hero-title" className="sr-only">SOJI TEAM</h1>
      <div className="brand-hero-contrast" aria-hidden="true" />
      <SojiHeroScene showKart={showKart} onKartLoadError={() => { setKartUnavailable(true); setShowKart(false); }} />
      <div className="brand-hero-visual pointer-events-none absolute inset-0 z-10 flex translate-y-1 items-center justify-center sm:translate-y-2">
        <span className="brand-hero-speedline brand-hero-speedline-one" aria-hidden="true" />
        <span className="brand-hero-speedline brand-hero-speedline-two" aria-hidden="true" />
        <button ref={logoRef} type="button" className="brand-hero-race pointer-events-auto relative appearance-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)] disabled:cursor-not-allowed disabled:opacity-75" aria-label={kartUnavailable ? 'Kart unavailable' : showKart ? 'Hide kart' : 'Show kart'} aria-pressed={showKart} disabled={kartUnavailable} onClick={() => setShowKart((current) => !current)}>
          <Image src="/image/sojitoy-team-hero.png" alt="SOJI TEAM logo. Activate to toggle the kart easter egg." width={396} height={297} priority className="brand-hero-mark relative h-auto w-[min(75vw,36rem)] object-contain" />
        </button>
      </div>
      <div ref={subtitleRef} className="brand-hero-road pointer-events-none absolute bottom-[5.5rem] left-[-15vw] z-[5] sm:bottom-28">
        <p className="brand-hero-description mx-auto max-w-xl text-center text-lg font-bold leading-7 text-white sm:text-xl">A disciplined team combining technology and racing to create impactful products and champion performance.</p>
      </div>
      <div className="brand-hero-copy relative z-20 mb-0 flex max-w-2xl flex-col items-center text-center sm:mb-1">
        <Link href="#portfolios" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--accent-blue)] px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[var(--accent-blue)]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] active:scale-[0.98]"><span className="brand-hero-cta-content">Browse portfolios <span className="brand-hero-cta-arrow ml-2" aria-hidden="true">↓</span></span></Link>
      </div>
    </section>
  );
}
