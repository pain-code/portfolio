import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { num: '01', title: 'Performance First', desc: 'Every millisecond matters. We build systems that scale.' },
  { num: '02', title: 'Domain Expertise', desc: 'Deep knowledge in energy, telecom, and enterprise systems.' },
  { num: '03', title: 'End-to-End Delivery', desc: 'From concept to deployment, we own the entire lifecycle.' },
];

export default function About() {
  const sectionRef = useRef(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-[140px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            Who We Are
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div>
            <h2 className="reveal-text font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.3] lg:sticky lg:top-[120px]">
              We're a small team with{' '}
              <span className="text-gradient">big ambitions</span> — building the digital infrastructure that powers industries.
            </h2>
          </div>

          {/* Right */}
          <div>
            <p className="reveal-text text-text-dim leading-relaxed text-[1.05rem] mb-6">
              At Nexus Digital, we don't just write code — we engineer solutions. From real-time energy monitoring platforms to mission-critical telecom verification systems, we specialize in the complex, the demanding, and the innovative.
            </p>
            <p className="reveal-text text-text-dim leading-relaxed text-[1.05rem] mb-6">
              Our lean team means you work directly with senior engineers who understand your business. No handoffs. No junior developers learning on your project. Just expert craftsmanship.
            </p>

            <div className="mt-12 flex flex-col gap-7">
              {values.map((v) => (
                <div
                  key={v.num}
                  className="reveal-text flex gap-5 items-start p-6 rounded-card bg-bg-card border border-white/[0.04] hover:border-accent/[0.15] hover:bg-bg-card-hover transition-all"
                >
                  <span className="font-display text-[0.85rem] font-bold text-accent shrink-0 w-8">
                    {v.num}
                  </span>
                  <div>
                    <h4 className="font-display text-base mb-1.5">{v.title}</h4>
                    <p className="text-sm text-text-dim leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
