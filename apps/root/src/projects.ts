import { BLOG_ORIGIN, postPath } from "@zrr-website/blog-posts";

export const projects = [
  {
    id: "spore",
    name: "Spore",
    href: "https://spore-lang.dev/zh/",
    question: ["重写函数时，", "什么必须", "不变", "？"],
    summary: "把程序、规格和证明写在一起的依赖类型语言。",
    intro: "用依赖类型把程序、规格和证明写在一起。",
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
    summary: "统一管理机器、访问权限和共享资源。",
    intro: "把机器、访问权限和共享资源放进同一份清单。",
    detail: ["给构建机取名 build。", "即使 IP 变了，", "也能按名字找到它。"],
    reading: {
      kind: "相关实践",
      title: "用 Incus 搭建个人主机",
      href: BLOG_ORIGIN + postPath("all-in-one", undefined),
    },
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
] as const;
