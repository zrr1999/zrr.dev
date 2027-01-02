import { BLOG_ORIGIN, postPath } from "@zrr-website/blog-posts";

export interface ProjectReading {
  readonly kind: string;
  readonly title: string;
  readonly href: string;
}

export interface ProjectEntry {
  readonly id: "spore" | "manifold" | "volvox";
  readonly name: string;
  readonly href?: string;
  readonly question: readonly [string, string, string, string];
  readonly summary: string;
  readonly intro: string;
  readonly detail: readonly string[];
  readonly reading?: ProjectReading;
}

export const projects: readonly ProjectEntry[] = [
  {
    id: "spore",
    name: "Spore",
    href: "https://spore-lang.dev/zh/",
    question: ["重写函数时，", "什么必须", "不变", "？"],
    summary: "把程序、规格和证明写在同一套语法里的依值类型语言。",
    intro:
      "用依值类型把程序、规格和证明写在同一份文件里，留出类型洞交给协作者或 Agent 填实现。",
    detail: [
      "「孢」的三个字节分两次读，",
      "解码器的状态应和一次读完相同。",
      "返回类型写明等式，",
      "函数体给出证明。",
      "换了实现，编译器再验一遍。",
    ],
    reading: {
      kind: "证明示例",
      title: "一个「孢」字，分两次读",
      href: "https://github.com/spore-lang/spore/blob/main/README.zh-CN.md#一个孢字分两次读",
    },
  },
  {
    id: "manifold",
    name: "Manifold",
    question: ["多台机器，", "怎样", "统一管理", "？"],
    summary: "统一管理机器节点、空闲算力池与跨机智能体会话。",
    intro: "把分散的机器、实时算力与受控智能体收进同一个控制面。",
    detail: [
      "给构建机取名 build。",
      "即使换网变了 IP，",
      "也能按名字派发任务、随时在终端接管。",
    ],
  },
  {
    id: "volvox",
    name: "Volvox",
    question: ["计算图里，", "哪些节点能", "融合", "？"],
    summary: "研究深度学习计算图中的节点融合。",
    intro: "把相邻的逐元素运算合成一次遍历。",
    detail: [
      "先乘 2，再加 1，两步可以一起算。",
      "如果两条分支都要用这个结果，",
      "融合就停在分叉处。",
    ],
    reading: {
      kind: "项目文章",
      title: "元胞与节点融合设计",
      href: BLOG_ORIGIN + postPath("volvox-cell-fusion", undefined),
    },
  },
];
