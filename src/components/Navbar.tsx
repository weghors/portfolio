import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const navLinks = [
  { name: '作品集', href: '#portfolio', id: 'portfolio' },
  { name: '工具栈', href: '#skills', id: 'skills' },
  { name: '关于我', href: '#about', id: 'about' },
  { name: '联系', href: '#contact', id: 'contact' },
];

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState({ x: 0, w: 0, h: 0, visible: false });

  useEffect(() => {
    const sections = ['home', 'portfolio', 'skills', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const syncPill = () => {
    const el = linkRefs.current[activeId];
    if (!el) {
      setPill((prev) => ({ ...prev, visible: false }));
      return;
    }
    setPill({
      x: el.offsetLeft,
      w: el.offsetWidth,
      h: el.offsetHeight,
      visible: true,
    });
  };

  useLayoutEffect(() => {
    syncPill();
  }, [activeId]);

  useEffect(() => {
    window.addEventListener('resize', syncPill);
    return () => window.removeEventListener('resize', syncPill);
  }, [activeId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string, id?: string) => {
    setIsMobileMenuOpen(false);
    if (id) setActiveId(id);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="主导航"
        className="pointer-events-auto mx-auto max-w-3xl liquid-glass rounded-full px-2.5 py-2 flex items-center justify-between gap-2"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home', 'home');
          }}
          className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full text-sm font-semibold tracking-tight text-[var(--ink-primary)] hover:opacity-85 active:scale-[0.97] transition-all"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold tracking-tight liquid-tab-active"
          >
            ZL
          </span>
          <span>张良</span>
        </a>

        <div ref={navContainerRef} className="relative hidden md:flex items-center gap-1">
          {/* Sliding Liquid Glass active pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 rounded-full liquid-tab-active z-0"
            style={{
              width: pill.w,
              height: pill.h,
              opacity: pill.visible ? 1 : 0,
              transform: `translate3d(${pill.x}px, 0, 0)`,
              transition:
                'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease',
            }}
          />

          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.id);
                }}
                className={cn(
                  'relative z-10 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 ease-expo-out active:scale-[0.97]',
                  isActive
                    ? 'text-white dark:text-slate-950'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                )}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 pr-1">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? '切换到浅色液态玻璃模式' : '切换到深色液态玻璃模式'}
            title={isDark ? '浅色模式' : '深色模式'}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/15 active:scale-90 transition-all duration-300 cursor-pointer"
          >
            <span className="transition-transform duration-500 ease-expo-out">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-white/15 active:scale-90 transition-all cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile floating glass sheet */}
      <div
        className={cn(
          'md:hidden mx-auto max-w-3xl mt-2.5 transition-all duration-300 ease-expo-out origin-top',
          isMobileMenuOpen
            ? 'pointer-events-auto opacity-100 scale-100 translate-y-0'
            : 'pointer-events-none opacity-0 scale-95 -translate-y-2'
        )}
      >
        <div className="liquid-glass rounded-3xl p-2 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.id);
                }}
                className={cn(
                  'px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 active:scale-[0.98]',
                  isActive
                    ? 'liquid-tab-active'
                    : 'text-[var(--ink-secondary)] hover:bg-white/10 hover:text-[var(--ink-primary)]'
                )}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
