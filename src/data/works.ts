/**
 * 作品集数据清单（统一维护入口）
 *
 * 后续增删作品只需要编辑下方 `works` 数组：
 * 1. 图片放 public/works/web/images/，视频放 public/works/web/videos/（封面放 public/works/web/posters/）
 * 2. 分类可选：'code-animation'（代码动画）| 'video'（视频动画）| 'image'（平面设计）| '3d'（三维作品）| 'illustration'（插画绘画）
 * 3. featured: true 的作品会自动进入首屏液态玻璃展示台
 * 4. orientation: 'portrait' 可标记竖屏作品，灯箱将自动按原始竖屏比例呈现
 */

export type WorkCategoryKey = 'code-animation' | 'video' | 'image' | '3d' | 'illustration';

export interface WorkItem {
  id: string;
  title: string;
  subtitle?: string;
  category: WorkCategoryKey;
  type: 'video' | 'image' | 'interactive';
  src: string;
  poster?: string;
  heroInteractiveUrl?: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  featured?: boolean;
  heroOnly?: boolean;
}

export const workCategories: { key: 'all' | WorkCategoryKey; label: string }[] = [
  { key: 'all', label: '全部作品' },
  { key: 'code-animation', label: '代码动画' },
  { key: 'video', label: '视频动画' },
  { key: 'image', label: '平面设计' },
  { key: '3d', label: '三维作品' },
  { key: 'illustration', label: '插画绘画' },
];

export const categoryLabelMap: Record<WorkCategoryKey, string> = {
  'code-animation': '代码动画',
  video: '视频动画',
  image: '平面设计',
  '3d': '三维作品',
  illustration: '插画绘画',
};

