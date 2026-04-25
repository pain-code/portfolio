import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function EMSMockup() {
  return (
    <div className="grid grid-cols-[2fr_1fr] grid-rows-2 gap-3">
      <div className="row-span-2 bg-white/[0.03] border border-white/[0.05] rounded-card-sm p-4">
        <div className="flex items-center gap-2 text-xs text-text-dim mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] shadow-[0_0_8px_rgba(0,230,118,0.5)]" />
          Energy Overview
        </div>
        <div className="ems-chart flex items-end gap-2 h-[140px]">
          {[60, 85, 45, 70, 90, 55, 75].map((h, i) => (
            <div
              key={i}
              className={`chart-bar ${i === 4 ? 'chart-bar-active' : ''}`}
              style={{ '--h': h + '%' }}
            />
          ))}
        </div>
      </div>
      <div className="bg-white/[0.03] border border-white/[0.05] rounded-card-sm p-4">
        <div className="relative w-20 h-20 mx-auto mb-2">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="40" className="ring-bg" />
            <circle cx="50" cy="50" r="40" className="ring-fill" style={{ '--pct': 78 }} />
          </svg>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm font-bold text-accent">
            78%
          </span>
        </div>
        <div className="text-center text-[0.7rem] text-text-dim tracking-wider">Efficiency</div>
      </div>
      <div className="bg-white/[0.03] border border-white/[0.05] rounded-card-sm p-4">
        <div className="font-display text-3xl font-bold text-text-main text-center mt-5">
          2.4<small className="text-sm text-text-dim ml-0.5">MW</small>
        </div>
        <div className="text-center text-[0.7rem] text-text-dim tracking-wider">Current Load</div>
      </div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="flex gap-3 min-h-[240px]">
      <div className="w-9 shrink-0 flex flex-col gap-3 pt-2">
        {[true, false, false, false].map((active, i) => (
          <div
            key={i}
            className={`w-7 h-7 rounded-md ${active ? 'bg-accent/[0.15] border border-accent/30' : 'bg-white/[0.04]'}`}
          />
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { val: '342', unit: 'kWh', color: '' },
            { val: '$1.2k', unit: 'saved', color: 'green' },
            { val: '96%', unit: 'uptime', color: 'blue' },
          ].map((m, i) => (
            <div key={i} className="bg-white/[0.03] border border-white/[0.05] rounded-card-sm p-3">
              <span className="font-display text-lg font-bold">{m.val}</span>
              <span className="block text-[0.65rem] text-text-dim mt-0.5">{m.unit}</span>
              <div className="h-6 mt-2 relative overflow-hidden">
                <div className={`spark-line ${m.color === 'green' ? 'spark-line-green' : m.color === 'blue' ? 'spark-line-blue' : ''}`} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-white/[0.02] border border-white/[0.04] rounded-card-sm overflow-hidden min-h-[100px]">
          <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(0,212,255,0.3)" />
                <stop offset="100%" stopColor="rgba(0,212,255,0)" />
              </linearGradient>
            </defs>
            <path d="M0,80 C50,60 80,30 120,45 C160,60 200,20 250,35 C280,45 300,30 300,30 L300,100 L0,100Z" fill="url(#areaGrad)" />
            <path d="M0,80 C50,60 80,30 120,45 C160,60 200,20 250,35 C280,45 300,30 300,30" fill="none" stroke="#00d4ff" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InvoiceMockup() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <span className="font-display text-[0.85rem] font-semibold">Invoice Reconciliation</span>
        <div className="flex items-center gap-1.5 text-[0.7rem] text-[#00e676]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse-dot" />
          Live
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="inv-row-header grid grid-cols-4 gap-2 px-3 py-2.5 text-[0.7rem] font-semibold text-text-main uppercase tracking-wider">
          <span>Type</span><span>Count</span><span>Cost</span><span>Status</span>
        </div>
        {[
          { type: 'Incoming', count: '12,847', cost: '$4,280', badge: 'Paid', badgeClass: 'bg-[#00e676]/10 text-[#00e676]' },
          { type: 'Outgoing', count: '9,312', cost: '$3,105', badge: 'Pending', badgeClass: 'bg-[#ffb74d]/10 text-[#ffb74d]' },
          { type: 'Revenue', count: '—', cost: '$8,740', badge: 'Verified', badgeClass: 'bg-accent/10 text-accent' },
        ].map((row, i) => (
          <div key={i} className="inv-row grid grid-cols-4 gap-2 px-3 py-2.5 bg-white/[0.02] rounded-md text-sm text-text-dim">
            <span>{row.type}</span><span>{row.count}</span><span>{row.cost}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold text-center ${row.badgeClass}`}>
              {row.badge}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-2">
        {[
          { label: 'Receivables', val: '$12,450', cls: '' },
          { label: 'Collected', val: '$8,740', cls: 'text-[#00e676]' },
          { label: 'Outstanding', val: '$3,710', cls: 'text-[#ffb74d]' },
        ].map((s, i) => (
          <div key={i} className="bg-white/[0.03] border border-white/[0.05] rounded-card-sm p-3 text-center">
            <span className="block text-[0.65rem] text-text-dim tracking-wider uppercase mb-1.5">{s.label}</span>
            <span className={`font-display text-lg font-bold ${s.cls}`}>{s.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const mockupComponents = {
  ems: EMSMockup,
  dashboard: DashboardMockup,
  invoice: InvoiceMockup,
};

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const visual = card.querySelector('.project-visual');
    const info = card.querySelector('.project-info');
    const ctx = gsap.context(() => {
      // Set initial states
      if (visual) {
        gsap.set(visual, { x: index % 2 === 0 ? -80 : 80, opacity: 0 });
        gsap.to(visual, {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      if (info) {
        gsap.set(info, { x: index % 2 === 0 ? 80 : -80, opacity: 0 });
        gsap.to(info, {
          x: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      // Mockup-specific animations
      if (project.mockup === 'ems') {
        gsap.set(card.querySelectorAll('.chart-bar'), { scaleY: 0, transformOrigin: 'bottom' });
        gsap.to(card.querySelectorAll('.chart-bar'), {
          scaleY: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
        gsap.from(card.querySelectorAll('.ring-fill'), {
          strokeDashoffset: 251.3,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      if (project.mockup === 'invoice') {
        gsap.set(card.querySelectorAll('.inv-row'), { x: -30, opacity: 0 });
        gsap.to(card.querySelectorAll('.inv-row'), {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }
    }, card);

    return () => ctx.revert();
  }, [index, project.mockup]);

  const MockupComponent = mockupComponents[project.mockup];
  const isEven = index % 2 !== 0;

  return (
    <div ref={cardRef} data-project={project.id}>
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${isEven ? 'lg:[direction:rtl]' : ''}`}>
        <div className={`project-visual ${isEven ? 'lg:[direction:ltr]' : ''}`}>
          <div className="bg-bg-card border border-white/[0.06] rounded-card overflow-hidden p-4 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition-all duration-500">
            <div className="bg-[#0a0a18] rounded-card-sm p-5 min-h-[280px]">
              {MockupComponent && <MockupComponent />}
            </div>
          </div>
        </div>
        <div className={`project-info ${isEven ? 'lg:[direction:ltr]' : ''}`}>
          <span className="inline-block text-xs text-accent tracking-wider uppercase font-medium mb-4">
            {project.tag}
          </span>
          <h3 className="font-display text-2xl md:text-3xl mb-4">{project.title}</h3>
          <p className="text-text-dim leading-relaxed text-[0.95rem] mb-6">{project.desc}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3.5 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full text-xs text-text-dim font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
