import { useEffect, useRef, useState } from 'react';
import { DATA, pad2 } from '../content';
import { gsap, reduced, ScrollTrigger } from '../motion/env';
import { Logo } from './Icons';

const waitImg = (src: string) => {
  const existing = document.querySelector<HTMLImageElement>(`img[src="${src}"]`);
  if (existing && existing.complete) return Promise.resolve();
  return new Promise<void>((resolve) => {
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => resolve(), { once: true });
    } else {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = src;
    }
  });
};

export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    html.classList.add('is-preloading');

    const finish = () => {
      html.classList.remove('is-preloading');
      setDone(true);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        dispatchEvent(new Event('route:measure'));
      });
    };

    if (reduced()) {
      if (fillRef.current) fillRef.current.style.transform = 'scaleX(1)';
      if (countRef.current) countRef.current.textContent = '100';
      const t = window.setTimeout(() => {
        html.classList.remove('is-preloading');
        window.dispatchEvent(new Event('preloader:done'));
        gsap.to(root, { opacity: 0, duration: 0.25, ease: 'power1.out', onComplete: finish });
      }, 300);
      return () => {
        window.clearTimeout(t);
        gsap.killTweensOf(root);
        html.classList.remove('is-preloading');
      };
    }

    let cancelled = false;
    const progress = { v: 0 };
    const counterDone = new Promise<void>((resolve) => {
      gsap.to(progress, {
        v: 100,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: () => {
          const n = Math.round(progress.v);
          if (countRef.current) countRef.current.textContent = pad2(n);
          if (fillRef.current) fillRef.current.style.transform = `scaleX(${(progress.v / 100).toFixed(4)})`;
        },
        onComplete: resolve,
      });
    });

    const minTime = new Promise<void>((resolve) => window.setTimeout(resolve, 1400));
    const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
    const imagesReady = Promise.all([waitImg(DATA.hero.pizza), waitImg(DATA.hero.rider)]);

    Promise.all([counterDone, minTime, fontsReady, imagesReady]).then(() => {
      if (cancelled) return;
      html.classList.remove('is-preloading');
      window.dispatchEvent(new Event('preloader:done'));
      gsap.to(root, {
        yPercent: -100,
        duration: 0.8,
        ease: 'expo.inOut',
        onComplete: () => {
          if (!cancelled) finish();
        },
      });
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(progress);
      gsap.killTweensOf(root);
      html.classList.remove('is-preloading');
    };
  }, []);

  if (done) return null;

  return (
    <div className="pre" ref={rootRef} aria-hidden="true">
      <div className="pre-center">
        <div className="pre-logo"><Logo /></div>
        <p className="pre-brand">{DATA.footer.brand}</p>
        <div className="pre-bar"><div className="pre-fill" ref={fillRef} /></div>
        <span className="pre-count num" ref={countRef}>00</span>
      </div>
      <p className="pre-tag t-micro">Fired in 25 minutes</p>
    </div>
  );
}
