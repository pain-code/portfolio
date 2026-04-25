import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#team', label: 'Team' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const lastScrollRef = useRef(0);
  const tlRef = useRef(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const currentScroll = self.scroll();
        if (currentScroll > lastScrollRef.current && currentScroll > 100) {
          navRef.current?.classList.add('-translate-y-full');
        } else {
          navRef.current?.classList.remove('-translate-y-full');
        }
        lastScrollRef.current = currentScroll;
      },
    });

    return () => st.kill();
  }, []);

  // GSAP-driven menu open/close
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const links = menu.querySelectorAll('.mobile-link');

    if (tlRef.current) tlRef.current.kill();

    if (menuOpen) {
      menu.style.pointerEvents = 'auto';
      const tl = gsap.timeline();
      tl.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
        .fromTo(links, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out' }, '-=0.15');
      tlRef.current = tl;
    } else {
      const tl = gsap.timeline();
      tl.to(links, { opacity: 0, y: -10, stagger: 0.04, duration: 0.2, ease: 'power2.in' })
        .to(menu, { opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => { menu.style.pointerEvents = 'none'; } }, '-=0.1');
      tlRef.current = tl;
    }
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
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
    <>
      <nav
        ref={navRef}
        id="navbar"
        className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-5 py-4 md:px-10 md:py-5 bg-bg/60 backdrop-blur-[20px] border-b border-white/[0.04] transition-transform duration-400"
      >
        <div className="flex items-center gap-1">
          <span className="font-display text-[1.4rem] font-bold tracking-[3px] text-text-main">
            NEXUS
          </span>
          <span className="w-2 h-2 bg-accent rounded-full mt-1" />
        </div>

        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-animated text-[0.85rem] font-medium tracking-wide text-text-dim hover:text-text-main transition-colors"
              data-cursor="link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="cta-btn px-6 py-2.5 border border-accent/30 rounded-full text-accent text-[0.85rem] font-medium hover:bg-accent/10 hover:border-accent transition-all"
            data-cursor="link"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Let's Talk
          </a>
        </div>

        <button
          className={`menu-toggle md:hidden bg-transparent border-none cursor-none w-8 h-5 relative ${menuOpen ? 'active' : ''}`}
          data-cursor="link"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </nav>

      {/* Mobile Menu — animated via GSAP */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[999] bg-bg/95 backdrop-blur-[30px] flex flex-col items-center justify-center gap-8 opacity-0 pointer-events-none"
      >
        {[...navLinks, { href: '#contact', label: "Let's Talk" }].map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-link font-display text-3xl font-semibold text-text-dim hover:text-accent transition-colors"
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
