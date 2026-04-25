import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const items = [
  'Your App, Your Way', 'E-Commerce Ready', 'Multi-Branch Control',
  'Batch Messaging', 'Smart Notifications', 'SSL & Hosting Handled',
  'Custom Dashboards', 'Zero Training Setup', 'Email Automation',
  'Payment Gateways', 'SEO Optimisation',
];

export default function Marquee() {

  const renderItems = () =>
    items.map((item, i) => (
      <span key={i} className="contents">
        <span className="font-display text-xl font-medium text-text-dim whitespace-nowrap">{item}</span>
        <span className="text-accent text-[0.6rem]">◆</span>
      </span>
    ));

  return (
    <section className="marquee-section py-8 border-t border-b border-white/[0.04] overflow-hidden">
      <div className="flex overflow-hidden">
        <div className="marquee-content flex items-center gap-10 animate-marquee shrink-0">
          {renderItems()}
          {renderItems()}
        </div>
      </div>
    </section>
  );
}
