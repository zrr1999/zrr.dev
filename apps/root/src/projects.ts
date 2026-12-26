export const projects = [
  {
    id: "spore",
    name: "Spore",
    href: "https://spore-lang.dev/zh/",
    question: ["程序还没写完，", "能先", "验证", "什么？"],
    summary: "依赖类型编程语言",
    intro: "把程序和证明写在一起的依赖类型语言。",
    detail: [
      "先约定「结果比输入大一」，",
      "再写出函数，",
      "检查它是否满足约定。",
    ],
    reading: {
      kind: "延伸阅读",
      title: "在 Rust 里写解析器",
      slug: "rust-parsers-landscape",
    },
  },
  {
    id: "manifold",
    name: "Manifold",
    question: ["多台机器，", "怎样", "统一管理", "？"],
    summary: "统一管理机器、访问权限和共享资源。",
    intro: "把机器和共享资源放进同一份清单。",
    detail: ["给机器一个固定的名字，", "哪怕地址变了，", "也能认出它。"],
    reading: {
      kind: "相关实践",
      title: "用 Incus 搭建个人主机",
      slug: "all-in-one",
    },
  },
  {
    id: "volvox",
    name: "Volvox",
    question: ["计算图里，", "哪些节点能", "融合", "？"],
    summary: "研究深度学习计算图中的节点融合。",
    intro: "在深度学习框架里研究节点融合。",
    detail: [
      "多个分支共用一个结果时，",
      "就在分叉处停止融合，",
      "避免重复计算。",
    ],
    reading: {
      kind: "项目文章",
      title: "元胞与节点融合设计",
      slug: "volvox-cell-fusion",
    },
  },
] as const;
