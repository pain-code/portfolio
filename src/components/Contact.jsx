import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-text').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        });
      });

      gsap.set('.contact-email-link', { scale: 0.8, opacity: 0 });
      gsap.to('.contact-email-link', {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-[180px] relative overflow-hidden text-center">
      {/* Background orbs */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[100px] bg-[radial-gradient(circle,rgba(0,212,255,0.15),transparent_70%)] top-0 left-[20%]" />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] bg-[radial-gradient(circle,rgba(123,97,255,0.15),transparent_70%)] bottom-0 right-[20%]" />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12 justify-center">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            Get in Touch
          </span>
        </div>

        <h2 className="reveal-text font-display text-[clamp(2.5rem,5vw,4.5rem)] mb-5">
          Have a project in <span className="text-gradient">mind?</span>
        </h2>
        <p className="reveal-text text-lg text-text-dim max-w-[500px] mx-auto mb-10 leading-relaxed">
          Let's build something extraordinary together. We'd love to hear about your next big idea.
        </p>

        <a
          href="mailto:hello@nexusdigital.dev"
          className="contact-email-link inline-block font-display text-[clamp(1rem,2vw,1.6rem)] font-medium text-accent mb-10"
          data-cursor="link"
        >
          hello@nexusdigital.dev
        </a>

        <div className="flex justify-center">
          <a
            href="mailto:hello@nexusdigital.dev"
            className="btn-gradient inline-flex items-center gap-2.5 px-11 py-5 rounded-full text-bg font-semibold text-[1.05rem] hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,212,255,0.25)] transition-all"
            data-cursor="link"
          >
            <span>Start a Conversation</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
