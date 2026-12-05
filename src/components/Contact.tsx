import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Check, Copy, ArrowUpRight } from 'lucide-react';

const contactDetails = [
  { key: 'email', icon: Mail, label: '邮箱', value: '2049132480@qq.com', copyable: true },
  { key: 'phone', icon: Phone, label: '电话', value: '19071422673', copyable: true },
  { key: 'school', icon: MapPin, label: '学校', value: '长江大学', copyable: false },
];

const socialPlatforms = [
  { name: 'GitHub', href: 'https://github.com/weghors/weghors.github.io' },
  { name: 'Bilibili', href: 'https://space.bilibili.com/352177295?spm_id_from=333.1007.0.0' },
  { name: '知乎', href: 'https://www.zhihu.com/people/xiao-ke-nai-ao' },
  {
    name: '抖音',
    href: 'https://www.douyin.com/user/MS4wLjABAAAAngXAqvWgU7mIpuuVFWBmQNsXHEGZeN-plCkQBwXPdhw?from_tab_name=main',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`作品集联系 · ${formData.name}`);
    const body = encodeURIComponent(
      `发件人：${formData.name}\n联系邮箱：${formData.email}\n\n留言内容：\n${formData.message}`
    );
    window.location.href = `mailto:2049132480@qq.com?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 border-t border-[var(--glass-hairline)] scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.035em] text-[var(--ink-primary)] text-balance">
            联系与合作
          </h2>
          <p className="mt-3 text-base text-[var(--ink-muted)] max-w-[48ch]">
            有代码动画、AI 视觉创作或数字媒体项目意向，欢迎直接联系。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="liquid-panel rounded-[28px] p-6 sm:p-7 space-y-3.5">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 bg-[var(--glass-subtle)] border border-[var(--glass-hairline)]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-white/10 border border-[var(--glass-hairline)] flex items-center justify-center text-[var(--ink-primary)] shrink-0">
                        <Icon size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs text-[var(--ink-muted)]">{item.label}</div>
                        <div className="text-sm font-medium text-[var(--ink-primary)] truncate tabular-nums">
                          {item.value}
                        </div>
                      </div>
                    </div>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.value)}
                        aria-label={`复制${item.label}`}
                        className="shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] bg-white/10 hover:bg-white/15 border border-[var(--glass-hairline)] active:scale-95 transition-all cursor-pointer"
                      >
                        {isCopied ? <Check size={13} /> : <Copy size={13} />}
                        <span>{isCopied ? '已复制' : '复制'}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="liquid-panel rounded-[28px] p-6 sm:p-7">
              <div className="text-xs font-medium text-[var(--ink-muted)] mb-4">社交平台</div>
              <div className="grid grid-cols-2 gap-3">
                {socialPlatforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] bg-[var(--glass-subtle)] hover:bg-white/10 border border-[var(--glass-hairline)] transition-all"
                  >
                    <span>{platform.name}</span>
                    <ArrowUpRight
                      size={15}
                      className="text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 liquid-panel rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
                  >
                    你的称呼
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="例如：林同学 / 某工作室"
                    className="liquid-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
                  >
                    联系邮箱
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="liquid-input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
                >
                  留言内容
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="简述项目想法、周期或合作方式..."
                  className="liquid-input resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[var(--ink-muted)]">
                {submittedNotice
                  ? '已调用默认邮件客户端准备发送；若未弹出可直接复制左侧邮箱。'
                  : '发送将唤起本地邮件客户端并自动填充内容。'}
              </p>

              <button type="submit" className="liquid-btn-primary shrink-0">
                <Send size={15} />
                <span>发送邮件</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
