import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: 'They didn\'t just build us a website — they understood our business first. The e-commerce platform they delivered was ready to use from day one. Our team didn\'t need any training.',
    name: 'Priya Sharma',
    role: 'Founder',
    company: 'Urban Threads',
  },
  {
    quote: 'We had branches in 4 cities and no way to see what\'s happening in one place. Nexus built us a hub that connects everything. It changed how we operate.',
    name: 'Ahmed Khan',
    role: 'Operations Director',
    company: 'GreenLeaf Foods',
  },
  {
    quote: 'The notification system they built alerts us the moment something happens — a new order, a system issue, anything. We\'ve never been this responsive to our customers.',
    name: 'Ravi Menon',
    role: 'CTO',
    company: 'QuickServe Logistics',
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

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

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.testimonial-card');
        gsap.set(cards, { opacity: 0, y: 50 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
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
    <section id="testimonials" ref={sectionRef} className="py-[140px] relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] bg-[radial-gradient(circle,rgba(123,97,255,0.05),transparent_70%)] top-[20%] left-[5%]" />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            What Our Clients Say
          </span>
        </div>

        <h2 className="reveal-text font-display text-[clamp(2rem,4vw,3.5rem)] mb-16">
          Trusted by businesses{' '}
          <span className="text-gradient">like yours</span>
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card relative p-8 bg-bg-card border border-white/[0.04] rounded-card
                         hover:border-accent/[0.15] hover:bg-bg-card-hover transition-all duration-400"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-7 font-display text-5xl text-accent/[0.08] leading-none select-none">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#00d4ff" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="text-[0.95rem] text-text-dim leading-relaxed mb-8 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 mt-auto">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-accent2/30 flex items-center justify-center text-xs font-bold text-accent">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <span className="block text-sm font-medium text-text-main">{t.name}</span>
                  <span className="block text-xs text-text-dim">
                    {t.role}, {t.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
