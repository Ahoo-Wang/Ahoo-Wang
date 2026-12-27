// Every word on i.ahoo.me lives in this file. Pages only arrange it.
//
// A `Text` is either one string for every language, or one string per locale.

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export type Text = string | Record<Locale, string>;

export const t = (text: Text, locale: Locale): string => (typeof text === "string" ? text : text[locale]);

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; label: string }> = {
  en: { htmlLang: "en", ogLocale: "en_US", label: "EN" },
  zh: { htmlLang: "zh-CN", ogLocale: "zh_CN", label: "中文" },
};

// ---------------------------------------------------------------- identity

export const person = {
  name: "Ahoo Wang",
  handle: "Ahoo-Wang",
  email: "ahoowang@gmail.com",
  github: "https://github.com/Ahoo-Wang",
  skills: "https://skills.ahoo.me",
  portrait: "/images/ahoo-wang.jpg",
  role: { en: "Systems Architect & Open-source Builder", zh: "系统架构师与开源作者" },
  knowsAbout: [
    "Artificial Intelligence",
    "Agent Orchestration",
    "AI Agent Skills",
    "Distributed Systems",
    "Domain-Driven Design",
    "CQRS",
    "Event Sourcing",
    "Authorization",
    "Reactive Systems",
    "Kubernetes",
    "Kotlin",
    "Java",
    "TypeScript",
    "C#",
    "Python",
  ],
};

export const seo = {
  title: {
    en: "Ahoo Wang — Systems Architect & Open-source Builder",
    zh: "Ahoo Wang — 系统架构师与开源作者",
  },
  description: {
    en: "Ahoo Wang is a systems architect building AI agent platforms and distributed systems, and the author of Wow (KaiCode’26 Excellent Award), CosId, CoSky, CoSec and Ahoo Skills.",
    zh: "Ahoo Wang，系统架构师，专注 AI 智能体编排与分布式系统，开源项目 Wow（KaiCode’26 卓越奖）、CosId、CoSky、CoSec 与 Ahoo Skills 作者，长期实践 DDD、CQRS 与事件溯源。",
  },
};

/** Link-preview image per locale, rendered by scripts/og.mjs. */
export const ogImage = (locale: Locale) => `/images/og-${locale}.png`;

// ---------------------------------------------------------------- page copy

