import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapAnimations(rootRef, page) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Smooth page mount transition
      gsap.fromTo(
        rootRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.36, ease: 'power2.out' }
      );

      // Section-by-section ScrollTrigger dominance:
      // Each section smoothly enters into focus, predominates, and fades out as the next arrives.
      const sections = gsap.utils.toArray('.story-section');
      sections.forEach((section, index) => {
        const isFirst = index === 0;
        const isLast = index === sections.length - 1;

        if (!isFirst) {
          gsap.fromTo(
            section,
            { opacity: 0.08, y: 44, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 92%',
                end: 'top 36%',
                scrub: 0.35,
              },
            }
          );
        }

        if (!isLast) {
          gsap.to(section, {
            opacity: 0.14,
            y: -24,
            scale: 0.96,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: isFirst ? 'bottom 68%' : 'bottom 46%',
              end: 'bottom 4%',
              scrub: 0.35,
            },
          });
        }
      });

      // Staggered grid items (trust strip, values, cities, account cards)
      gsap.utils.toArray('.gsap-stagger-grid').forEach((grid) => {
        const children = grid.children;
        if (!children.length) return;
        gsap.fromTo(
          children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Top hairline scroll progress bar
      const bar = document.querySelector('.scroll-progress-bar');
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          }
        );
      }
    }, rootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [rootRef, page]);
}
