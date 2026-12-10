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
  portrait: "/images/ahoo-wang.jpg",
  role: { en: "Systems Architect & Open-source Builder", zh: "系统架构师与开源作者" },
  knowsAbout: [
    "Artificial Intelligence",
    "Agent Orchestration",
    "Distributed Systems",
    "Domain-Driven Design",
    "CQRS",
    "Event Sourcing",
    "Reactive Systems",
    "Kubernetes",
    "Java",
    "Kotlin",
    "TypeScript",
    "C#",
  ],
};

export const seo = {
  title: {
    en: "Ahoo Wang — Systems Architect & Open-source Builder",
    zh: "Ahoo Wang — 系统架构师与开源作者",
  },
  description: {
    en: "Ahoo Wang is a systems architect building AI agent platforms and distributed systems, and the author of open-source projects Wow, CosId and CoSky (DDD, CQRS, Event Sourcing).",
    zh: "Ahoo Wang，系统架构师，专注 AI 智能体编排与分布式系统，开源项目 Wow、CosId、CoSky 作者，长期实践 DDD、CQRS 与事件溯源。",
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
      en: "I design AI agent platforms and distributed systems, and I build the open-source infrastructure under them. I care not just that a system works, but why it works the way it does.",
      zh: "我设计 AI 智能体平台与分布式系统，也构建支撑它们的开源基础设施。我关心系统能否运行，更关心它为什么这样运行。",
    },
    focusLabel: { en: "Now", zh: "正在关注" },
    focus: {
      en: "Agent orchestration engines · Distributed systems · DDD & Event Sourcing",
      zh: "智能体编排引擎 · 分布式系统 · 领域驱动设计与事件溯源",
    },
    email: { en: "Email me", zh: "写信给我" },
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
      en: "Three projects, and the decisions behind them.",
      zh: "三个项目，以及它们背后的设计判断。",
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
          en: "Domain model as a service: write the aggregates, get the routes, contract, typed clients and read models.",
          zh: "领域模型即服务：只写聚合，即得路由、契约、类型化客户端与读模型。",
        },
      },
      {
        name: "CoSec",
        repo: "https://github.com/Ahoo-Wang/CoSec",
        docs: "https://cosec.ahoo.me",
        summary: {
          en: "Multi-tenant, non-blocking authorization for Spring: policy documents and roles, evaluated deny-first.",
          zh: "面向 Spring 的多租户非阻塞授权：策略文档与角色，拒绝优先。",
        },
      },
      {
        name: "wow-project-template",
        repo: "https://github.com/Ahoo-Wang/wow-project-template",
        summary: {
          en: "A Wow 10 service template for DDD, Event Sourcing and CQRS, ready to run, test and deploy.",
          zh: "按 Wow 10 最佳实践组织的 DDD、事件溯源与 CQRS 服务模板，开箱即可运行、测试、部署。",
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
          en: "Distributed ID generator whose uniqueness depends on no clock.",
          zh: "唯一性不依赖任何时钟的分布式 ID 生成器。",
        },
      },
      {
        name: "CoSky",
        repo: "https://github.com/Ahoo-Wang/CoSky",
        docs: "https://cosky.ahoo.me",
        summary: {
          en: "Configuration and service discovery on Redis, read from an in-process view.",
          zh: "基于 Redis 的配置中心与服务发现，读取走进程内视图。",
        },
      },
      {
        name: "Simba",
        repo: "https://github.com/Ahoo-Wang/Simba",
        docs: "https://simba.ahoo.me",
        summary: {
          en: "Leader election and distributed locks with fencing tokens, on the store you already run.",
          zh: "带 fencing token 的领导者选举与分布式锁，运行在你已有的存储之上。",
        },
      },
      {
        name: "CoCache",
        repo: "https://github.com/Ahoo-Wang/CoCache",
        docs: "https://cocache.ahoo.me",
        summary: {
          en: "Two-level coherent cache: local Caffeine in front of Redis, invalidated across instances.",
          zh: "两级一致性缓存：本地 Caffeine 加 Redis，跨实例同步失效。",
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
          en: "Agent Skills from my projects, synced every 6 hours and shipped as Claude Code and Codex plugins.",
          zh: "每 6 小时从各开源项目同步的 Agent Skills，以 Claude Code 与 Codex 插件分发。",
        },
      },
      {
        name: "fetcher",
        repo: "https://github.com/Ahoo-Wang/fetcher",
        docs: "https://fetcher.ahoo.me",
        summary: {
          en: "TypeScript HTTP client ecosystem on fetch, with LLM streaming, React and OpenAPI packages.",
          zh: "基于 fetch 的 TypeScript HTTP 客户端生态，提供 LLM 流式、React 与 OpenAPI 扩展包。",
        },
      },
      {
        name: "CoApi",
        repo: "https://github.com/Ahoo-Wang/CoApi",
        docs: "https://coapi.ahoo.me",
        summary: {
          en: "Zero-boilerplate Spring HTTP Interface clients, reactive or synchronous.",
          zh: "零样板的 Spring HTTP Interface 客户端，支持响应式与同步。",
        },
      },
      {
        name: "FluentAssert",
        repo: "https://github.com/Ahoo-Wang/FluentAssert",
        summary: {
          en: "Kotlin .assert() extensions for AssertJ: value.assert() instead of assertThat(value).",
          zh: "为 AssertJ 提供 Kotlin .assert() 扩展：用 value.assert() 代替 assertThat(value)。",
        },
      },
      {
        name: "elasticsearch-script-velocity",
        repo: "https://github.com/Ahoo-Wang/elasticsearch-script-velocity",
        summary: {
          en: "Apache Velocity as a language for Elasticsearch search templates.",
          zh: "让 Apache Velocity 成为 Elasticsearch 搜索模板语言。",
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
          en: "High-performance C# ORM with caching and read/write splitting.",
          zh: "支持缓存与读写分离的高性能 C# ORM。",
        },
      },
      {
        name: "SmartCode",
        repo: "https://github.com/dotnetcore/SmartCode",
        summary: {
          en: "Code generation platform driven by structured data sources.",
          zh: "由结构化数据源驱动的代码生成平台。",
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
  figures: ("spec" | "lease" | "bits" | "view")[];
  headline: Text;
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
    metrics: {
      items: [
        { value: "39,220/s", label: { en: "sustained writes · one node, PostgreSQL", zh: "持续写入 · 单节点，PostgreSQL" } },
        { value: "8,888/s", label: { en: "sustained saga chains · one node", zh: "持续 Saga 链 · 单节点" } },
        { value: "5.2–5.4×", label: { en: "Axon Framework 4 · saga-chain peak", zh: "Axon Framework 4 · Saga 链峰值" } },
      ],
      source: {
        en: "Wow performance guide · Apple M5 Max, 18 cores, JDK 25, p99 ≤ 200 ms",
        zh: "Wow 性能指南 · Apple M5 Max，18 核，JDK 25，p99 ≤ 200 ms",
      },
      href: "https://wow.ahoo.me/guide/performance",
    },
    problem: {
      en: "Complex business rules need traceable state changes and coordination across aggregates, and around them every service rewrites the same routes, persistence, retries and clients.",
      zh: "复杂业务规则需要可追溯的状态变化与跨聚合协作；而围绕它们，每个服务都在重复编写路由、持久化、重试与客户端。",
    },
    decision: {
      en: "Write only decisions: aggregates decide events, sagas derive commands, projections follow events, and the log is the bus. From one compiled Manifest, Wow derives an HTTP route per command, OpenAPI, a typed TypeScript client and a compatibility check, and behavior is verified with given → whenCommand → expect specifications.",
      zh: "只编写决策：聚合决定事件，Saga 派生命令，投影跟随事件，日志即总线。Wow 由编译生成的同一份 Manifest 推导出每个命令的 HTTP 路由、OpenAPI、类型化 TypeScript 客户端与兼容性检查，并以 given → whenCommand → expect 规范验证行为。",
    },
    tradeoff: {
      en: "Worth it where history and rules justify Event Sourcing: every event keeps its request id so a command sent twice is handled once, which costs 615 bytes per event in PostgreSQL against Axon's 462. Plain CRUD may not need it.",
      zh: "适用于业务规则与历史追溯足以支撑事件溯源成本的系统：每个事件都保留请求 ID，重复发送的命令只处理一次，代价是 PostgreSQL 中每个事件 615 字节（Axon 为 462）。简单 CRUD 未必需要。",
    },
    evidence: [
      { label: { en: "Examples & specs", zh: "示例与测试" }, href: "https://github.com/Ahoo-Wang/Wow/tree/main/examples" },
      { label: { en: "Quickstart", zh: "快速入门" }, href: "https://wow.ahoo.me/start/quickstart" },
      { label: "KaiCode’26 Excellent Award", href: "https://www.kaicode.org/2026.html" },
    ],
  },
  {
    project: "CosId",
    figures: ["lease", "bits"],
    headline: { en: "Unique IDs that trust no clock.", zh: "全局唯一，且不依赖任何时钟。" },
    metrics: {
      items: [
        { value: "406", label: { en: "ops/µs · segment IDs, Redis", zh: "ops/µs · 号段，Redis" } },
        { value: "401", label: { en: "ops/µs · segment IDs, ZooKeeper", zh: "ops/µs · 号段，ZooKeeper" } },
        { value: "348", label: { en: "ops/µs · segment IDs, MySQL", zh: "ops/µs · 号段，MySQL" } },
      ],
      source: {
        en: "CosId JMH benchmarks · end to end, 1 thread, step 10",
        zh: "CosId JMH 基准 · 端到端，单线程，step 10",
      },
      href: "https://cosid.ahoo.me/reference/performance/benchmark.html",
    },
    problem: {
      en: "Every replica needs IDs that never collide, yet time-based IDs usually trust that clocks are close, GC pauses are short and failovers are clean.",
      zh: "每个副本都需要永不冲突的 ID，而基于时间的 ID 往往默认时钟同步、GC 停顿短暂、故障切换干净。",
    },
    decision: {
      en: "A machine slot is leased as a time window: successive holders' windows never overlap, and the store keeps that rule in one atomic compare-and-set, so clock skew, GC pauses and failovers cost availability, never uniqueness. Segment IDs reserve ranges sized to a time budget and hand them out with one atomic add.",
      zh: "机器槽位以时间窗口的形式租用，前后持有者的窗口互不重叠，由存储以一次原子 CAS 维护。时钟偏差、GC 停顿与故障切换只影响可用性，不影响唯一性。号段模式按时间预算预留区间，热路径只有一次原子加法。",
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
        en: "CoSky 8.0.0-rc.3 · Apple M4 Pro, 14 cores, JDK 25, Redis 7.4",
        zh: "CoSky 8.0.0-rc.3 · Apple M4 Pro，14 核，JDK 25，Redis 7.4",
      },
      href: "https://cosky.ahoo.me/guide/performance",
    },
    problem: {
      en: "Services need discovery and shared configuration without another heavy cluster to operate.",
      zh: "服务需要注册发现与共享配置，又不想再运维一套沉重的集群。",
    },
    decision: {
      en: "A small stateless server sits in front of the Redis you already run. Each application keeps a local view that a Watch stream keeps current, so reading a Config or choosing an instance costs no network round trip; clients keep serving through outages and restart from a snapshot on disk. Every call is authenticated.",
      zh: "在已有的 Redis 之前放置一个小巧、无状态的服务端。每个应用保留一份由 Watch 流实时更新的本地视图，读取配置或选择实例都无需网络往返；服务端不可用时客户端继续服务，重启时从磁盘快照恢复。每次调用都经过鉴权。",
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
];

export const findProject = (name: string): Project => {
  const project = allProjects.find((p) => p.name === name);
  if (!project) throw new Error(`Unknown project "${name}"`);
  return project;
};