export const works: WorkItem[] = [
  // ── 代码动画（3D 实时交互 / 立体纸艺 / 程序化动态 MV） ──
  {
    id: 'wild-horizon',
    title: '旷野之风 · 3D 开放世界交互',
    subtitle: 'Three.js 自由滑翔、攀爬潜泳与动态昼夜光影',
    category: 'code-animation',
    type: 'interactive',
    src: '/works/web/interactive/wild-horizon/index.html',
    poster: '/works/web/posters/wild-horizon.jpg',
    heroInteractiveUrl: '/works/web/interactive/wild-horizon/index.html',
    featured: true,
    heroOnly: true,
  },
  {
    id: 'code-1',
    title: '小镇姑娘 · 3D 立体书 MV',
    subtitle: 'Three.js 立体纸艺动态音乐短片',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/town-girl-3d-popup.mp4',
    poster: '/works/web/posters/town-girl-3d-popup.jpg',
    heroInteractiveUrl: '/works/web/interactive/3d_mv_v2.html',
    featured: true,
  },
  {
    id: 'code-5',
    title: 'Tango · 动态 MV',
    subtitle: '黑白剧场手绘风格代码叙事动画',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/tango.mp4',
    poster: '/works/web/posters/tango.jpg',
  },
  {
    id: 'code-6',
    title: '回留 · 动态 MV',
    subtitle: '极简手账线条与节奏化动态抒情',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/huiliu.mp4',
    poster: '/works/web/posters/huiliu.jpg',
  },
  {
    id: 'code-2',
    title: '苏醒的村落 · 立体纸艺',
    subtitle: '程序化折纸村落微缩场景',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/waking-village.mp4',
    poster: '/works/web/posters/waking-village.jpg',
    featured: true,
  },
  {
    id: 'code-3',
    title: '小镇姑娘 · AI 立体书 MV',
    subtitle: '微距纸雕质感与动态镜头编排',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/town-girl-ai-popup.mp4',
    poster: '/works/web/posters/town-girl-ai-popup.jpg',
  },
  {
    id: 'code-4',
    title: '四级小站 · 立体纸艺',
    subtitle: '交互式纸艺铁道站台场景动画',
    category: 'code-animation',
    type: 'video',
    src: '/works/web/videos/cet4-station.mp4',
    poster: '/works/web/posters/cet4-station.jpg',
  },

  // ── 视频动画（AIGC 影像 / 剪辑 / 特效 / 动画） ──
  {
    id: 'video-1',
    title: '复活黄家驹',
    subtitle: 'AIGC 数字影像与人物复原实验',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/resurrection-wong-ka-kui.mp4',
    poster: '/works/web/posters/resurrection-wong-ka-kui.jpg',
    featured: true,
  },
  {
    id: 'video-6',
    title: '游戏 AIGC 概念短片',
    subtitle: '竖屏写实游戏场景动态演绎',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/game-aigc.mp4',
    poster: '/works/web/posters/game-aigc.jpg',
    orientation: 'portrait',
  },
  {
    id: 'video-7',
    title: '陷入情网的骑士',
    subtitle: '影视剪辑与节奏叙事长片',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/knight-in-love.mp4',
    poster: '/works/web/posters/knight-in-love.jpg',
  },
  {
    id: 'video-8',
    title: '纸人',
    subtitle: '氛围叙事短片创作',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/paper-figure.mp4',
    poster: '/works/web/posters/paper-figure.jpg',
  },
  {
    id: 'video-9',
    title: '海边 · 影像短片',
    subtitle: '海岸光影与青春氛围视觉',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/hb.mp4',
    poster: '/works/web/posters/hb.jpg',
  },
  {
    id: 'video-10',
    title: '山林 · 影像短片',
    subtitle: '自然溪谷质感与动态镜语',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/sl-1109.mp4',
    poster: '/works/web/posters/sl-1109.jpg',
  },
  {
    id: 'video-2',
    title: '动画',
    subtitle: '原创角色动态短片',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/a-liang.mp4',
    poster: '/works/web/posters/a-liang.jpg',
  },
  {
    id: 'video-3',
    title: '视觉科技',
    subtitle: '影视特效与动态合成',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/visual-effects.mp4',
    poster: '/works/web/posters/visual-effects.jpg',
  },
  {
    id: 'video-4',
    title: '艺术鉴赏',
    subtitle: '影像剪辑与视觉节奏编排',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/art-appreciation.mp4',
    poster: '/works/web/posters/art-appreciation.jpg',
  },
  {
    id: 'video-5',
    title: '栏目宣传片',
    subtitle: '动态包装与频道视觉呈现',
    category: 'video',
    type: 'video',
    src: '/works/web/videos/promo.mp4',
    poster: '/works/web/posters/promo.jpg',
  },

  // ── 平面设计 ──
  {
    id: 'image-1',
    title: '踏虎凿花',
    subtitle: '传统非遗视觉转译主视觉',
    category: 'image',
    type: 'image',
    src: '/works/web/images/tahu-zaohua-main.jpg',
    orientation: 'portrait',
  },
  {
    id: 'image-2',
    title: '频道 LOGO',
    subtitle: '品牌标志与图形识别系统',
    category: 'image',
    type: 'image',
    src: '/works/web/images/tv-logo.jpg',
    orientation: 'square',
  },
  {
    id: 'image-3',
    title: '踏虎凿花 · 延展',
    subtitle: '非遗纹样海报与版式应用',
    category: 'image',
    type: 'image',
    src: '/works/web/images/tahu-zaohua.jpg',
    orientation: 'portrait',
  },
  {
    id: 'image-4',
    title: '广告创意',
    subtitle: '商业视觉海报概念设计',
    category: 'image',
    type: 'image',
    src: '/works/web/images/ad-design.jpg',
    orientation: 'portrait',
  },
  {
    id: 'image-5',
    title: '光影配色',
    subtitle: '色彩情绪与光影构图实验',
    category: 'image',
    type: 'image',
    src: '/works/web/images/light-shadow-color.jpg',
    orientation: 'portrait',
  },

  // ── 三维作品 ──
  {
    id: '3d-1',
    title: '三维雕塑',
    subtitle: '数字雕刻与材质打光表现',
    category: '3d',
    type: 'image',
    src: '/works/web/images/sculpture-4.jpg',
    orientation: 'landscape',
  },
  {
    id: '3d-4',
    title: '雕塑作品',
    subtitle: '多视角立体形态构建',
    category: '3d',
    type: 'image',
    src: '/works/web/images/sculpture-123.jpg',
    orientation: 'portrait',
  },
  {
    id: '3d-5',
    title: '三维建模',
    subtitle: '硬表面与细节拓扑练习',
    category: '3d',
    type: 'image',
    src: '/works/web/images/sculpture-33.jpg',
    orientation: 'portrait',
  },
  {
    id: '3d-3',
    title: '三维设计',
    subtitle: '光影反射与曲面造型探索',
    category: '3d',
    type: 'image',
    src: '/works/web/images/sculpture-6.jpg',
    orientation: 'landscape',
  },
  {
    id: '3d-2',
    title: '三维作品',
    subtitle: '形体张力与空间结构研究',
    category: '3d',
    type: 'image',
    src: '/works/web/images/sculpture-2.jpg',
    orientation: 'square',
  },

  // ── 插画绘画 ──
  {
    id: 'illustration-1',
    title: 'CG 风景插画',
    subtitle: '数字厚涂与空间光氛塑造',
    category: 'illustration',
    type: 'image',
    src: '/works/web/images/cg-1.jpg',
  },
  {
    id: 'illustration-4',
    title: '动画场景设定',
    subtitle: '世界观美术与建筑透视设计',
    category: 'illustration',
    type: 'image',
    src: '/works/web/images/scene-design.jpg',
  },
  {
    id: 'illustration-2',
    title: 'CG 插画二',
    subtitle: '色彩氛围与场景概念绘制',
    category: 'illustration',
    type: 'image',
    src: '/works/web/images/cg-2.jpg',
  },
  {
    id: 'illustration-3',
    title: 'CG 插画三',
    subtitle: '光影叙事与数字笔触探索',
    category: 'illustration',
    type: 'image',
    src: '/works/web/images/cg-3.jpg',
  },
  {
    id: 'illustration-5',
    title: '风景手绘',
    subtitle: '手绘肌理与自然色调表现',
    category: 'illustration',
    type: 'image',
    src: '/works/web/images/landscape.jpg',
  },
];
