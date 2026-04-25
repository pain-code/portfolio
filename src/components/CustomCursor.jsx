import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot follows instantly
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    };

    const animate = () => {
      // Follower lerps toward mouse — 0.18 is snappy but smooth
      followerX += (mouseX - followerX) * 0.18;
      followerY += (mouseY - followerY) * 0.18;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      rafId = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    };
    const onLeave = () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    };

    document.addEventListener('mousemove', onMouseMove);
    rafId = requestAnimationFrame(animate);

    const setupCursorLinks = () => {
      document.querySelectorAll('[data-cursor="link"]').forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    setupCursorLinks();
    const observer = new MutationObserver(setupCursorLinks);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor w-2 h-2 bg-accent rounded-full fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={followerRef}
        className="custom-cursor-follower w-9 h-9 border border-accent/40 rounded-full fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2"
        style={{ transition: 'width 0.3s, height 0.3s, background 0.3s, border-color 0.3s' }}
      />
    </>
  );
}
