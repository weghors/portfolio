import { useRef, useState, useLayoutEffect, useEffect, type ComponentType } from 'react';
import { cn } from '@/lib/utils';

export interface LiquidTabOption<T extends string> {
  key: T;
  label: string;
  count?: number;
  icon?: ComponentType<{ size?: string | number; className?: string }>;
}

interface LiquidTabsProps<T extends string> {
  options: LiquidTabOption<T>[];
  activeKey: T;
  onChange: (key: T) => void;
  ariaLabel: string;
  className?: string;
}

export default function LiquidTabs<T extends string>({
  options,
  activeKey,
  onChange,
  ariaLabel,
  className,
}: LiquidTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    ready: boolean;
  }>({ x: 0, y: 0, w: 0, h: 0, ready: false });

  const updateIndicator = () => {
    const activeEl = buttonRefs.current[activeKey];
    if (!activeEl) return;
    setIndicator({
      x: activeEl.offsetLeft,
      y: activeEl.offsetTop,
      w: activeEl.offsetWidth,
      h: activeEl.offsetHeight,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [activeKey, options.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => updateIndicator());
    ro.observe(container);
    window.addEventListener('resize', updateIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeKey]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'relative liquid-glass rounded-3xl sm:rounded-full p-1.5 inline-flex flex-wrap items-center gap-1',
        className
      )}
    >
      {/* Sliding Liquid Glass active pill */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-0 left-0 rounded-full liquid-tab-active z-0',
          indicator.ready ? 'opacity-100' : 'opacity-0'
        )}
        style={{
          width: indicator.w,
          height: indicator.h,
          transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
          transition: indicator.ready
            ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease'
            : 'none',
        }}
      />

      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = activeKey === opt.key;
        return (
          <button
            key={opt.key}
            ref={(el) => {
              buttonRefs.current[opt.key] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(opt.key)}
            className={cn(
              'relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 ease-expo-out active:scale-[0.97] cursor-pointer select-none',
              isActive
                ? 'text-white dark:text-slate-950'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            )}
          >
            {Icon && <Icon size={14} />}
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'tabular-nums text-[11px] transition-opacity duration-300',
                  isActive ? 'opacity-70' : 'text-[var(--ink-muted)]'
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
