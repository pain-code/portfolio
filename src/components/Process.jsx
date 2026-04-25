import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ─── CONFIG ──────────────────────────────────────────────────────
// Update this to your WhatsApp number (with country code, no + or spaces)
// Example: '919876543210' for India +91 98765 43210
const WHATSAPP_NUMBER = '';
const WHATSAPP_MESSAGE = 'Hi! I visited your website and I\'d like to discuss a project.';

// If WhatsApp is not configured, fall back to Contact section scroll
const getCTAProps = () => {
  if (WHATSAPP_NUMBER) {
    return {
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }
  return { href: '#contact' };
};
// ─────────────────────────────────────────────────────────────────

const steps = [
  {
    num: '01',
    title: 'Tell Us What You Need',
    desc: 'No jargon, no forms. Just a simple conversation about what you want to achieve. We listen first.',
  },
  {
    num: '02',
    title: 'We Design & Build',
    desc: 'Our team handles everything — design, development, testing. You see progress at every step and give feedback.',
  },
  {
    num: '03',
    title: 'Launch & Support',
    desc: 'We deploy your solution, train your team if needed, and stay available for ongoing support. You\'re never left hanging.',
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const stepsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-text').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      });

      if (stepsRef.current) {
        const cards = stepsRef.current.querySelectorAll('.process-step');
        gsap.set(cards, { opacity: 0, y: 40 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        // Animate connector lines
        const lines = stepsRef.current.querySelectorAll('.process-connector');
        gsap.set(lines, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(lines, {
          scaleX: 1,
          stagger: 0.25,
          duration: 0.6,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleContactClick = (e) => {
    if (!WHATSAPP_NUMBER) {
      e.preventDefault();
      const target = document.querySelector('#contact');
      if (target) {
        gsap.to(window, {
          scrollTo: { y: target, offsetY: 80 },
          duration: 1,
          ease: 'power3.inOut',
        });
      }
    }
  };

  const ctaProps = getCTAProps();

  return (
    <section id="process" ref={sectionRef} className="py-[140px] relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            How It Works
          </span>
        </div>

        <h2 className="reveal-text font-display text-[clamp(2rem,4vw,3.5rem)] mb-6">
          From idea to launch in{' '}
          <span className="text-gradient">three steps</span>
        </h2>
        <p className="reveal-text text-text-dim text-[1.05rem] max-w-[600px] mb-16 leading-relaxed">
          No complicated onboarding. No weeks of back-and-forth. We keep it simple so you can focus on running your business.
        </p>

        <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-0 relative">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center">
              {/* Connector line (between steps, not after last) */}
              {i < steps.length - 1 && (
                <div className="process-connector hidden md:block absolute top-[28px] left-[calc(50%+32px)] right-[calc(-50%+32px)] h-px bg-gradient-to-r from-accent/40 to-accent2/40 z-0" />
              )}

              <div className="process-step relative z-[1] flex flex-col items-center text-center px-6 py-8">
                {/* Step number circle */}
                <div className="w-14 h-14 rounded-full bg-accent/[0.08] border-2 border-accent/30 flex items-center justify-center mb-6
                              group-hover:bg-accent/20 transition-all">
                  <span className="font-display text-lg font-bold text-accent">{step.num}</span>
                </div>

                <h4 className="font-display text-xl mb-3">{step.title}</h4>
                <p className="text-sm text-text-dim leading-relaxed max-w-[280px]">{step.desc}</p>
              </div>

              {/* Mobile connector (vertical) */}
              {i < steps.length - 1 && (
                <div className="md:hidden w-px h-10 bg-gradient-to-b from-accent/40 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-16">
          <a
            {...ctaProps}
            className="btn-gradient inline-flex items-center gap-2.5 px-10 py-4 rounded-full text-bg font-semibold text-[0.95rem] hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,212,255,0.25)] transition-all"
            data-cursor="link"
            onClick={handleContactClick}
          >
            <span>Let's Get Started</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