export const copy = {
  skip: { en: "Skip to content", zh: "跳至主要内容" },
  nav: { en: "Primary", zh: "主导航" },
  language: { en: "Language", zh: "语言" },
  sections: {
    work: { en: "Work", zh: "代表作品" },
    principles: { en: "Principles", zh: "工作方式" },
    projects: { en: "Open source", zh: "开源项目" },
    contact: { en: "Contact", zh: "联系" },
  },

  intro: {
    eyebrow: { en: "Systems architect · Open-source builder", zh: "系统架构师 · 开源作者" },
    thesis: { en: "Clear boundaries for complex systems.", zh: "让复杂系统，有清晰的边界。" },
    lede: {
      en: "I design AI agent platforms and distributed systems, and build the open-source infrastructure under them — from the KaiCode’26-awarded Wow 10 and the 2026 GA stack (CosId 5, CoSky 8, CoSec 8, CoCache 8, Simba 5) to 37 Agent Skills shipped as 11 plugins.",
      zh: "我设计 AI 智能体平台与分布式系统，也构建支撑它们的开源基础设施——从获 KaiCode’26 卓越奖的 Wow 10 与 2026 GA 基础设施（CosId 5、CoSky 8、CoSec 8、CoCache 8、Simba 5），到以 11 个插件分发的 37 项 Agent Skills。",
    },
    focusLabel: { en: "Now", zh: "正在关注" },
    focus: {
      en: "Agent orchestration & Agent Skills (11 plugins / 37 skills) · Distributed systems · DDD & Event Sourcing",
      zh: "智能体编排与 Agent Skills（11 个插件 / 37 项技能）· 分布式系统 · 领域驱动设计与事件溯源",
    },
    email: { en: "Email me", zh: "写信给我" },
    skills: { en: "Agent Skills", zh: "Agent Skills" },
  },

  stats: {
    projects: { en: "open-source projects", zh: "个开源项目" },
    stars: { en: "GitHub stars", zh: "GitHub Stars" },
    active: { en: "active in the last 30 days", zh: "近 30 天活跃" },
  },

  // The hero diagram: how a write flows through a Wow service.
  diagram: {
    title: { en: "Wow write path", zh: "Wow 写入链路" },
    description: {
      en: "A command arrives on its generated HTTP route and reaches an aggregate, which decides and appends events to the log. The log is the bus: projections, sagas and snapshots all follow it.",
      zh: "命令经由自动生成的 HTTP 路由到达聚合根，聚合根做出决策并把事件追加到日志。日志即总线：投影、Saga 与快照都从日志跟随事件。",
    },
  },

  work: {
    title: { en: "Selected work", zh: "代表作品" },
    lede: {
      en: "Four projects, and the decisions behind them.",
      zh: "四个项目，以及它们背后的设计判断。",
    },
    problem: { en: "Problem", zh: "问题" },
    decision: { en: "Decision", zh: "设计" },
    tradeoff: { en: "Trade-off", zh: "边界" },
    benchmark: { en: "Benchmark", zh: "基准" },
    source: { en: "Source", zh: "源码" },
    docs: { en: "Docs", zh: "文档" },
  },

  figures: {
    spec: {
      caption: { en: "The withdrawal spec from the Wow quickstart", zh: "摘自 Wow 快速入门的取款测试" },
      href: "https://github.com/Ahoo-Wang/Wow/blob/main/examples/quickstart/src/test/kotlin/me/ahoo/wow/example/quickstart/AccountSpec.kt",
    },
    lease: {
      title: { en: "Machine slot lease", zh: "机器槽位租约" },
      description: {
        en: "A holder may issue timestamp t on its slot only if floor < t ≤ ceiling. The next holder's floor is at least the previous holder's ceiling, so successive windows touch but never overlap. The lease store keeps that rule in one atomic compare-and-set per change, and every change of ownership raises the fence by one. Clocks only decide when a lease expires.",
        zh: "持有者只能在 floor < t ≤ ceiling 时于其槽位签发时间戳 t；下一位持有者的 floor 不小于上一位的 ceiling，因此前后窗口首尾相接、互不重叠。租约存储以每次变更一次原子 CAS 维护这条规则，每次易主 fence 加一。时钟只决定租约何时过期。",
      },
      holder: { en: "holder", zh: "持有者" },
      next: { en: "next holder", zh: "下一位" },
      rule: { en: "touch, never overlap", zh: "首尾相接，互不重叠" },
    },
    bits: {
      title: { en: "Default Snowflake layout", zh: "默认 Snowflake 位布局" },
      description: {
        en: "SNOWFLAKE_MS, the default layout: the sign bit stays 0, then a 41-bit millisecond timestamp (about 69 years), a 10-bit node that holds the leased slot (1,024 slots) and a 12-bit sequence (4,096 IDs per millisecond).",
        zh: "默认布局 SNOWFLAKE_MS：符号位恒为 0，其后是 41 位毫秒时间戳（约 69 年）、10 位节点号（即租得的槽位，共 1024 个）与 12 位序列号（每毫秒 4096 个 ID）。",
      },
      timestamp: { en: "≈ 69 years", zh: "约 69 年" },
      node: { en: "1,024 leased slots", zh: "1024 个租约槽位" },
      sequence: { en: "4,096 / ms", zh: "4096 / 毫秒" },
    },
    view: {
      title: { en: "CoSky read path", zh: "CoSky 读取链路" },
      description: {
        en: "Applications read Configs and choose instances from an in-process local view. A Watch stream from the CoSky server keeps that view current, and the server follows each namespace's log in Redis. Only writes leave the process.",
        zh: "应用从进程内的本地视图读取配置、选择实例；CoSky 服务端通过 Watch 流保持视图实时，服务端自身跟随 Redis 中每个命名空间的日志。只有写入才离开进程。",
      },
    },
    policy: {
      title: { en: "CoSec policy pipeline", zh: "CoSec 策略执行管道" },
      description: {
        en: "The Control Plane validates, simulates and shadow-tests schema: 2 policy documents, then compiles them into immutable snapshots in Redis and local L1 cache. On each request, a pure Kotlin typed AST engine evaluates the snapshot deny-first and fail-closed in under 2 microseconds, returning Allow, 403, 429 or 503.",
        zh: "控制面对 schema: 2 策略文档进行校验、模拟与线上影子测试，编译为不可变快照写入 Redis 与本地 L1 缓存。每次请求到来时，纯 Kotlin 类型化 AST 引擎在 2 微秒内按拒绝优先、故障闭环求值，返回 Allow、403、429 或 503。",
      },
    },
  },

  principles: {
    title: { en: "Start with the problem, then choose the tools.", zh: "从问题出发，而不是从工具出发。" },
    lede: {
      en: "I look for the structure behind a problem before choosing the design and technology to express it. Open source keeps those decisions inspectable, debatable and able to evolve.",
      zh: "我先读懂问题背后的结构，再决定用什么设计与技术去表达它。开源让这些判断可以被检验、被讨论、被继续改进。",
    },
    items: [
      {
        title: { en: "Make intent visible", zh: "让意图可见" },
        body: {
          en: "Start from the domain. Express business intent in explicit, testable models.",
          zh: "从领域出发，用显式、可测试的模型表达业务意图。",
        },
      },
      {
        title: { en: "Give change a boundary", zh: "给变化留出边界" },
        body: {
          en: "Make responsibilities and dependencies explicit, so the system can evolve without losing integrity.",
          zh: "把职责与依赖说清楚，让系统演进时仍然可理解、可验证。",
        },
      },
      {
        title: { en: "Let evidence lead", zh: "让证据支持判断" },
        body: {
          en: "Explain a design with code, tests and benchmarks — and state its costs and limits.",
          zh: "用代码、测试与基准说明设计，也明确它的成本与适用边界。",
        },
      },
    ],
  },

  projects: {
    title: { en: "Built in the open", zh: "在开放中构建" },
    lede: {
      en: "Different problems, one engineering mindset.",
      zh: "不同的问题，共同的工程追求。",
    },
    all: { en: "All repositories on GitHub", zh: "GitHub 上的全部仓库" },
    updated: { en: "last push", zh: "最近提交" },
  },

  contact: {
    title: { en: "Good questions deserve thoughtful conversations.", zh: "让好的问题，遇到认真的讨论。" },
    lede: {
      en: "Systems design, agent architecture, open source, or a hard engineering problem — I'd like to hear about it.",
      zh: "系统设计、智能体架构、开源实践，或一个棘手的工程问题——都欢迎来信。",
    },
  },

  notFound: {
    title: { en: "Page not found", zh: "页面不存在" },
    body: { en: "This page doesn't exist, or it has moved.", zh: "这个页面不存在，或已经移动。" },
    home: { en: "Go to the home page", zh: "返回首页" },
  },
};

