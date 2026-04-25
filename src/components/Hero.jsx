import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import ParticleCanvas from './ParticleCanvas';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const stats = [
  { count: 50, suffix: '+', label: 'Projects Delivered' },
  { count: 4, suffix: '', label: 'Years Experience' },
  { count: 99, suffix: '%', label: 'Client Satisfaction' },
];

export default function Hero({ preloaderDone }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const animatedRef = useRef(false);

  // Hero entrance animation
  useEffect(() => {
    if (!preloaderDone || animatedRef.current) return;
    animatedRef.current = true;

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8 })
      .to('.title-word', { y: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' }, '-=0.4')
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.hero-scroll-indicator', { opacity: 1, duration: 0.6 }, '-=0.3')
      .to('.hero-stats', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5');

    // Animate stat counters
    document.querySelectorAll('.stat-number').forEach((stat) => {
      const target = parseInt(stat.getAttribute('data-count'));
      gsap.to(stat, {
        innerText: target,
        duration: 2,
        delay: 2,
        snap: { innerText: 1 },
        ease: 'power2.out',
      });
    });

    return () => tl.kill();
  }, [preloaderDone]);

  // Parallax effects
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Orb parallax on scroll
      gsap.to('.orb-1', {
        y: -200, x: 100,
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.orb-2', {
        y: -150, x: -80,
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.orb-3', {
        y: -100, scale: 1.5,
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });

      // Orb floating
      gsap.to('.orb-1', { y: '+=30', x: '+=20', duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.orb-2', { y: '-=25', x: '-=15', duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.orb-3', { y: '+=20', x: '+=25', duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1,
        ease: 'power3.inOut',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-[120px] pb-16 px-5 md:px-10"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="grid-overlay" />
        <div className="orb orb-1 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[radial-gradient(circle,rgba(0,212,255,0.3),transparent_70%)] -top-[150px] -right-[100px]" />
        <div className="orb orb-2 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-[radial-gradient(circle,rgba(123,97,255,0.3),transparent_70%)] -bottom-[100px] -left-[100px]" />
        <div className="orb orb-3 w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-[radial-gradient(circle,rgba(255,107,181,0.2),transparent_70%)] top-[40%] left-[50%]" />
        <ParticleCanvas />
      </div>

      {/* Content */}
      <div ref={contentRef} className="hero-content relative z-[2] text-center max-w-[900px]">
        <div className="hero-badge inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/[0.06] border border-accent/[0.15] text-[0.8rem] font-medium tracking-wider text-accent uppercase mb-8 opacity-0">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
          <span>Let's Build Together</span>
        </div>

        <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold mb-7 tracking-tight leading-[1.1]">
          <span className="title-line"><span className="title-word">Your Vision.</span></span>
          <span className="title-line"><span className="title-word text-gradient">Our</span></span>
          <span className="title-line"><span className="title-word">Code.</span></span>
        </h1>

        <p className="hero-subtitle text-[1.15rem] text-text-dim max-w-[600px] mx-auto mb-10 leading-relaxed opacity-0">
          Custom apps, e-commerce stores, payment integrations, SEO — whatever your business needs to grow online, we build it and make it work for you.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center opacity-0">
          <a
            href="#services"
            className="btn-gradient inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-bg font-semibold text-[0.95rem] hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,212,255,0.25)] transition-all"
            data-cursor="link"
            onClick={(e) => handleNavClick(e, '#services')}
          >
            <span>See What We Offer</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/[0.15] font-medium text-[0.95rem] text-text-main hover:border-accent hover:text-accent transition-all"
            data-cursor="link"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 opacity-0">
        <div className="w-px h-[60px] bg-gradient-to-b from-accent to-transparent animate-scroll-pulse" />
        <span className="text-[0.7rem] tracking-[3px] uppercase text-text-dim">Scroll</span>
      </div>

      {/* Stats - Responsive: stacked on mobile, row on md, absolute on lg */}
      <div
        className="hero-stats relative z-[2] flex flex-col items-center gap-8 mt-16 w-full px-6
                   md:flex-row md:justify-center md:gap-12 md:px-0
                   lg:absolute lg:bottom-10 lg:right-10 lg:w-auto lg:mt-0 lg:justify-end opacity-0"
      >
        {stats.map((stat, i) => (
          <div key={i} className="text-center lg:text-right min-w-[120px]">
            <div className="flex items-baseline justify-center lg:justify-end gap-0.5">
              <span
                className="stat-number font-display text-3xl md:text-4xl font-bold text-accent"
                data-count={stat.count}
              >
                0
              </span>
              {stat.suffix && (
                <span className="font-display text-lg md:text-xl text-accent">{stat.suffix}</span>
              )}
            </div>
            <span className="block text-xs text-text-dim tracking-wide mt-1">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
