export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/[0.04]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="font-display text-[1.4rem] font-bold tracking-[3px]">NEXUS</span>
            <span className="w-2 h-2 bg-accent rounded-full" />
            <p className="text-sm text-text-dim">Crafting digital excellence since 2022.</p>
          </div>

          <div className="flex gap-7">
            {['Home', 'Services', 'About', 'Projects', 'Team'].map((label) => (
              <a
                key={label}
                href={`#${label === 'Home' ? 'hero' : label.toLowerCase()}`}
                className="text-sm text-text-dim hover:text-accent transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          <span className="text-sm text-text-dim">&copy; 2026 Nexus Digital. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
