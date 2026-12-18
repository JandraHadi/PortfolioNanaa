import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'power3.out';

  // Hero: staggered entrance
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
  gsap.fromTo(
    heroItems,
    { autoAlpha: 0, y: 32 },
    { autoAlpha: 1, y: 0, duration: 1.1, ease, stagger: 0.15, delay: 0.1, clearProps: 'transform' },
  );

  // Scroll reveals for everything else, batched so siblings stagger
  const reveals = gsap.utils
    .toArray<HTMLElement>('[data-reveal]')
    .filter((el) => !el.hasAttribute('data-hero-item'));
  ScrollTrigger.batch(reveals, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { autoAlpha: 0, y: 36 },
        { autoAlpha: 1, y: 0, duration: 1, ease, stagger: 0.12, clearProps: 'transform' },
      ),
  });

  // Gentle floating decorations
  gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
    const slow = el.dataset.float === 'slow';
    gsap.to(el, {
      y: i % 2 ? -12 : 12,
      rotation: i % 2 ? 4 : -4,
      duration: slow ? 6 : 4.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  });

  // Drifting petals
  gsap.utils.toArray<HTMLElement>('[data-petal]').forEach((el) => {
    gsap.to(el, {
      y: gsap.utils.random(-24, 24),
      x: gsap.utils.random(-18, 18),
      rotation: `+=${gsap.utils.random(-40, 40)}`,
      duration: gsap.utils.random(5, 8),
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  });
}
