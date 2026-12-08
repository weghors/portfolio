import { useMemo, useRef, useState, useEffect, type MouseEvent } from 'react';
import {
  Play,
  Film,
  Image as ImageIcon,
  Box,
  Palette,
  LayoutGrid,
  Code2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  works as allWorks,
  workCategories,
  categoryLabelMap,
  type WorkCategoryKey,
  type WorkItem,
} from '@/data/works';
import LiquidTabs from '@/components/LiquidTabs';
import { cn } from '@/lib/utils';

interface PortfolioProps {
  activeCategory: 'all' | WorkCategoryKey;
  onCategoryChange: (category: 'all' | WorkCategoryKey) => void;
  works: WorkItem[];
  onOpenWork: (work: WorkItem) => void;
}

const categoryIconMap = {
  all: LayoutGrid,
  'code-animation': Code2,
  video: Film,
  image: ImageIcon,
  '3d': Box,
  illustration: Palette,
} as const;

const chapterMeta: Record<WorkCategoryKey, { lead: string; sub: string }> = {
  'code-animation': {
    lead: '用代码折叠出的立体影像世界。',
    sub: 'Three.js 立体纸艺与程序化动态 MV',
  },
  video: {
    lead: '横屏叙事与竖屏概念的双重镜语。',
    sub: 'AIGC 概念短片、影视剪辑与动态视觉实验',
  },
  image: {
    lead: '克制比例里的非遗纹样与平面张力。',
    sub: '3:4 原画海报展墙与品牌图形识别',
  },
  '3d': {
    lead: '暗房光影下的空间形体雕塑。',
    sub: '按原比例契合呈现的数字雕刻与三维结构',
  },
  illustration: {
    lead: '厚涂光氛与动画世界观美术。',
    sub: '双联主画幅与三联画册展陈',
  },
};

