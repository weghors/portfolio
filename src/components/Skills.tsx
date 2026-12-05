import { useState, useMemo, type MouseEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { creativeTools, toolCategories, type ToolCategoryKey } from '@/data/skills';
import LiquidTabs from '@/components/LiquidTabs';
import { cn } from '@/lib/utils';

const categoryLabel: Record<Exclude<ToolCategoryKey, 'all'>, string> = {
  agent: 'AI 代理',
  video: '视频生成',
  image: '图像创意',
  assistant: 'AI 模型',
  design: '三维设计',
};

const INITIAL_ALL_COUNT = 6;
const FEATURED_TOOL_ORDER = [
  'Antigravity',
  'Claude',
  'Muse',
  'Codex Agent',
  'Sora',
  'Three.js / WebGL',
];

function updatePointer(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<ToolCategoryKey>('all');
  const [isAllExpanded, setIsAllExpanded] = useState(false);

  const tabOptions = useMemo(
    () =>
      toolCategories.map((cat) => ({
        key: cat.key as ToolCategoryKey,
        label: cat.label,
        count:
          cat.key === 'all'
            ? creativeTools.length
            : creativeTools.filter((t) => t.category === cat.key).length,
      })),
    []
  );

  // In "all" view, keep the 6 core flagship tools in the top 2 rows so expanding appends cleanly below
  const orderedAllTools = useMemo(() => {
    const featured = FEATURED_TOOL_ORDER.map((name) =>
      creativeTools.find((t) => t.name === name)
    ).filter((t): t is (typeof creativeTools)[number] => Boolean(t));
    const rest = creativeTools.filter((t) => !FEATURED_TOOL_ORDER.includes(t.name));
    return [...featured, ...rest];
  }, []);

  const isAllTab = activeCategory === 'all';
  const displayedTools = isAllTab
    ? isAllExpanded
      ? orderedAllTools
      : orderedAllTools.slice(0, INITIAL_ALL_COUNT)
    : creativeTools.filter((tool) => tool.category === activeCategory);

  const remainingCount = orderedAllTools.length - INITIAL_ALL_COUNT;

  const handleCategoryChange = (next: ToolCategoryKey) => {
    setActiveCategory(next);
    if (next !== 'all') {
      setIsAllExpanded(false);
    }
  };

  return (
    <section
      id="skills"
      className="py-24 md:py-32 border-t border-[var(--glass-hairline)] scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.035em] text-[var(--ink-primary)] text-balance">
              工具与工作流
            </h2>
            <p className="mt-3 text-base text-[var(--ink-muted)] tabular-nums">
              覆盖 AI 代理、视频生成、图像创意与三维交互的 {creativeTools.length} 项常用工具
            </p>
          </div>

          <LiquidTabs<ToolCategoryKey>
            options={tabOptions}
            activeKey={activeCategory}
            onChange={handleCategoryChange}
            ariaLabel="工具分类筛选"
            className="self-start xl:self-auto"
          />
        </div>

        <div
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {displayedTools.map((tool, index) => {
            const staggerIndex =
              isAllTab && isAllExpanded && index >= INITIAL_ALL_COUNT
                ? index - INITIAL_ALL_COUNT
                : index;

            return (
              <div
                key={tool.name}
                onMouseMove={updatePointer}
                style={{ animationDelay: `${Math.min(staggerIndex * 30, 210)}ms` }}
                className="liquid-panel animate-liquid-item rounded-[24px] p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                      {tool.name}
                    </h3>
                    <span className="shrink-0 text-[11px] font-medium text-[var(--ink-muted)]">
                      {categoryLabel[tool.category]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                    {tool.role}
                  </p>
                </div>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {tool.workflow}
                </p>
              </div>
            );
          })}
        </div>

        {isAllTab && remainingCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setIsAllExpanded((prev) => !prev)}
              aria-expanded={isAllExpanded}
              className="liquid-btn-glass text-sm px-6 py-2.5"
            >
              <span>
                {isAllExpanded
                  ? '收起工具列表'
                  : `展开全部 ${orderedAllTools.length} 项工具`}
              </span>
              <ChevronDown
                size={16}
                className={cn(
                  'transition-transform duration-300 ease-expo-out',
                  isAllExpanded && 'rotate-180'
                )}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
