import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { categoryLabelMap, type WorkItem } from '@/data/works';

interface LightboxProps {
  work: WorkItem | null;
  works: WorkItem[];
  onClose: () => void;
  onSelect: (work: WorkItem) => void;
}

export default function Lightbox({ work, works, onClose, onSelect }: LightboxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentIndex = work ? works.findIndex((item) => item.id === work.id) : -1;
  const hasMultiple = works.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasMultiple) return;
    const prevIndex = (currentIndex - 1 + works.length) % works.length;
    onSelect(works[prevIndex]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIndex = (currentIndex + 1) % works.length;
    onSelect(works[nextIndex]);
  };

  useEffect(() => {
    if (work && work.type === 'video' && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [work]);

  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [work, currentIndex, works]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`作品预览：${work.title}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/88 backdrop-blur-3xl p-4 sm:p-8 animate-glass-reveal"
      onClick={onClose}
    >
      {/* Top floating Liquid Glass HUD bar */}
      <div
        className="w-full max-w-5xl mb-4 flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          key={work.id}
          className="animate-liquid-caption inline-flex items-center gap-3 rounded-full px-4 py-2 bg-white/12 backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] text-white min-w-0"
        >
          <span className="text-sm font-medium truncate">{work.title}</span>
          <span className="h-3.5 w-px bg-white/25 shrink-0" />
          <span className="text-xs text-sky-200/90 shrink-0">
            {categoryLabelMap[work.category]}
          </span>
          {currentIndex !== -1 && (
            <>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/25 shrink-0" />
              <span className="hidden sm:inline text-xs text-white/70 tabular-nums shrink-0">
                {currentIndex + 1} / {works.length}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {work.type === 'interactive' && (
            <a
              href={work.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="在新标签页全屏打开"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium liquid-orb text-white hover:scale-105 active:scale-95 transition-transform"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">新窗口全屏</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭预览"
            className="w-10 h-10 rounded-full liquid-orb text-white flex items-center justify-center hover:scale-105 active:scale-90 transition-transform duration-300 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main media stage — adapts naturally to both 16:9 horizontal and 9:16 portrait videos */}
      <div
        className="relative w-full max-w-5xl flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="上一件作品"
            className="hidden sm:flex absolute -left-2 md:-left-14 z-10 w-11 h-11 rounded-full liquid-orb text-white items-center justify-center hover:scale-105 active:scale-90 transition-transform duration-300 cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="w-full flex justify-center">
          <div
            key={work.id}
            className="animate-liquid-stage inline-block max-w-full rounded-[2rem] p-2.5 bg-white/10 backdrop-blur-2xl border border-white/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_30px_80px_-20px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {work.type === 'interactive' ? (
              <iframe
                key={work.id}
                src={work.src}
                title={work.title}
                className="block w-[90vw] max-w-[1060px] h-[68vh] sm:h-auto sm:aspect-[16/9] max-h-[78vh] rounded-[1.35rem] bg-[#14100d] border-0"
                allow="autoplay; fullscreen; pointer-lock"
                allowFullScreen
              />
            ) : work.type === 'video' ? (
              <video
                key={work.id}
                ref={videoRef}
                src={work.src}
                poster={work.poster}
                className={
                  work.orientation === 'portrait'
                    ? 'block mx-auto max-h-[75vh] w-auto max-w-full rounded-[1.35rem] bg-black'
                    : 'block w-full max-w-[960px] max-h-[75vh] aspect-video rounded-[1.35rem] bg-black object-contain'
                }
                controls
                playsInline
              />
            ) : (
              <img
                key={work.id}
                src={work.src}
                alt={work.title}
                className="block max-w-full max-h-[75vh] rounded-[1.35rem] object-contain bg-black/40"
              />
            )}
          </div>
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="下一件作品"
            className="hidden sm:flex absolute -right-2 md:-right-14 z-10 w-11 h-11 rounded-full liquid-orb text-white items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* Subtitle + mobile navigation */}
      <div
        className="mt-4 flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {work.subtitle && (
          <p className="text-xs sm:text-sm text-slate-300/90 text-center max-w-xl">
            {work.subtitle}
          </p>
        )}

        {hasMultiple && (
          <div className="sm:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="上一件作品"
              className="px-4 py-2 rounded-full liquid-orb text-white text-xs inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft size={14} />
              上一件
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="下一件作品"
              className="px-4 py-2 rounded-full liquid-orb text-white text-xs inline-flex items-center gap-1 cursor-pointer"
            >
              下一件
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