// ---------------------------------------------------------------- projects

export type Project = {
  name: string;
  repo: string;
  docs?: string;
  hideRelease?: boolean;
  summary: Text;
};

export type Group = { title: Text; projects: Project[] };

export const projectGroups: Group[] = [
  {
    title: { en: "Architecture frameworks", zh: "架构框架" },
    projects: [
      {
        name: "Wow",
        repo: "https://github.com/Ahoo-Wang/Wow",
        docs: "https://wow.ahoo.me",
        summary: {
          en: "Domain model as a service (10 RC · KaiCode’26 Award): Kotlin aggregates compile to HTTP routes, OpenAPI, typed TS clients, workbenches and approval-gated AI tools.",
          zh: "领域模型即服务（10 RC · KaiCode’26 卓越奖）：Kotlin 聚合编译生成 HTTP 路由、OpenAPI、类型化 TS 客户端、交互式工作台与带审批闸门的 AI 工具。",
        },
      },
      {
        name: "CoSec",
        repo: "https://github.com/Ahoo-Wang/CoSec",
        docs: "https://cosec.ahoo.me",
        summary: {
          en: "CoSec 8 GA: schema: 2 typed-AST authorization policies, control-plane shadow testing, < 2 µs pipeline, plus @ahoo-wang/cosec-fetcher & cosec-react.",
          zh: "CoSec 8 GA：schema: 2 类型化 AST 授权策略、控制面影子测试、< 2 µs 执行管道，配套 @ahoo-wang/cosec-fetcher 与 cosec-react。",
        },
      },
      {
        name: "wow-project-template",
        repo: "https://github.com/Ahoo-Wang/wow-project-template",
        hideRelease: true,
        summary: {
          en: "Wow 10 service template with a Blog sample domain (Article, Review, ArticleReviewSaga), Manifest CI baseline check and CoSec gateway profile.",
          zh: "Wow 10 服务模板：内置博客示例领域（Article、Review、ArticleReviewSaga）、Manifest 基线检查与 CoSec 网关配置。",
        },
      },
    ],
  },
  {
    title: { en: "Distributed infrastructure", zh: "分布式基础设施" },
    projects: [
      {
        name: "CosId",
        repo: "https://github.com/Ahoo-Wang/CosId",
        docs: "https://cosid.ahoo.me",
        summary: {
          en: "CosId 5 GA: clock-independent slot-lease Snowflake, adaptive segment IDs (207–406 ops/µs) and storeless RFC 9562 UUIDv7.",
          zh: "CosId 5 GA：不依赖时钟的槽位租约 Snowflake、自适应号段（207–406 ops/µs）与无存储 RFC 9562 UUIDv7。",
        },
      },
      {
        name: "CoSky",
        repo: "https://github.com/Ahoo-Wang/CoSky",
        docs: "https://cosky.ahoo.me",
        summary: {
          en: "CoSky 8 GA: service discovery and configuration on Redis with 0-RTT in-process views, Watch streams, disk snapshots and RBAC.",
          zh: "CoSky 8 GA：基于 Redis 的服务发现与配置中心，支持 0-RTT 进程内视图、Watch 流、磁盘快照与 RBAC。",
        },
      },
      {
        name: "Simba",
        repo: "https://github.com/Ahoo-Wang/Simba",
        docs: "https://simba.ahoo.me",
        summary: {
          en: "Simba 5 GA: single-session leader election and fenced distributed locks on JDBC, Redis or ZooKeeper, with virtual-thread work and simba-coroutines.",
          zh: "Simba 5 GA：单进程单会话的领导者选举与带 fencing token 的分布式锁，支持虚拟线程调度、simba-coroutines 及 JDBC / Redis / ZK。",
        },
      },
      {
        name: "CoCache",
        repo: "https://github.com/Ahoo-Wang/CoCache",
        docs: "https://cocache.ahoo.me",
        summary: {
          en: "CoCache 8 GA: five role-safe cache/store types over Caffeine and Redis with lease-fenced L1 loads, atomic invalidation and @JoinCacheable.",
          zh: "CoCache 8 GA：基于 Caffeine 与 Redis 的五种角色安全缓存/存储类型，提供租约隔离的 L1 加载、原子失效与 @JoinCacheable。",
        },
      },
    ],
  },
  {
    title: { en: "Developer tools & agent skills", zh: "开发工具与智能体技能" },
    projects: [
      {
        name: "Ahoo Skills",
        repo: "https://github.com/Ahoo-Wang/skills",
        docs: "https://skills.ahoo.me",
        summary: {
          en: "11 plugins / 37 Agent Skills synced every 6 hours from Ahoo-Wang open-source projects for Claude Code, Codex and Antigravity.",
          zh: "每 6 小时从各开源项目同步的 11 个插件 / 37 项 Agent Skills，面向 Claude Code、Codex 与 Antigravity 分发。",
        },
      },
      {
        name: "fetcher",
        repo: "https://github.com/Ahoo-Wang/fetcher",
        docs: "https://fetcher.ahoo.me",
        summary: {
          en: "Fetcher 8 GA: clean 8-package TypeScript fetch ecosystem with SSE/LLM streaming, OpenAI client, React hooks, OpenAPI and Storage.",
          zh: "Fetcher 8 GA：精简的 8 包 TypeScript fetch 生态，覆盖 SSE/LLM 流式、OpenAI 客户端、React、OpenAPI 与 Storage。",
        },
      },
      {
        name: "CoApi",
        repo: "https://github.com/Ahoo-Wang/CoApi",
        docs: "https://coapi.ahoo.me",
        summary: {
          en: "CoApi 3 GA: zero-boilerplate Spring Boot 4 / Framework 7 HTTP Interface clients with auto reactive/sync mode, load balancing and proactive token refresh.",
          zh: "CoApi 3 GA：面向 Spring Boot 4 / Framework 7 的零样板 HTTP Interface 客户端，自动识别响应式与同步，内置负载均衡与令牌预刷新。",
        },
      },
      {
        name: "FluentAssert",
        repo: "https://github.com/Ahoo-Wang/FluentAssert",
        docs: "https://javadoc.io/doc/me.ahoo.test/fluent-assert-core",
        summary: {
          en: "FluentAssert 1 GA: Kotlin .assert() and assertThrownBy<T> extensions over AssertJ.",
          zh: "FluentAssert 1 GA：基于 AssertJ 的 Kotlin .assert() 与 assertThrownBy<T> 流畅断言扩展。",
        },
      },
      {
        name: "elasticsearch-script-velocity",
        repo: "https://github.com/Ahoo-Wang/elasticsearch-script-velocity",
        summary: {
          en: "Plugin 2.0 GA for Elasticsearch 9: Apache Velocity search templates with a safe-by-default JSON-escaped sandbox (~1.37M renders/s).",
          zh: "Elasticsearch 9 插件 2.0 GA：默认 JSON 转义与沙箱加固的 Apache Velocity 搜索模板引擎（约 137 万次渲染/秒）。",
        },
      },
    ],
  },
  {
    title: { en: ".NET", zh: ".NET" },
    projects: [
      {
        name: "SmartSql",
        repo: "https://github.com/dotnetcore/SmartSql",
        docs: "https://wiki.smartsql.net",
        summary: {
          en: "High-performance C# ORM with caching, read/write splitting and dynamic SQL mapping.",
          zh: "支持缓存、读写分离与动态 SQL 映射的高性能 C# ORM。",
        },
      },
      {
        name: "SmartCode",
        repo: "https://github.com/dotnetcore/SmartCode",
        summary: {
          en: "Template-driven .NET code generation platform built on structured data sources.",
          zh: "由结构化数据源驱动的模板化 .NET 代码生成平台。",
        },
      },
    ],
  },
];

