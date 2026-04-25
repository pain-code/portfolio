import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const members = [
  { initials: 'AA', name: 'Alex Ahmed', role: 'Founder & Lead Engineer', bio: 'Full-stack architect with 8+ years building enterprise platforms. Obsessed with performance and scalable design.' },
  { initials: 'SK', name: 'Sara Khan', role: 'Frontend Lead & UI/UX', bio: 'Design-driven developer who bridges the gap between beautiful interfaces and bulletproof code.' },
  { initials: 'MR', name: 'Mike Russo', role: 'Backend & DevOps', bio: 'Systems thinker specializing in cloud infrastructure, CI/CD pipelines, and database optimization.' },
  { initials: 'NP', name: 'Nina Patel', role: 'Data Engineer', bio: 'Transforms raw data into actionable insights. Expert in real-time analytics and visualization engines.' },
];

export default function Team() {
  const gridRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const triggers = [];

    // Heading reveal
    if (headingRef.current) {
      triggers.push(
        gsap.to(headingRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      );
    }

    // Team cards - use fromTo to avoid flicker.
    // The bug was caused by conflicting reveal-text class + gsap.from.
    // Using fromTo with explicit start/end states eliminates the flash.
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.team-card');

      // Set initial state explicitly
      gsap.set(cards, { opacity: 0, y: 60 });

      triggers.push(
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
        })
      );
    }

    return () => triggers.forEach((t) => t.scrollTrigger?.kill());
  }, []);

  return (
    <section id="team" className="py-[140px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            The Team
          </span>
        </div>

        <h2 ref={headingRef} className="reveal-text font-display text-[clamp(2rem,4vw,3.5rem)] mb-16">
          The people behind <span className="text-gradient">the code</span>
        </h2>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member) => (
            <div
              key={member.initials}
              className="team-card p-10 sm:p-8 bg-bg-card border border-white/[0.04] rounded-card text-center hover:border-accent/[0.15] hover:bg-bg-card-hover hover:-translate-y-2 transition-all duration-400"
              data-cursor="link"
            >
              <div className="relative mb-6 inline-block">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center font-display font-bold text-xl text-bg">
                  {member.initials}
                </div>
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent to-accent2 opacity-0 blur-[12px] -z-10 group-hover:opacity-40 transition-opacity" />
              </div>
              <h4 className="font-display text-lg mb-1.5">{member.name}</h4>
              <span className="block text-sm text-accent tracking-wide mb-4">{member.role}</span>
              <p className="text-sm text-text-dim leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
