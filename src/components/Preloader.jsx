import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to('.preloader-letter', {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'back.out(1.7)',
    })
      .to(
        '.preloader-bar-fill',
        {
          width: '100%',
          duration: 1.2,
          ease: 'power2.inOut',
        },
        '-=0.2'
      )
      .to('.preloader-letter', {
        opacity: 0,
        y: -20,
        stagger: 0.05,
        duration: 0.3,
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = 'none';
          }
          onComplete();
        },
      });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      id="preloader"
      className="fixed inset-0 z-[9999] bg-bg flex items-center justify-center"
    >
      <div className="flex flex-col items-center">
        <div className="flex gap-2 mb-8">
          {'NEXUS'.split('').map((letter, i) => (
            <span
              key={i}
              className="preloader-letter font-display text-5xl font-bold text-accent"
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="w-[200px] h-[2px] bg-white/10 rounded overflow-hidden">
          <div className="preloader-bar-fill w-0 h-full rounded bg-gradient-to-r from-accent to-accent2" />
        </div>
      </div>
    </div>
  );
}
