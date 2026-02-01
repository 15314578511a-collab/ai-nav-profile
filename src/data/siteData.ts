export type ToolCategory = "Text" | "Image" | "Video" | "Efficiency";

export interface Tool {
  name: string;
  description: string;
  url: string;
  icon?: string;
  tags: string[];
  category: ToolCategory;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // 可以是 emoji 或者 lucide icon name
}

export interface UserProfile {
  name: string;
  avatar: string;
  bio: string;
  socialLinks: SocialLink[];
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  value: string;
  unit?: string;
}

export const userProfile: UserProfile = {
  name: "心中的美",
  avatar: "https://images.unsplash.com/photo-1565034946487-077786996e27?q=80&w=1000&auto=format&fit=crop",
  bio: "探索 AI 工具，提升工作效率。分享好用的 AI 产品和 Prompts。",
  socialLinks: [
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
  ]
};

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "AI 使用时长",
    description: "持续探索和体验前沿 AI 工具与产品",
    value: "3+",
    unit: "年"
  },
  {
    id: 2,
    title: "亲测 AI 工具",
    description: "亲自体验和筛选高质量 AI 工具",
    value: "50+",
    unit: "款"
  },
  {
    id: 3,
    title: "效率提升",
    description: "通过 AI 帮助自己和伙伴提升工作效率",
    value: "2x",
    unit: "效率"
  }
];

export interface Project {
  id: number;
  title: string;
  description: string;
  type: 'Product' | 'Video';
  coverUrl: string;
  linkUrl: string;
  stats?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "AI 个人知识库助手",
    description: "基于 RAG 技术构建的个人知识管理系统，支持多格式文档导入与智能问答。",
    type: "Product",
    coverUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=600&auto=format&fit=crop",
    linkUrl: "#",
    stats: "2k+ Stars"
  },
  {
    id: 2,
    title: "Stable Diffusion 入门教程",
    description: "零基础掌握 AI 绘画核心技巧，从环境搭建到模型微调的全流程教学视频。",
    type: "Video",
    coverUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop",
    linkUrl: "#",
    stats: "5w+ 播放"
  },
  {
    id: 3,
    title: "自动化周报生成器",
    description: "连接 Notion 与飞书，自动汇总工作内容并生成精美周报的效率工具。",
    type: "Product",
    coverUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    linkUrl: "#",
    stats: "500+ 用户"
  },
  {
    id: 4,
    title: "AI 时代的产品思维",
    description: "深度解析 AI 技术如何重构产品设计逻辑，分享 5 个实战案例。",
    type: "Video",
    coverUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop",
    linkUrl: "#",
    stats: "1.2w+ 点赞"
  }
];

export const toolsList: Tool[] = [
  {
    name: "ChatGPT",
    description: "最强大的 AI 对话助手，支持 GPT-4 模型。",
    url: "https://chat.openai.com",
    tags: ["对话", "写作"],
    icon: "🤖",
    category: "Text"
  },
  {
    name: "Midjourney",
    description: "目前效果最好的 AI 绘画工具，运行在 Discord 上。",
    url: "https://www.midjourney.com",
    tags: ["图像", "设计"],
    icon: "🎨",
    category: "Image"
  },
  {
    name: "Claude",
    description: "Anthropic 推出的 AI 助手，擅长长文本分析。",
    url: "https://claude.ai",
    tags: ["对话", "分析"],
    icon: "🧠",
    category: "Text"
  },
  {
    name: "Perplexity",
    description: "AI 驱动的搜索引擎，提供带引用的即时答案。",
    url: "https://www.perplexity.ai",
    tags: ["搜索", "研究"],
    icon: "🔍",
    category: "Efficiency"
  },
  {
    name: "Notion AI",
    description: "集成在 Notion 中的 AI 写作和整理助手。",
    url: "https://www.notion.so",
    tags: ["生产力", "笔记"],
    icon: "📝",
    category: "Efficiency"
  },
  {
    name: "Google Gemini",
    description: "Google 最新的多模态 AI 模型，整合了 Bard 的能力。",
    url: "https://gemini.google.com",
    tags: ["对话", "多模态"],
    icon: "✨",
    category: "Text"
  },
  {
    name: "豆包",
    description: "字节跳动推出的 AI 智能助手，日常对话好帮手。",
    url: "https://www.doubao.com",
    tags: ["对话", "助手"],
    icon: "🥟",
    category: "Text"
  },
  {
    name: "即梦 AI",
    description: "字节跳动旗下的 AI 绘画与视频生成平台。",
    url: "https://jimeng.jianying.com",
    tags: ["图像", "视频"],
    icon: "🖌️",
    category: "Image"
  },
  {
    name: "Coze (扣子)",
    description: "字节跳动推出的新一代 AI Bot 开发平台，无需编程即可创建 Bot。",
    url: "https://www.coze.cn",
    tags: ["Bot", "开发平台"],
    icon: "🧩",
    category: "Efficiency"
  },
  {
    name: "可灵 AI",
    description: "快手推出的视频生成大模型，生成效果逼真。",
    url: "https://kling.kuaishou.com",
    tags: ["视频", "短视频"],
    icon: "🎬",
    category: "Video"
  },
  {
    name: "剪映",
    description: "全能易用的视频剪辑工具，内置强大的 AI 剪辑功能。",
    url: "https://www.capcut.cn",
    tags: ["视频", "剪辑"],
    icon: "✂️",
    category: "Video"
  },
  {
    name: "LiblibAI (哩布哩布)",
    description: "国内领先的 AI 模型分享平台，海量国风与二次元模型。",
    url: "https://www.liblib.art",
    tags: ["图像", "国风", "模型"],
    icon: "🏮",
    category: "Image"
  },
  {
    name: "海螺 AI",
    description: "MiniMax 推出的通用人工智能助手，语音交互体验出色。",
    url: "https://hailuoai.com",
    tags: ["对话", "助手"],
    icon: "🐚",
    category: "Text"
  },
  {
    name: "Sora",
    description: "OpenAI 发布的文生视频模型，可生成长达一分钟的高清视频。",
    url: "https://openai.com/sora",
    tags: ["视频", "生成"],
    icon: "🎥",
    category: "Video"
  },
  {
    name: "Suno",
    description: "强大的 AI 音乐生成工具，人人都能创作专业级歌曲。",
    url: "https://suno.com",
    tags: ["音频", "音乐"],
    icon: "🎵",
    category: "Efficiency"
  },
  {
    name: "通义千问",
    description: "阿里巴巴推出的大语言模型，支持长文档阅读与分析。",
    url: "https://tongyi.aliyun.com",
    tags: ["对话", "写作"],
    icon: "💬",
    category: "Text"
  },
  {
    name: "腾讯元宝",
    description: "腾讯混元大模型驱动的 AI 助手，深度集成微信生态。",
    url: "https://yuanbao.tencent.com",
    tags: ["对话", "助手"],
    icon: "🪙",
    category: "Text"
  }
];
