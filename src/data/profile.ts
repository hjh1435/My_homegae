// 何俊昊的个人资料数据（前端展示用）
import {
  Brain,
  TrendingUp,
  Rocket,
  Dribbble,
  Footprints,
  Dumbbell,
  Music,
  Tv,
  BookOpen,
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export interface ProfileInfo {
  name: string;
  tagline: string;
  role: string;
  avatar: string;
  current: string[];
}

export const profile: ProfileInfo = {
  name: "何俊昊",
  tagline: "一个正在学习用 AI 做产品的计算机专业的毕业生",
  role: "AI 产品经理",
  avatar:
    "https://miaoda-image.cdn.bcebos.com/img/corpus/0a5dd86fb38747caa393927bb9942107.jpg",
  current: ["搭建自己的个人主页", "整理作品集"],
};

export interface SkillItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const skills: SkillItem[] = [
  {
    icon: Brain,
    title: "AI 产品",
    desc: "关注 AI 能力如何转化为真实可用的产品价值",
  },
  {
    icon: TrendingUp,
    title: "软件产品转化率",
    desc: "围绕用户路径与关键指标优化转化表现",
  },
  {
    icon: Rocket,
    title: "产品落地性",
    desc: "重视从想法到落地的完整链路与可执行性",
  },
];

export interface WorkItem {
  title: string;
  desc: string;
  tag: string;
}

export const works: WorkItem[] = [
  {
    title: "个人主页 & 数字分身",
    desc: "正在搭建的个人主页，集成可对话的数字分身，让访客像与本人交流一样了解我。",
    tag: "进行中",
  },
  {
    title: "作品集整理",
    desc: "系统沉淀过往在 AI 产品方向上的思考与实践，持续完善中。",
    tag: "整理中",
  },
];

export interface InterestItem {
  icon: LucideIcon;
  label: string;
}

export const interests: InterestItem[] = [
  { icon: Dribbble, label: "篮球" },
  { icon: Footprints, label: "跑步" },
  { icon: Dumbbell, label: "健身" },
  { icon: Music, label: "港乐" },
  { icon: Tv, label: "港剧" },
  { icon: BookOpen, label: "人文社科" },
];

export const signatureTrait = {
  icon: Sparkles,
  title: "想象力丰富",
  desc: "喜欢从人文社科的视角理解产品与人，让创意成为思考的起点。",
};

// 联系方式（占位数据，上线前替换）
export interface ContactItem {
  icon: LucideIcon;
  label: string;    // 类型：电话 / 邮箱 / 微信
  value: string;    // 实际显示内容（占位）
  href?: string;    // 可选，点击跳转（tel: / mailto:）
}

export const contacts: ContactItem[] = [
  {
    icon: Phone,
    label: "电话",
    value: "190-4283-7824",
    href: "tel:19042837824",
  },
  {
    icon: Mail,
    label: "邮箱",
    value: "2998431245@qq.com",
    href: "mailto:2998431245@qq.com",
  },
  {
    icon: MessageCircle,
    label: "微信",
    value: "swrfcbws007",
  },
];

// 数字分身高频问题快捷入口
export const quickQuestions: string[] = [
  "你有哪些 AI 产品方面的作品？",
  "你的技能有哪些？",
  "你的生活是如何的？",
];

// FAQ（与数字分身知识库事实一致）
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "你擅长什么工作？",
    answer:
      "我擅长 AI 产品的需求分析和投入产出比计算，长期关注 AI 大模型的发展趋势。平时也会做工作流搭建和 vibe coding 来构建可运行的 demo。",
  },
  {
    question: "你最近在做什么？",
    answer:
      "在做 AI 产品相关的工作流搭建和 vibe coding，具体包括 AI 电商客服工作流（物流查询、商品推荐、长期记忆系统）、eval 测评工作台、AI 数学错题本工作流等。",
  },
  {
    question: "你有完成的作品可以看吗？",
    answer:
      "作品集正在持续整理中，目前可以先聊聊我的数字分身——就是这个聊天区，它基于我的真实信息回答你的问题。",
  },
  {
    question: "平时除了工作你喜欢做什么？",
    answer:
      "热爱运动（篮球、跑步、健身），喜欢听港乐、看港剧，也爱研究人文社科类的知识，这些都会反过来滋养我对产品和人的理解。",
  },
];
