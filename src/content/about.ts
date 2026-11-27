/**
 * “关于我”页面的配置。
 * 正文段落来自 src/content/blog/welcome.md（按 ## 标题拆分），
 * 这里只放 Markdown 表达不了的东西：段落映射、轮播卡片、专利与开源项目。
 */

export type Lang = "zh" | "en";
export type I18n = Record<Lang, string>;

export type AboutSection = {
  title: string;
  paragraphs: string[];
  bullets: string[];
  images: string[];
};

export type Patent = {
  number: string | null;
  title: I18n;
  status: I18n;
  role: I18n;
  /** 查询链接；没有专利号的不生成链接 */
  href: string | null;
};

export type PastCardConfig = {
  kind?: "patents" | "current";
  date?: string;
  title: I18n;
  body: I18n;
  /** 关联的博客 slug，卡片自动使用该文章的第一张图片 */
  postSlug?: string;
  /** 没有关联文章时的兜底图片 */
  image?: string;
  imageFit?: "cover" | "contain";
  link?: { href: string; label: I18n };
};

/** 专利公开文本查询页（国家知识产权局） */
const patentUrl = (number: string) =>
  `https://pss-system.cponline.cnipa.gov.cn/conventionalSearch?searchWord=${number}`;

export const patents: Patent[] = [
  {
    number: "CN116342849B",
    title: { zh: "在三维网格上生成牙模倒凹区域的方法", en: "Generating undercut regions on 3D dental meshes" },
    status: { zh: "已授权", en: "Granted" },
    role: { zh: "第一发明人", en: "First-named inventor" },
    href: patentUrl("CN116342849B"),
  },
  {
    number: "CN115861547B",
    title: { zh: "一种基于投影的模型表面样条线生成方法", en: "Projection-based spline generation on model surfaces" },
    status: { zh: "已授权", en: "Granted" },
    role: { zh: "第二发明人", en: "Second-named inventor" },
    href: patentUrl("CN115861547B"),
  },
  {
    number: "CN115661374B",
    title: { zh: "一种基于空间划分和模型体素化的快速检索方法", en: "Fast retrieval via spatial partitioning and voxelization" },
    status: { zh: "已授权", en: "Granted" },
    role: { zh: "第二发明人", en: "Second-named inventor" },
    href: patentUrl("CN115661374B"),
  },
  {
    number: "CN115797599B",
    title: { zh: "基于标注网格和Kennedy分类的基牙选择匹配方法", en: "Abutment matching with annotated meshes and Kennedy classification" },
    status: { zh: "已授权", en: "Granted" },
    role: { zh: "第一发明人", en: "First-named inventor" },
    href: patentUrl("CN115797599B"),
  },
  {
    number: "CN115826836A",
    title: { zh: "一种基于广度优先搜索的三维标注方法", en: "3D annotation based on breadth-first search" },
    status: { zh: "驳回", en: "Rejected" },
    role: { zh: "第二发明人", en: "Second-named inventor" },
    href: patentUrl("CN115826836A"),
  },
  {
    number: null,
    title: { zh: "一种基于光线追踪的数据标注方法（2024-12-26 提交）", en: "Ray-tracing based data annotation (filed 2024-12-26)" },
    status: { zh: "未知", en: "Pending" },
    role: { zh: "第一发明人", en: "First-named inventor" },
    href: null,
  },
];

export const openSourceProjects = [
  {
    repo: "Fermat_Cam_Path",
    title: { zh: "三维费马螺旋路径", en: "3D Fermat spiral paths" },
    body: {
      zh: "用一条连续路径覆盖三维网格，探索曲面精加工中的刀路规划。",
      en: "Covering a 3D mesh with a continuous path, exploring toolpath planning for surface finishing.",
    },
    image: "/images/projects/fermat-path.png",
    imageAlt: {
      zh: "三维模型表面上的连续费马螺旋路径",
      en: "Connected Fermat spiral paths on a 3D model",
    },
  },
  {
    repo: "MedVoxel_Slice",
    title: { zh: "体数据切片与可视化", en: "Volume slicing and visualization" },
    body: {
      zh: "用 VTK 将三维体数据与正交切片放在同一界面，支持沿 X、Y、Z 方向交互查看。",
      en: "A VTK demo bringing volume rendering and orthogonal slices into one interface, with interactive X, Y and Z slicing.",
    },
    image: "/images/projects/medical-slices.png",
    imageAlt: {
      zh: "体数据切片工具中的断层图与三维体绘制",
      en: "Cross-sectional views and volume rendering in the slicing tool",
    },
  },
  {
    repo: "Finite_Element_Display",
    title: { zh: "有限元模型抽壳", en: "Finite element shell extraction" },
    body: {
      zh: "从有限元数据提取模型外壳，也尝试了纱线模型的合并、拼接与阵列。",
      en: "Extracting shells from finite element data, with experiments in merging, splicing and arraying yarn models.",
    },
    image: "/images/projects/finite-elements.png",
    imageAlt: {
      zh: "有限元模型的表面网格、法向与单元选中效果",
      en: "Surface mesh, normals and a selected element in the finite element viewer",
    },
  },
] satisfies {
  repo: string;
  title: I18n;
  body: I18n;
  image: string;
  imageAlt: I18n;
}[];

