import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'ems',
    tag: 'Energy · IoT · Real-time',
    title: 'Energy Management System',
    desc: 'A comprehensive platform for monitoring, analyzing, and optimizing energy consumption across multiple facilities. Real-time data ingestion from IoT sensors with predictive analytics for load balancing and cost optimization.',
    tech: ['React', 'Node.js', 'TimescaleDB', 'MQTT', 'D3.js'],
    mockup: 'ems',
  },
  {
    id: 'dashboard',
    tag: 'Analytics · Dashboard · Visualization',
    title: 'Consumption Monitoring Dashboard',
    desc: 'An intuitive real-time dashboard for tracking energy consumption patterns across buildings and zones. Interactive visualizations, anomaly detection, and automated reporting for facility managers.',
    tech: ['Next.js', 'PostgreSQL', 'Chart.js', 'WebSocket', 'Redis'],
    mockup: 'dashboard',
  },
  {
    id: 'invoice',
    tag: 'Telecom · Finance · Verification',
    title: 'Telecom Invoice Verification',
    desc: "An automated reconciliation platform for telecom providers — tracking incoming/outgoing call volumes, cost analysis, revenue earned, and outstanding receivables. Eliminates billing discrepancies and accelerates collections.",
    tech: ['Vue.js', 'Python', 'MySQL', 'Celery', 'AWS'],
    mockup: 'invoice',
  },
];

export default function Projects() {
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
    <section id="projects" ref={sectionRef} className="py-[140px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-accent" />
          <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-accent">
            Our Work
          </span>
        </div>
        <h2 className="reveal-text font-display text-[clamp(2rem,4vw,3.5rem)] mb-16">
          Featured <span className="text-gradient">Projects</span>
        </h2>
      </div>

      <div className="flex flex-col gap-16 md:gap-24 max-w-[1280px] mx-auto px-5 md:px-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
