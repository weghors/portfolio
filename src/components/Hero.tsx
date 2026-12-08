import { useState, useMemo, useRef, useLayoutEffect, useEffect } from 'react';
import { Play, ChevronRight, Maximize2, ExternalLink } from 'lucide-react';
import { works, categoryLabelMap, type WorkCategoryKey, type WorkItem } from '@/data/works';
import { cn } from '@/lib/utils';

interface HeroProps {
  onOpenWork: (work: WorkItem) => void;
  onSelectCategory: (category: 'all' | WorkCategoryKey) => void;
}

export default function Hero({ onOpenWork, onSelectCategory }: HeroProps) {
  const featuredWorks = useMemo(() => {
    const picked = works.filter((w) => w.featured);
    return picked.length > 0 ? picked : works.slice(0, 4);
  }, []);

  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const current = featuredWorks[spotlightIndex] || featuredWorks[0];
  const interactiveSrc =
    current.type === 'interactive' ? current.src : current.heroInteractiveUrl;
  const isInteractive = Boolean(interactiveSrc);

  // Sliding Liquid Glass indicator inside the Hero floating switcher dock
  const dockRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ x: 0, w: 0, h: 0, ready: false });

  const syncPill = () => {
    const el = tabRefs.current[spotlightIndex];
    if (!el) return;
    setPill({ x: el.offsetLeft, w: el.offsetWidth, h: el.offsetHeight, ready: true });
  };

  useLayoutEffect(() => {
    syncPill();
  }, [spotlightIndex]);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const ro = new ResizeObserver(syncPill);
    ro.observe(dock);
    window.addEventListener('resize', syncPill);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncPill);
    };
  }, [spotlightIndex]);

  return (
    <section id="home" className="pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container mx-auto px-6">
        {/* Centered Monumental Apple Keynote Typography */}
        <div className="max-w-3xl mx-auto text-center animate-glass-reveal">
          <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-display font-semibold tracking-[-0.045em] leading-[1.02] text-[var(--ink-primary)] text-balance">
            张良
          </h1>

          <p className="mt-5 text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-[-0.02em] leading-[1.35] text-[var(--ink-secondary)] text-balance">
            数字媒体艺术、代码动画与 AI 视觉创作。
          </p>

          <p className="mt-4 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-xl mx-auto">
            以立体纸艺、程序化影像、三维雕塑与平面视觉，呈现克制而通透的数字艺术。
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="liquid-btn-primary"
            >
              浏览全部 {works.filter((w) => !w.heroOnly).length} 件作品
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="liquid-btn-glass"
            >
              <span>联系合作</span>
              <ChevronRight size={16} className="opacity-75" />
            </a>
          </div>
        </div>

        {/* Full-width VisionOS / Apple TV Cinema Stage with Real Artwork Ambient Glow */}
        <div
          className="relative mt-14 md:mt-20 max-w-5xl mx-auto animate-glass-reveal"
          style={{ animationDelay: '0.1s' }}
        >
          {/* Ambient color bleed derived directly from the active artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 sm:-inset-10 rounded-[3rem] overflow-hidden opacity-35 dark:opacity-45 blur-[64px] saturate-150 transition-opacity duration-700"
          >
            {featuredWorks.map((item, idx) => {
              const thumb = item.poster || item.src;
              return (
                <img
                  key={`glow-${item.id}`}
                  src={thumb}
                  alt=""
                  className={cn(
                    'absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-expo-out',
                    idx === spotlightIndex ? 'opacity-100' : 'opacity-0'
                  )}
                />
              );
            })}
          </div>

          {/* Sculpted Liquid Glass Cinema Bezel */}
          <div className="relative liquid-glass rounded-[2rem] sm:rounded-[2.5rem] p-2 sm:p-2.5">
            {isInteractive && interactiveSrc ? (
              <div className="relative w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.95rem] aspect-[16/9] bg-[#14100d]">
                <iframe
                  key={current.id}
                  src={interactiveSrc}
                  title={current.title}
                  className="w-full h-full border-0 block animate-liquid-stage"
                  allow="autoplay; fullscreen; pointer-lock"
                  allowFullScreen
                />

                {/* Minimal top-right Liquid Glass expand / open-in-new-tab controls (keeps 3D HUD unobstructed) */}
                <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenWork({
                        ...current,
                        type: 'interactive',
                        src: interactiveSrc,
                      })
                    }
                    aria-label="全屏灯箱体验"
                    title="全屏灯箱体验"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium bg-black/55 hover:bg-black/75 backdrop-blur-xl border border-white/25 text-white transition-all active:scale-95 cursor-pointer"
                  >
                    <Maximize2 size={13} />
                    <span className="hidden sm:inline">放大体验</span>
                  </button>
                  <a
                    href={interactiveSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="在新标签页全屏打开"
                    title="新标签页全屏打开"
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center transition-all active:scale-95"
                  >
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenWork(current)}
                aria-label={`播放或查看大图：${current.title}`}
                className="group relative block w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.95rem] aspect-[16/9] bg-black cursor-pointer text-left"
              >
                {featuredWorks.map((item, idx) => {
                  const thumb = item.poster || item.src;
                  const active = idx === spotlightIndex;
                  return (
                    <img
                      key={item.id}
                      src={thumb}
                      alt={item.title}
                      aria-hidden={!active}
                      className={cn(
                        'absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-expo-out',
                        active
                          ? 'opacity-100 scale-100 blur-0 group-hover:scale-[1.025]'
                          : 'opacity-0 scale-[1.035] blur-[6px] pointer-events-none'
                      )}
                    />
                  );
                })}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                <span
                  className={cn(
                    'absolute inset-0 flex items-center justify-center transition-all duration-500 ease-expo-out',
                    current.type === 'video'
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-90 pointer-events-none'
                  )}
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full liquid-orb flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 ease-expo-out">
                    <Play size={26} className="ml-1 fill-white" />
                  </span>
                </span>

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
                  <div key={current.id} className="animate-liquid-caption">
                    <div className="text-xs font-medium tracking-wide text-white/75">
                      {categoryLabelMap[current.category]}
                    </div>
                    <div className="mt-0.5 text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                      {current.title}
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium bg-white/15 backdrop-blur-2xl border border-white/25 text-white/95 group-hover:bg-white/25 transition-colors">
                    {current.type === 'video' ? '观看影片' : '查看大图'}
                    <ChevronRight size={13} />
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Floating Apple VisionOS Liquid Glass Dock below stage */}
          <div className="mt-5 flex justify-center">
            <div
              ref={dockRef}
              role="tablist"
              aria-label="精选作品切换"
              className="relative liquid-glass rounded-full p-1.5 inline-flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-0 rounded-full liquid-tab-active z-0"
                style={{
                  width: pill.w,
                  height: pill.h,
                  opacity: pill.ready ? 1 : 0,
                  transform: `translate3d(${pill.x}px, 0, 0)`,
                  transition: pill.ready
                    ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease'
                    : 'none',
                }}
              />
              {featuredWorks.map((item, idx) => {
                const isActive = idx === spotlightIndex;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSpotlightIndex(idx)}
                    className={cn(
                      'relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 active:scale-[0.97] cursor-pointer',
                      isActive
                        ? 'text-white dark:text-black'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    )}
                  >
                    {item.title.split(' · ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