export const allProjects = projectGroups.flatMap((group) => group.projects);

// ---------------------------------------------------------------- featured work

export type Metric = { value: string; label: Text };

export type CaseStudy = {
  project: string; // a name in `projectGroups`
  /** Technical figures that illustrate it, in order (see components/figures). */
  figures: ("spec" | "lease" | "bits" | "view" | "policy")[];
  headline: Text;
  award?: { label: Text; href: string };
  problem: Text;
  decision: Text;
  tradeoff: Text;
  /** Published benchmark results, quoted as-is with where they come from. */
  metrics?: { items: Metric[]; source: Text; href: string };
  evidence: { label: Text; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    project: "Wow",
    figures: ["spec"],
    headline: { en: "Domain model as a service.", zh: "领域模型即服务。" },
    award: {
      label: { en: "KaiCode’26 Excellent Award", zh: "KaiCode’26 卓越奖" },
      href: "https://www.kaicode.org/2026.html",
    },
    metrics: {
      items: [
        {
          value: "50,259/s",
          label: {
            en: "1-node PG 17 writes (p99 24.7 ms) · 17,485/s sagas (0 errors to c=4,096)",
            zh: "单节点 PG 17 写入（p99 24.7 ms）· 17,485/s Saga 链（c=4,096 零错误）",
          },
        },
        {
          value: "225,250/s",
          label: {
            en: "8-node upper bound (66,322/s sagas) · 81,136/s 3N LB (p99 63.2 ms)",
            zh: "8 节点分片上限（66,322/s Saga）· 3 节点 LB 81,136/s（p99 63.2 ms）",
          },
        },
        {
          value: "2.11–3.21×",
          label: {
            en: "vs Axon 4 writes (2.11–2.53×) & sagas (2.38–3.21×) · ≥6.17–6.50× hot account · −54% heap/op",
            zh: "对比 Axon 4：写入 2.11–2.53×、Saga 2.38–3.21×、热点账户 ≥6.17–6.50×、堆分配 −54%",
          },
        },
        {
          value: "0",
          label: {
            en: "timed-out saga waits on live SIGTERM (99.997–100% ok) · 1.2–1.4 s for 64 leases",
            zh: "SIGTERM 热切换 Saga 等待超时（99.997–100% 成功）· 1.2–1.4 s 重获 64 租约",
          },
        },
      ],
      source: {
        en: "Wow 10 RC · GCP C3 (Xeon 8481C), Local NVMe, PG 17 (synchronous_commit=on, fsync=on), Kafka, JDK 25",
        zh: "Wow 10 RC · GCP C3（Xeon 8481C）、本地 NVMe、PG 17（synchronous_commit=on, fsync=on）、Kafka、JDK 25",
      },
      href: "https://wow.ahoo.me/guide/performance",
    },
    problem: {
      en: "Complex business rules need traceable state changes and coordination across aggregates, and around them every service rewrites the same routes, persistence, retries, UI workbenches and agent tools.",
      zh: "复杂业务规则需要可追溯的状态变化与跨聚合协作；而围绕它们，每个服务都在重复编写路由、持久化、重试、工作台界面与智能体工具。",
    },
    decision: {
      en: "Write only decisions: aggregates decide events, sagas derive commands, projections follow events, and the log is the bus (single atomic append to PostgreSQL 17 or MongoDB 8, zero dual-write). From one KSP-compiled Manifest, Wow 10 derives HTTP routes, RFC 9457 errors, OpenAPI 3.1, typed TypeScript clients, interactive workbenches (wow-view-engine / Storybook), and approval-gated AI tools (@ahoo-wang/wow-ai-tools), verified with given → whenCommand → expect specs.",
      zh: "只编写决策：聚合决定事件，Saga 派生命令，投影跟随事件，日志即总线（单次原子追加至 PostgreSQL 17 或 MongoDB 8，无双写）。从 KSP 编译生成的同一份 Manifest，Wow 10 推导出 HTTP 路由、RFC 9457 错误、OpenAPI 3.1、类型化 TypeScript 客户端、交互式工作台（wow-view-engine / Storybook）及带审批闸门的 AI 工具（@ahoo-wang/wow-ai-tools），并以 given → whenCommand → expect 规范验证行为。",
    },
    tradeoff: {
      en: "Worth it where history and rules justify Event Sourcing: every event stores its request id so duplicate commands execute once, and Wow 10 is in release candidate (9.x GA stays maintained on v9). Plain CRUD rarely needs that machinery.",
      zh: "适用于业务规则与历史追溯足以支撑事件溯源成本的系统：每个事件都保留请求 ID，重复命令只执行一次；同时 Wow 10 当前处于候选发布阶段（v9 分支持续维护 9.x GA）。简单 CRUD 未必需要这套机制。",
    },
    evidence: [
      { label: { en: "Examples & specs", zh: "示例与测试" }, href: "https://github.com/Ahoo-Wang/Wow/tree/main/examples" },
      { label: { en: "Quickstart", zh: "快速入门" }, href: "https://wow.ahoo.me/start/quickstart" },
      { label: { en: "View Engine Storybook", zh: "View Engine Storybook" }, href: "https://wow.ahoo.me/storybook/" },
    ],
  },
  {
    project: "CosId",
    figures: ["lease", "bits"],
    headline: { en: "Unique IDs that trust no clock.", zh: "全局唯一，且不依赖任何时钟。" },
    metrics: {
      items: [
        {
          value: "406",
          label: { en: "ops/µs · segment IDs, Redis (2.15 in 4.1.1)", zh: "ops/µs · 号段，Redis（4.1.1 为 2.15）" },
        },
        {
          value: "401 / 348",
          label: { en: "ops/µs · ZooKeeper / MySQL (0.33 / 0.62 in 4.1.1)", zh: "ops/µs · ZooKeeper / MySQL（4.1.1 为 0.33 / 0.62）" },
        },
        {
          value: "207",
          label: { en: "ops/µs · segment IDs, MongoDB (6.52 in 4.1.1)", zh: "ops/µs · 号段，MongoDB（4.1.1 为 6.52）" },
        },
      ],
      source: {
        en: "CosId 5 GA (JMH release gate) · end to end, 1 thread, step 10",
        zh: "CosId 5 GA（JMH 发布门禁）· 端到端，单线程，step 10",
      },
      href: "https://cosid.ahoo.me/reference/performance/benchmark.html",
    },
    problem: {
      en: "Every replica needs IDs that never collide, yet time-based IDs usually trust that clocks are close, GC pauses are short and failovers are clean.",
      zh: "每个副本都需要永不冲突的 ID，而基于时间的 ID 往往默认时钟同步、GC 停顿短暂、故障切换干净。",
    },
    decision: {
      en: "CosId 5 unifies six strategies under CosIdRuntime — including Snowflake (SNOWFLAKE_MS), time-budgeted segment IDs, periodic segments, and storeless RFC 9562 UUIDv7. For Snowflake, a machine slot is leased as a non-overlapping time window enforced by one atomic compare-and-set in the store, so clock skew, GC pauses and failovers cost availability, never uniqueness.",
      zh: "CosId 5 通过 CosIdRuntime 统一六种发号策略——涵盖 Snowflake（SNOWFLAKE_MS）、按时间预算自适应的号段、周期号段以及无需存储的 RFC 9562 UUIDv7。Snowflake 的机器槽位以互不重叠的时间窗口租用，由存储以一次原子 CAS 维护：时钟偏差、GC 停顿与故障切换只影响可用性，不影响唯一性。",
    },
    tradeoff: {
      en: "Uniqueness is paid for in availability: a generator that loses its lease stops issuing rather than risk a duplicate, and a crashed instance's slot is free again only once its lease expires (30 s by default).",
      zh: "唯一性以可用性为代价：租约丢失时生成器宁可停止发号，也不冒重复的风险；实例崩溃后，其槽位要等租约过期（默认 30 秒）才能再次使用。",
    },
    evidence: [
      { label: { en: "Machine slot lease", zh: "机器槽位租约" }, href: "https://cosid.ahoo.me/guide/concepts/slot-lease.html" },
      {
        label: { en: "Design decisions", zh: "设计决策" },
        href: "https://github.com/Ahoo-Wang/CosId/blob/main/docs/architecture/README.md",
      },
    ],
  },
  {
    project: "CoSky",
    figures: ["view"],
    headline: { en: "Service governance without a heavy footprint.", zh: "不增加运维负担的服务治理。" },
    metrics: {
      items: [
        { value: "≈1,400M", label: { en: "Config reads/s · local view, ≈0 B each", zh: "次/秒读取配置 · 本地视图，≈0 B" } },
        { value: "3 ms", label: { en: "write p99 · ≈21,000 writes/s", zh: "写入 p99 · 约 21,000 次/秒" } },
        { value: "75–93 ms", label: { en: "propagation p99 · 5,000 connections", zh: "传播 p99 · 5,000 个连接" } },
      ],
      source: {
        en: "CoSky 8.0 GA (measured on 8.0.0-rc.3, same 8.0 architecture) · Apple M4 Pro, 14 cores, JDK 25, Redis 7.4",
        zh: "CoSky 8.0 GA（测于 8.0.0-rc.3，架构与 8.0 GA 一致）· Apple M4 Pro，14 核，JDK 25，Redis 7.4",
      },
      href: "https://cosky.ahoo.me/guide/performance",
    },
    problem: {
      en: "Services need discovery and shared configuration without another heavy cluster to operate.",
      zh: "服务需要注册发现与共享配置，又不想再运维一套沉重的集群。",
    },
    decision: {
      en: "CoSky 8 puts a small stateless gRPC/REST server and embedded Dashboard in front of the Redis you already run. Each application keeps a 0-RTT in-process local view updated over a Watch stream, restarts from disk snapshots when the server is unreachable, and enforces ServiceAccount tokens, OIDC and prefix-scoped RBAC on every call.",
      zh: "CoSky 8 在已有的 Redis 之前放置小巧、无状态的 gRPC/REST 服务端与内嵌控制台。每个应用保留由 Watch 流实时更新的 0-RTT 进程内本地视图，服务端不可用时仍可继续服务并从磁盘快照恢复，每次调用均受 ServiceAccount 令牌、OIDC 与前缀级 RBAC 保护。",
    },
    tradeoff: {
      en: "Reads from a local view can be slightly stale, and Redis replication is asynchronous, so a failover can lose recent writes. Where that matters, a consensus-based system is the better fit.",
      zh: "本地视图的读取可能略有延迟；Redis 复制是异步的，故障切换可能丢失最近的写入。对此敏感的场景，更适合基于共识的系统。",
    },
    evidence: [
      { label: { en: "Architecture", zh: "架构" }, href: "https://cosky.ahoo.me/guide/architecture" },
      { label: { en: "Service examples", zh: "服务示例" }, href: "https://github.com/Ahoo-Wang/CoSky/tree/main/examples" },
    ],
  },
  {
    project: "CoSec",
    figures: ["policy"],
    headline: { en: "Authorization as compiled data, not runtime scripts.", zh: "授权即编译后的数据，而非运行时脚本。" },
    metrics: {
      items: [
        { value: "< 2 µs", label: { en: "warm pipeline overhead · 3–5 KB alloc, 1 thread", zh: "热路径管道开销 · 3–5 KB 分配，单线程" } },
        { value: "3.64–6.01×", label: { en: "engine vs CoSec 7.x · 1.26–2.19× end-to-end", zh: "引擎提速（对比 7.x）· 端到端 1.26–2.19×" } },
        { value: "0", label: { en: "Spring / Reactor / I/O deps in policy engine core", zh: "策略引擎核心的 Spring / Reactor / I/O 依赖" } },
      ],
      source: {
        en: "CoSec 8 GA · Apple M4 (warm pipeline) & CI jmh-v7-v8 benchmark gate",
        zh: "CoSec 8 GA · Apple M4（热路径管道）与 CI jmh-v7-v8 基准门禁",
      },
      href: "https://cosec.ahoo.me/architecture/overview",
    },
    problem: {
      en: "Multi-tenant services accumulate scattered auth annotations and ad-hoc SpEL or OGNL rules that are hard to audit, unsafe to change in production, and duplicated across MVC, WebFlux and gateway tiers.",
      zh: "多租户服务往往充斥着散落的鉴权注解与临时拼接的 SpEL/OGNL 规则：难以审计、线上变更风险高，而且在 MVC、WebFlux 与网关之间重复实现。",
    },
    decision: {
      en: "CoSec 8 treats policies as data: platform, application and tenant schema: 2 JSON documents compile into immutable snapshots in Redis and L1 cache, evaluated deny-first and fail-closed (503 on indeterminate) by a typed AST engine written in pure Kotlin stdlib (zero Spring, Reactor or I/O dependencies). One coroutine pipeline serves WebFlux, Spring MVC and Spring Cloud Gateway; a control plane adds validation, simulation, live-traffic shadow testing and rollback, paired with dedicated TypeScript clients (@ahoo-wang/cosec-fetcher, @ahoo-wang/cosec-react).",
      zh: "CoSec 8 将策略视为数据：平台、应用与租户的 schema: 2 JSON 文档编译为不可变快照存于 Redis 与本地 L1 缓存，由纯 Kotlin 标准库编写的类型化 AST 引擎（零 Spring、Reactor 与 I/O 依赖）按拒绝优先、故障闭环（不确定即返回 503）求值。单一协程管道贯通 WebFlux、Spring MVC 与 Spring Cloud Gateway；控制面提供校验、模拟、线上流量影子测试与回滚，并配套独立的 TypeScript 客户端（@ahoo-wang/cosec-fetcher、@ahoo-wang/cosec-react）。",
    },
    tradeoff: {
      en: "Compiled immutable snapshots and a typed AST deliberately trade away arbitrary runtime scripting (SpEL/OGNL) for bounded latency, static validation and fail-closed predictability; custom logic must be expressed as explicit, registered extensions.",
      zh: "不可变编译快照与类型化 AST 刻意放弃任意运行时脚本（SpEL/OGNL），以换取可界定的延迟、静态校验与故障闭环的可预测性；定制逻辑必须通过显式注册的扩展来表达。",
    },
    evidence: [
      { label: { en: "Architecture", zh: "架构" }, href: "https://cosec.ahoo.me/architecture/overview" },
      { label: { en: "Policy language", zh: "策略语言" }, href: "https://cosec.ahoo.me/policies/language" },
      { label: { en: "Policy testing", zh: "策略测试" }, href: "https://cosec.ahoo.me/policies/testing" },
    ],
  },
];

export const findProject = (name: string): Project => {
  const project = allProjects.find((p) => p.name === name);
  if (!project) throw new Error(`Unknown project "${name}"`);
  return project;
};
