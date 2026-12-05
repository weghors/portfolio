import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const footerLinks = [
  { name: '作品集', href: '#portfolio' },
  { name: '工具栈', href: '#skills' },
  { name: '关于我', href: '#about' },
  { name: '联系', href: '#contact' },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--glass-hairline)] py-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-[var(--ink-muted)]">
          Copyright © {new Date().getFullYear()} 张良 · zhangliang.club
        </div>

        <nav aria-label="页脚导航" className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="回到顶部"
        className={cn(
          'fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full liquid-glass flex items-center justify-center text-[var(--ink-primary)] hover:-translate-y-0.5 active:scale-90 transition-all duration-300 ease-expo-out cursor-pointer',
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <ChevronUp size={18} />
      </button>
    </footer>
  );
}