function handleTileMouseMove(e: MouseEvent<HTMLButtonElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

interface FramelessTileProps {
  work: WorkItem;
  index: number;
  className?: string;
  containInFrame?: boolean;
  large?: boolean;
  compactCaption?: boolean;
  onOpen: (work: WorkItem) => void;
}

/**
 * Frameless Apple Exhibition Surface:
 * Zero clunky card footer — pure full-bleed artwork inside a 1px specular glass edge,
 * with quiet bottom-edge editorial typography and an emerging Liquid Glass action pill on hover.
 */
function FramelessTile({
  work,
  index,
  className,
  containInFrame = false,
  large = false,
  compactCaption = false,
  onOpen,
}: FramelessTileProps) {
  const thumb = work.poster || work.src;
  const delayMs = Math.min(index * 45, 240);

  return (
    <button
      type="button"
      onMouseMove={handleTileMouseMove}
      onClick={() => onOpen(work)}
      style={{ animationDelay: `${delayMs}ms` }}
      aria-label={`查看作品：${work.title}（${categoryLabelMap[work.category]}）`}
      className={cn(
        'gallery-tile animate-liquid-item group relative block w-full overflow-hidden rounded-[26px] sm:rounded-[30px] text-left cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]',
        className
      )}
    >
      {containInFrame ? (
        <>
          <img
            src={thumb}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45 saturate-150"
          />
          <img
            src={thumb}
            alt={work.title}
            loading="lazy"
            className="relative z-[1] w-full h-full object-contain p-5 sm:p-7 transition-transform duration-700 ease-expo-out group-hover:scale-[1.035]"
          />
        </>
      ) : (
        <img
          src={thumb}
          alt={work.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-[1.04]"
        />
      )}

      {/* Subtle Apple-style feather gradient strictly at bottom 36% */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-[2] bg-gradient-to-t from-black/82 via-black/32 to-transparent" />

      {/* Minimalist Liquid Glass play orb on videos and interactive 3D scenes */}
      {(work.type === 'video' || work.type === 'interactive') && (
        <span className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center">
          <span
            className={cn(
              'rounded-full liquid-orb flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-400 ease-expo-out',
              large ? 'w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem]' : 'w-12 h-12 sm:w-14 sm:h-14'
            )}
          >
            <Play size={large ? 24 : 18} className="ml-0.5 fill-white" />
          </span>
        </span>
      )}

      {work.type === 'interactive' && (
        <span className="pointer-events-none absolute top-4 right-4 z-[3] rounded-full px-3 py-1 text-[11px] font-medium bg-black/55 backdrop-blur-xl border border-white/25 text-white/95">
          3D 实时交互
        </span>
      )}

      {/* Frameless bottom typography + hover-emerging Liquid Glass action pill */}
      <div
        className={cn(
          'absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-3',
          large ? 'p-5 sm:p-7' : compactCaption ? 'p-4' : 'p-4 sm:p-5'
        )}
      >
        <div className="min-w-0">
          <div
            className={cn(
              'font-semibold tracking-[-0.02em] text-white truncate',
              large ? 'text-lg sm:text-2xl' : compactCaption ? 'text-sm' : 'text-[15px] sm:text-base'
            )}
          >
            {work.title}
          </div>
          {work.subtitle && !compactCaption && (
            <div className="mt-0.5 text-xs sm:text-[13px] text-white/70 truncate">
              {work.subtitle}
            </div>
          )}
        </div>

        <span
          aria-hidden="true"
          className="shrink-0 w-8 h-8 rounded-full bg-white/15 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-expo-out"
        >
          <ArrowUpRight size={14} />
        </span>
      </div>
    </button>
  );
}

/**
 * Apple.com-style Horizontal Showcase Rail with smooth Liquid Glass prev/next orb arrows.
 */
function HorizontalShowcaseRail({
  items,
  cardWidthClass,
  largePlay = false,
  onOpen,
  headerLeft,
  headerAction,
}: {
  items: WorkItem[];
  cardWidthClass: string;
  largePlay?: boolean;
  onOpen: (work: WorkItem) => void;
  headerLeft?: React.ReactNode;
  headerAction?: React.ReactNode;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncScrollState = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [items.length]);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 320);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {(headerLeft || headerAction) && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>{headerLeft}</div>
          <div className="flex items-center gap-2.5 self-start sm:self-end">
            {headerAction}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                disabled={!canPrev}
                aria-label="向左滚动作品"
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-[var(--ink-primary)] disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                disabled={!canNext}
                aria-label="向右滚动作品"
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-[var(--ink-primary)] disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        ref={railRef}
        onScroll={syncScrollState}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-6 px-6 scroll-px-6"
      >
        {items.map((work, index) => (
          <div key={work.id} className={cn('shrink-0 snap-start', cardWidthClass)}>
            <FramelessTile
              work={work}
              index={index}
              className="aspect-[16/9]"
              containInFrame={work.orientation === 'portrait'}
              large={largePlay}
              onOpen={onOpen}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ChapterHeading({
  category,
  count,
  showExploreAll,
  onExplore,
}: {
  category: WorkCategoryKey;
  count: number;
  showExploreAll?: boolean;
  onExplore?: () => void;
}) {
  const meta = chapterMeta[category];
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <div className="flex items-baseline gap-3">
          <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
            {categoryLabelMap[category]}
          </h3>
          <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
            {count}
          </span>
        </div>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[var(--ink-secondary)]">
          {meta.lead}{' '}
          <span className="text-[var(--ink-muted)]">{meta.sub}</span>
        </p>
      </div>

      {showExploreAll && onExplore && (
        <button
          type="button"
          onClick={onExplore}
          className="shrink-0 self-start sm:self-end inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] liquid-glass active:scale-95 transition-all cursor-pointer"
        >
          <span>查看专场</span>
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

/**
 * Chapter 1: 代码动画
 * - All view: Dramatic Apple Keynote Horizontal Cinema Rail (680px wide 16:9 screens)
 * - Dedicated view: 1 Hero Feature Screen + 2 Large Screens + 3 Balanced Screens
 */
function CodeAnimationSection({
  items,
  isOverview,
  onExplore,
  onOpen,
}: {
  items: WorkItem[];
  isOverview: boolean;
  onExplore?: () => void;
  onOpen: (work: WorkItem) => void;
}) {
  if (isOverview) {
    return (
      <HorizontalShowcaseRail
        items={items}
        cardWidthClass="w-[86vw] sm:w-[68vw] lg:w-[660px]"
        largePlay
        onOpen={onOpen}
        headerLeft={
          <div>
            <div className="flex items-baseline gap-3">
              <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
                代码动画
              </h3>
              <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                {items.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[var(--ink-secondary)]">
              {chapterMeta['code-animation'].lead}{' '}
              <span className="text-[var(--ink-muted)]">
                {chapterMeta['code-animation'].sub}
              </span>
            </p>
          </div>
        }
        headerAction={
          onExplore && (
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] liquid-glass active:scale-95 transition-all cursor-pointer"
            >
              <span>查看专场</span>
              <ChevronRight size={14} />
            </button>
          )
        }
      />
    );
  }

  const [lead, second, third, ...rest] = items;
  return (
    <div className="space-y-6">
      {lead && (
        <FramelessTile
          work={lead}
          index={0}
          className="aspect-[16/9] lg:aspect-[21/10]"
          large
          onOpen={onOpen}
        />
      )}
      {(second || third) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[second, third].filter(Boolean).map((work, i) => (
            <FramelessTile
              key={work!.id}
              work={work!}
              index={i + 1}
              className="aspect-[16/9]"
              large
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((work, i) => (
            <FramelessTile
              key={work.id}
              work={work}
              index={i + 3}
              className="aspect-[16/9]"
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Chapter 2: 视频动画
 * Signature Architectural Pairing:
 * - Left (8 cols): 16:9 widescreen lead film (复活黄家驹)
 * - Right (4 cols): True 9:16 vertical cinema pillar (游戏 AIGC 概念短片) — flush equal height!
 * - Below: Horizontal Filmstrip in overview, or crisp 4-column cinema grid in dedicated view.
 */
function VideoSection({
  items,
  isOverview,
  onExplore,
  onOpen,
}: {
  items: WorkItem[];
  isOverview: boolean;
  onExplore?: () => void;
  onOpen: (work: WorkItem) => void;
}) {
  const portraitLead = items.find((w) => w.orientation === 'portrait');
  const landscapeItems = items.filter((w) => w.id !== portraitLead?.id);
  const [heroFilm, ...filmstrip] = landscapeItems;

  return (
    <div className="space-y-6">
      {isOverview && (
        <ChapterHeading
          category="video"
          count={items.length}
          showExploreAll
          onExplore={onExplore}
        />
      )}

      {/* Signature 8+4 Widescreen + Vertical Cinema Pairing */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {heroFilm && (
          <div className={portraitLead ? 'lg:col-span-8' : 'lg:col-span-12'}>
            <FramelessTile
              work={heroFilm}
              index={0}
              className="aspect-[16/9] lg:aspect-auto lg:h-[470px]"
              large
              onOpen={onOpen}
            />
          </div>
        )}
        {portraitLead && (
          <div className="lg:col-span-4">
            <FramelessTile
              work={portraitLead}
              index={1}
              className="aspect-[9/14] sm:aspect-[3/4] lg:aspect-auto lg:h-[470px]"
              large
              onOpen={onOpen}
            />
          </div>
        )}
      </div>

      {/* Remaining video works */}
      {filmstrip.length > 0 &&
        (isOverview ? (
          <HorizontalShowcaseRail
            items={filmstrip}
            cardWidthClass="w-[78vw] sm:w-[46vw] lg:w-[360px]"
            onOpen={onOpen}
            headerLeft={
              <span className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">
                更多影像短片 · 左右滑动浏览
              </span>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filmstrip.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i + 2}
                className="aspect-[16/9]"
                compactCaption
                onOpen={onOpen}
              />
            ))}
          </div>
        ))}
    </div>
  );
}

/**
 * Chapter 3: 平面设计 — 5-Poster Floating Museum Wall (true 3:4 portrait frames, zero crop)
 */
function PosterWallSection({
  items,
  isOverview,
  onExplore,
  onOpen,
}: {
  items: WorkItem[];
  isOverview: boolean;
  onExplore?: () => void;
  onOpen: (work: WorkItem) => void;
}) {
  return (
    <div className="space-y-6">
      {isOverview && (
        <ChapterHeading
          category="image"
          count={items.length}
          showExploreAll
          onExplore={onExplore}
        />
      )}

      <div
        className={cn(
          'grid gap-4 sm:gap-5',
          isOverview
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
        )}
      >
        {items.map((work, i) => (
          <FramelessTile
            key={work.id}
            work={work}
            index={i}
            className="aspect-[3/4]"
            containInFrame={work.orientation === 'square'}
            compactCaption={isOverview}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Chapter 4: 三维作品 — Exact-Ratio Architectural Darkroom Bento
 * Row 1 (440px): 6-col sculpture-4 (1.19) + 3-col sculpture-123 (0.58) + 3-col sculpture-33 (0.53)
 * Row 2 (350px): 8-col sculpture-6 (1.75) + 4-col sculpture-2 (0.87)
 */
function SculptureBentoSection({
  items,
  isOverview,
  onExplore,
  onOpen,
}: {
  items: WorkItem[];
  isOverview: boolean;
  onExplore?: () => void;
  onOpen: (work: WorkItem) => void;
}) {
  const row1 = items.slice(0, 3);
  const row2 = items.slice(3, 5);
  const extra = items.slice(5);

  return (
    <div className="space-y-6">
      {isOverview && (
        <ChapterHeading
          category="3d"
          count={items.length}
          showExploreAll
          onExplore={onExplore}
        />
      )}

      <div className="space-y-5">
        {row1.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {row1.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i}
                large={i === 0}
                compactCaption={i > 0}
                className={
                  i === 0
                    ? 'sm:col-span-2 lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[440px]'
                    : 'lg:col-span-3 aspect-[3/4] lg:aspect-auto lg:h-[440px]'
                }
                onOpen={onOpen}
              />
            ))}
          </div>
        )}

        {row2.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {row2.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i + 3}
                large={i === 0}
                className={
                  i === 0
                    ? 'lg:col-span-8 aspect-[16/9] lg:aspect-auto lg:h-[360px]'
                    : 'lg:col-span-4 aspect-[4/4] lg:aspect-auto lg:h-[360px]'
                }
                onOpen={onOpen}
              />
            ))}
          </div>
        )}

        {extra.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {extra.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i + 5}
                className="aspect-[4/3]"
                onOpen={onOpen}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Chapter 5: 插画绘画 — Diptych (2 monumental 3:2 prints) + Triptych (3 balanced 3:2 prints)
 */
function IllustrationSection({
  items,
  isOverview,
  onExplore,
  onOpen,
}: {
  items: WorkItem[];
  isOverview: boolean;
  onExplore?: () => void;
  onOpen: (work: WorkItem) => void;
}) {
  const diptych = items.slice(0, 2);
  const triptych = items.slice(2);

  return (
    <div className="space-y-6">
      {isOverview && (
        <ChapterHeading
          category="illustration"
          count={items.length}
          showExploreAll
          onExplore={onExplore}
        />
      )}

      <div className="space-y-5">
        {diptych.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {diptych.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i}
                className="aspect-[3/2]"
                large
                onOpen={onOpen}
              />
            ))}
          </div>
        )}

        {triptych.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {triptych.map((work, i) => (
              <FramelessTile
                key={work.id}
                work={work}
                index={i + 2}
                className="aspect-[3/2]"
                onOpen={onOpen}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Portfolio({
  activeCategory,
  onCategoryChange,
  works,
  onOpenWork,
}: PortfolioProps) {
  const galleryWorks = useMemo(() => allWorks.filter((w) => !w.heroOnly), []);

  const tabOptions = useMemo(
    () =>
      workCategories.map((cat) => ({
        key: cat.key,
        label: cat.label,
        icon: categoryIconMap[cat.key],
        count:
          cat.key === 'all'
            ? galleryWorks.length
            : galleryWorks.filter((item) => item.category === cat.key).length,
      })),
    [galleryWorks]
  );

  const byCat = useMemo(
    () => ({
      'code-animation': galleryWorks.filter((w) => w.category === 'code-animation'),
      video: galleryWorks.filter((w) => w.category === 'video'),
      image: galleryWorks.filter((w) => w.category === 'image'),
      '3d': galleryWorks.filter((w) => w.category === '3d'),
      illustration: galleryWorks.filter((w) => w.category === 'illustration'),
    }),
    [galleryWorks]
  );

  const jumpToCategory = (cat: WorkCategoryKey) => {
    onCategoryChange(cat);
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 border-t border-[var(--glass-hairline)] scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        {/* Monumental Header + Sliding Liquid Glass Filter Dock */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-14">
          <div>
            <h2 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.035em] text-[var(--ink-primary)] text-balance">
              作品集
            </h2>
            <p className="mt-3 text-base text-[var(--ink-muted)] tabular-nums">
              {activeCategory === 'all'
                ? `五组策展展厅 · 共收录 ${galleryWorks.length} 件原创作品`
                : `${chapterMeta[activeCategory].lead} 共 ${works.length} 件`}
            </p>
          </div>

          <LiquidTabs
            options={tabOptions}
            activeKey={activeCategory}
            onChange={onCategoryChange}
            ariaLabel="作品分类筛选"
            className="self-start xl:self-auto"
          />
        </div>

        {/* Exhibition Content */}
        {activeCategory === 'all' ? (
          <div key="all-exhibitions" className="space-y-24">
            {byCat['code-animation'].length > 0 && (
              <CodeAnimationSection
                items={byCat['code-animation']}
                isOverview
                onExplore={() => jumpToCategory('code-animation')}
                onOpen={onOpenWork}
              />
            )}

            {byCat.video.length > 0 && (
              <div className="pt-16 border-t border-[var(--glass-hairline)]">
                <VideoSection
                  items={byCat.video}
                  isOverview
                  onExplore={() => jumpToCategory('video')}
                  onOpen={onOpenWork}
                />
              </div>
            )}

            {byCat.image.length > 0 && (
              <div className="pt-16 border-t border-[var(--glass-hairline)]">
                <PosterWallSection
                  items={byCat.image}
                  isOverview
                  onExplore={() => jumpToCategory('image')}
                  onOpen={onOpenWork}
                />
              </div>
            )}

            {byCat['3d'].length > 0 && (
              <div className="pt-16 border-t border-[var(--glass-hairline)]">
                <SculptureBentoSection
                  items={byCat['3d']}
                  isOverview
                  onExplore={() => jumpToCategory('3d')}
                  onOpen={onOpenWork}
                />
              </div>
            )}

            {byCat.illustration.length > 0 && (
              <div className="pt-16 border-t border-[var(--glass-hairline)]">
                <IllustrationSection
                  items={byCat.illustration}
                  isOverview
                  onExplore={() => jumpToCategory('illustration')}
                  onOpen={onOpenWork}
                />
              </div>
            )}
          </div>
        ) : (
          <div key={activeCategory}>
            {activeCategory === 'code-animation' && (
              <CodeAnimationSection items={works} isOverview={false} onOpen={onOpenWork} />
            )}
            {activeCategory === 'video' && (
              <VideoSection items={works} isOverview={false} onOpen={onOpenWork} />
            )}
            {activeCategory === 'image' && (
              <PosterWallSection items={works} isOverview={false} onOpen={onOpenWork} />
            )}
            {activeCategory === '3d' && (
              <SculptureBentoSection items={works} isOverview={false} onOpen={onOpenWork} />
            )}
            {activeCategory === 'illustration' && (
              <IllustrationSection items={works} isOverview={false} onOpen={onOpenWork} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
