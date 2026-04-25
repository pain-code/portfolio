import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3 4-4 3 3" />
      </svg>
    ),
    title: 'Build My App, My Way',
    desc: 'Tell us your idea and we\'ll build a custom application tailored to your exact workflow — no cookie-cutter templates, no compromises.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'My Website, My Design',
    desc: 'Your website should look the way you envision it. We design and develop pixel-perfect sites that match your brand and personality.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
      </svg>
    ),
    title: 'E-Commerce, Ready to Sell',
    desc: 'Get a fully functional online store — set up for instant use with zero training needed. Start selling from day one.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
        <path d="M8 10h8M8 14h4" />
      </svg>
    ),
    title: 'Batch Messaging, Any Platform',
    desc: 'Reach all your clients at once — send bulk messages via WhatsApp, SMS, email, or any platform you use. Automated and effortless.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" />
        <path d="M6.7 7.5L9.5 10M17.3 7.5L14.5 10M6.7 16.5L9.5 14M17.3 16.5L14.5 14" />
      </svg>
    ),
    title: 'One Hub, All Branches',
    desc: 'Link multiple branches, stores, or offices into a single control center. Monitor everything from one dashboard.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
        <circle cx="18" cy="4" r="3" fill="currentColor" opacity="0.3" />
      </svg>
    ),
    title: 'Smart Notifications',
    desc: 'Get instant alerts based on your website or app activity — new orders, user signups, system events. Never miss a beat.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.18" />
        <path d="M12 8v4l3 3" />
        <path d="M7 2v3M17 2v3" />
        <path d="M2 10h20" />
      </svg>
    ),
    title: 'SSL, Hosting & Infrastructure',
    desc: 'SSL certificates, MX records, domain setup, hosting — all the technical heavy lifting, handled for you. Sleep peacefully.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
        <circle cx="18" cy="4" r="3" fill="currentColor" opacity="0.3" />
      </svg>
    ),
    title: 'Email Notification Automation',
    desc: 'Automated emails triggered by real events — order confirmations, reminders, follow-ups. Your customers stay informed without you lifting a finger.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <path d="M1 10h22" />
        <path d="M5 15h2M10 15h4" />
      </svg>
    ),
    title: 'Payment Gateway Integration',
    desc: 'Accept payments seamlessly — Stripe, Razorpay, Etisalat UTAP, Mswipe, and more. We integrate the gateway that fits your market.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
    title: 'SEO Optimisation',
    desc: 'Get found on Google. We optimise your site structure, content, and performance so customers find you — not your competitors.',
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading reveal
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

      // Service cards stagger
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.service-card');
        gsap.set(cards, { opacity: 0, y: 50 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-[140px] relative">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[120px] bg-[radial-gradient(circle,rgba(0,212,255,0.06),transparent_70%)] top-0 right-[10%]" />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[120px] bg-[radial-gradient(circle,rgba(123,97,255,0.06),transparent_70%)] bottom-0 left-[10%]" />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            What We Do For You
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start mb-16">
          <h2 className="reveal-text font-display text-[clamp(2rem,4vw,3.5rem)]">
            Solutions built around{' '}
            <span className="text-gradient">your needs</span>
          </h2>
          <p className="reveal-text text-text-dim leading-relaxed text-[1.05rem] lg:pt-3">
            We don't sell packages — we listen to what you need and build exactly that. Every service is framed around your goals, not our tech stack.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => (
            <div
              key={i}
              className="service-card group relative p-7 bg-bg-card border border-white/[0.04] rounded-card
                         hover:border-accent/[0.2] hover:bg-bg-card-hover transition-all duration-400
                         hover:-translate-y-1"
              data-cursor="link"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-card bg-gradient-to-br from-accent/[0.03] to-accent2/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

              <div className="relative z-[1]">
                <div className="w-12 h-12 rounded-xl bg-accent/[0.08] border border-accent/[0.12] flex items-center justify-center text-accent mb-5">
                  {service.icon}
                </div>
                <h4 className="font-display text-lg mb-3">{service.title}</h4>
                <p className="text-sm text-text-dim leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
