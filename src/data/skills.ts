export type ToolCategoryKey = 'all' | 'agent' | 'video' | 'image' | 'assistant' | 'design';

export interface CreativeTool {
  name: string;
  category: Exclude<ToolCategoryKey, 'all'>;
  role: string;
  workflow: string;
}

export const toolCategories: { key: ToolCategoryKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'agent', label: 'AI 代理与编程' },
  { key: 'video', label: '视频生成' },
  { key: 'image', label: '图像与创意' },
  { key: 'assistant', label: 'AI 模型' },
  { key: 'design', label: '三维与设计' },
];

export const creativeTools: CreativeTool[] = [
  // AI 代理与编程
  {
    name: 'Antigravity',
    category: 'agent',
    role: 'Google AI 代理平台',
    workflow: '多智能体协作、代码动画生成与交互网页全流程搭建',
  },
  {
    name: 'Claude Code',
    category: 'agent',
    role: 'AI 编程代理',
    workflow: '复杂前端架构、创意交互实现与自动化工作流',
  },
  {
    name: 'Codex Agent',
    category: 'agent',
    role: 'OpenAI 编程代理',
    workflow: '多文件工程迭代、代码重构与自动化脚本开发',
  },
  {
    name: 'Cursor',
    category: 'agent',
    role: 'AI 原生 IDE',
    workflow: '快速原型实验、实时预览调试与组件精细打磨',
  },

  // 视频生成
  {
    name: 'Sora',
    category: 'video',
    role: 'AI 视频生成',
    workflow: '概念短片分镜、镜头调度与电影感动态影像实验',
  },
  {
    name: 'Veo',
    category: 'video',
    role: 'Google AI 视频',
    workflow: '高质感画面光影与高一致性动态素材创作',
  },
  {
    name: '可灵 / 即梦',
    category: 'video',
    role: 'AI 影像与动效',
    workflow: '中文叙事短片、图生视频与风格化动态延展',
  },
  {
    name: 'Runway',
    category: 'video',
    role: 'AI 影视后期',
    workflow: '镜头运动控制、画面重绘与动态特效合成',
  },

  // 图像与创意
  {
    name: 'Muse',
    category: 'image',
    role: 'AI 创意与视觉生成',
    workflow: '灵感概念推演、互动创意与风格化视觉探索',
  },
  {
    name: 'Midjourney',
    category: 'image',
    role: 'AI 图像创作',
    workflow: '色彩氛围定调、概念设定图与海报视觉原型',
  },
  {
    name: 'ComfyUI',
    category: 'image',
    role: '节点式 AIGC 管线',
    workflow: '精准构图控制、角色一致性与定制化出图流程',
  },

  // AI 模型
  {
    name: 'Claude',
    category: 'assistant',
    role: '创意与叙事模型',
    workflow: '分镜脚本打磨、策划方案推演与美学品控',
  },
  {
    name: 'Gemini',
    category: 'assistant',
    role: '多模态大模型',
    workflow: '视频图像跨模态理解、视觉评审与交互方案设计',
  },
  {
    name: 'DeepSeek',
    category: 'assistant',
    role: '深度推理模型',
    workflow: '复杂逻辑梳理、专题研究与创意结构发散',
  },

  // 三维与设计
  {
    name: 'Three.js / WebGL',
    category: 'design',
    role: '代码动画与 3D 交互',
    workflow: '立体纸艺场景、实时渲染与程序化动态 MV',
  },
  {
    name: 'After Effects',
    category: 'design',
    role: '动态图形与后期',
    workflow: '节奏剪辑包装、动态字体与影视视觉特效',
  },
  {
    name: 'Blender',
    category: 'design',
    role: '三维建模与渲染',
    workflow: '数字雕塑、材质光影表现与空间场景构建',
  },
  {
    name: 'Figma',
    category: 'design',
    role: 'UI/UX 设计系统',
    workflow: '液态玻璃视觉体系、网格排版与交互规范',
  },
];
