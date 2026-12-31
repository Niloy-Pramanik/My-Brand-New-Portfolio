'use client';

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, FolderOpen, Wrench, MessageSquare, Microscope, Award, GraduationCap, type LucideIcon } from 'lucide-react';
import { CORAL, GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

const NAV_ITEMS: { href: string; icon: LucideIcon; label: string; color: string; shortLabel?: string }[] = [
  { href: '/', icon: Home, label: 'Home', color: LIME },
  { href: '/skill', icon: Wrench, label: 'Skills', color: SALMON },
  { href: '/projects', icon: FolderOpen, label: 'Projects', color: VIOLET },
  { href: '/education', icon: GraduationCap, label: 'Education', color: GOLD },
  { href: '/research', icon: Microscope, label: 'Research', color: CORAL },
  { href: '/certificates', icon: Award, label: 'Certificates', color: LIME, shortLabel: 'Awards' },
  { href: '/contact', icon: MessageSquare, label: 'Contact', color: VIOLET },
];

/** How far above or below the dock a sliding finger may stray before the slide is dropped. */
const SLIDE_REACH = 64;

/**
 * Row of page links with one coloured tile. The tile rests on the current page and follows
 * the mouse. On touch it follows the finger: slide along the dock, let go to open that page.
 */
function Dock({ variant }: { variant: 'bar' | 'pill' }) {
  const pathname = usePathname();
  const router = useRouter();
  // Remembering the path makes the pointer's choice expire by itself once the new page opens.
  const [pointed, setPointed] = useState<{ index: number; path: string } | null>(null);
  const pressedAt = useRef<number | null>(null);
  const slid = useRef(false);

  const active = NAV_ITEMS.findIndex(({ href }) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)));
  const held = pointed?.path === pathname;
  const index = held ? pointed.index : active;

  const point = (next: number | null) => {
    if (next === null) setPointed(null);
    else if (!held || pointed.index !== next) setPointed({ index: next, path: pathname });
  };

  const indexAt = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (event.clientY < box.top - SLIDE_REACH || event.clientY > box.bottom + SLIDE_REACH) return null;
    const column = Math.floor(((event.clientX - box.left) / box.width) * NAV_ITEMS.length);
    return Math.min(Math.max(column, 0), NAV_ITEMS.length - 1);
  };

  const handleDown = (event: PointerEvent<HTMLElement>) => {
    slid.current = false;
    pressedAt.current = indexAt(event);
    point(pressedAt.current);
  };

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const next = indexAt(event);
    if (event.pointerType !== 'mouse') {
      if (pressedAt.current === null) return;
      if (next !== pressedAt.current) slid.current = true;
    }
    point(next);
  };

  const handleUp = (event: PointerEvent<HTMLElement>) => {
    const next = indexAt(event);
    pressedAt.current = null;
    if (event.pointerType === 'mouse') return;
    if (next === null || NAV_ITEMS[next].href === pathname) point(null);
    // A plain tap is left to the link itself.
    else if (slid.current) router.push(NAV_ITEMS[next].href);
  };

  const handleNavigate = (event: { preventDefault: () => void }, href: string) => {
    // Same-page Home should include the profile card above the main content.
    if (pathname === '/' && href === '/') {
      event.preventDefault();
      if (window.location.hash) window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  return (
    <nav aria-label="Main" className={`dock dock--${variant}`}>
      <div
        className="dock__track"
        data-held={held || undefined}
        style={{ '--i': Math.max(index, 0), '--tile': NAV_ITEMS[Math.max(index, 0)].color } as CSSProperties}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={() => { pressedAt.current = null; point(null); }}
        onPointerLeave={(event) => event.pointerType === 'mouse' && point(null)}
        onContextMenu={(event) => pressedAt.current !== null && variant === 'bar' && event.preventDefault()}
        onClickCapture={(event) => {
          if (!slid.current) return;
          slid.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        <span aria-hidden="true" className="dock__tile" style={{ opacity: index < 0 ? 0 : 1 }}>
          <span className="dock__hint">{NAV_ITEMS[Math.max(index, 0)].label}</span>
        </span>
        {NAV_ITEMS.map(({ href, icon: Icon, label, shortLabel }, position) => (
          <Link
            key={href}
            href={href}
            draggable={false}
            onNavigate={(event) => handleNavigate(event, href)}
            className="dock__link"
            data-on={position === index || undefined}
            aria-label={href === '/certificates' ? 'Awards and Certificates' : label}
            aria-current={position === active ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={1.9} aria-hidden="true" className="dock__icon" />
            {variant === 'bar' && <span className="dock__label">{shortLabel ?? label}</span>}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Navbar() {
  return (
    <>
      <Dock variant="pill" />
      <Dock variant="bar" />
    </>
  );
}