export const aboutConfig = {
  name: { zh: "昱安", en: "Yu'an" } as I18n,
  email: "3051798796@qq.com",
  issue: { zh: "Issue No.01 — 个人档案", en: "Issue No.01 — Profile" } as I18n,
  title: { zh: "关于我", en: "About me" } as I18n,
  location: { zh: "北京", en: "Beijing" } as I18n,
  coordinate: "39°54′24″N 116°23′51″E",
  traits: [
    { zh: "独立开发者", en: "Indie developer" },
    { zh: "ENFP", en: "ENFP" },
    { zh: "狮子座", en: "Leo" },
  ] as I18n[],
  keywords: ["渲染 Rendering", "几何 Geometry", "图形 Graphics", "产品实现 Product", "AI", "开源 Open Source", "独立游戏 Indie Game"],
  github: "https://github.com/3dsfgs",
  /** welcome.md 里各段落标题与页面模块的对应关系 */
  sectionTitles: {
    zh: {
      intro: "独立开发者",
      now: "现在关注的内容",
      past: "一些过去的尝试",
      site: "关于这个网站",
      later: "之后",
    },
    en: {
      intro: "Independent Developer",
      now: "What I Am Exploring Now",
      past: "Some Past Experiments",
      site: "About This Website",
      later: "Going Forward",
    },
  },
  past: {
    note: {
      zh: "有些已经完成，有些还在迭代，也有一些留下了遗憾。这里记录它们走到的地方。",
      en: "Some are complete, some are still evolving, and others left a little regret. This is where they have reached.",
    } as I18n,
    cards: [
      {
        kind: "patents",
        title: { zh: "从技术方案到专利撰写", en: "From technical ideas to patent drafting" },
        body: {
          zh: "围绕三维网格、样条线建模与数据标注，多数专利的技术方案与申请文本由我独立完成，署名包括第一、第二发明人。",
          en: "Work on 3D meshes, spline modeling and data annotation. I independently developed the technical solutions and drafted the application text for most of these patents, listed as first- or second-named inventor.",
        },
        image: "/images/blogimages/welcome_xuanyao.jpg",
      },
      {
        date: "2026.06",
        title: { zh: "从零搭建这个网站", en: "Building this site" },
        body: {
          zh: "从古法 PPT 到个人主页，第一次把自己的内容放到网上。",
          en: "From old-school slides to a personal homepage — putting my work online for the first time.",
        },
        postSlug: "0611",
        link: { href: "/blog/0611", label: { zh: "阅读建站记录", en: "Read the story" } },
      },
      {
        date: "2026.07",
        title: { zh: "当迭代开始倒退", en: "When iteration goes backwards" },
        body: {
          zh: "一次游戏开发中的失控与回退，以及重新思考开发策略。",
          en: "Losing control during game development, rolling back, and rethinking strategy.",
        },
        postSlug: "0817",
        imageFit: "contain",
        link: { href: "/blog/0817", label: { zh: "阅读开发记录", en: "Read the notes" } },
      },
      {
        date: "2026.09",
        title: { zh: "第一款独立游戏", en: "My first indie game" },
        body: {
          zh: "一款偏女性向审美的都市剧情轻游戏，把一个想法慢慢做成了游戏。",
          en: "A light urban story game — turning an idea into something playable, slowly.",
        },
        postSlug: "0930",
        link: { href: "/blog/0930", label: { zh: "了解这款游戏", en: "About the game" } },
      },
      {
        kind: "current",
        date: "2026.10",
        title: { zh: "爱与关系探索", en: "Love and relationships" },
        body: {
          zh: "把关于依附、爱情故事和相处方式的学习，做成三个可以亲手探索的互动章节。",
          en: "Turning what I learn about attachment, love stories and relationships into three interactive chapters. A small project I continue to refine.",
        },
        image: "/images/love-explorer/companions.webp",
        link: {
          href: "/friendship_links/love",
          label: { zh: "进入爱与关系探索", en: "Explore love and relationships" },
        },
      },
      {
        date: "Next",
        title: { zh: "试玩版 · 筹备中", en: "Playable build · coming" },
        body: {
          zh: "正在完善稳定的下载 / 试玩方式，准备好之后会放在这里。",
          en: "Working on a stable way to download and play. It will land here when ready.",
        },
      },
    ] as PastCardConfig[],
  },
  elsewhere: [
    { href: "/blog", zh: "我写的东西", en: "Writings" },
    { href: "/friendship_links", zh: "友情链接", en: "Friends" },
    { href: "/ink", zh: "水墨", en: "Ink" },
    { href: "https://github.com/3dsfgs", zh: "开源项目", en: "GitHub" },
  ] as { href: string; zh: string; en: string }[],
};
