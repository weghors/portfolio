const focusAreas = [
  '代码动画',
  '视频动画',
  '平面设计',
  '三维建模',
  '插画绘画',
  'AI 创意',
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 border-t border-[var(--glass-hairline)] scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Sculpted Dark Glass Artwork Portrait */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] overflow-hidden opacity-35 blur-[48px] saturate-150"
              >
                <img
                  src="/works/web/images/cg-1.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative liquid-glass rounded-[32px] p-2">
                <div className="relative overflow-hidden rounded-[24px] aspect-[4/4.4] bg-black">
                  <img
                    src="/works/web/images/cg-1.jpg"
                    alt="张良数字艺术代表作"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl p-4 bg-black/50 backdrop-blur-2xl border border-white/15">
                    <div className="text-base font-semibold tracking-[-0.015em] text-white">
                      张良
                    </div>
                    <div className="mt-0.5 text-xs text-white/70">
                      长江大学 · 数字媒体艺术专业
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quiet Apple-style editorial narrative */}
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.035em] text-[var(--ink-primary)] text-balance">
              关于我
            </h2>

            <p className="mt-6 text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-[var(--ink-primary)] max-w-[32ch]">
              让代码、影像与人工智能，成为克制而有温度的视觉语言。
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[var(--ink-secondary)] leading-[1.85] max-w-[58ch]">
              <p>
                我是张良，长江大学数字媒体艺术专业学生。长期探索人工智能与程序化视觉在艺术表达中的可能性，熟练结合 Antigravity、Claude、Muse、Codex、Sora、Veo 等前沿工具进行影像与交互实验。
              </p>
              <p>
                从 Three.js 立体纸艺动态短片、代码驱动 MV，到 AIGC 影像复原与三维雕塑，我致力于让创意以更立体、更流畅、更可感知的方式呈现。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] bg-[var(--glass-subtle)] border border-[var(--glass-hairline)]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
