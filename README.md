## Hi there 👋

My name is Ahoo Wang. 🌐 **[i.ahoo.me](https://i.ahoo.me/)**

I'm a systems architect and open-source builder focused on **distributed systems architecture, DDD/CQRS/Event Sourcing, and AI agent orchestration** — designing clear boundaries for complex systems and building the infrastructure underneath them.

### 🚀 Current Highlights
- **Flagship — [Wow](https://github.com/Ahoo-Wang/Wow) 10 RC** (`v10.0.0-rc.32` · 9.x GA `v9.9.0` · **[KaiCode’26 Excellent Award](https://www.kaicode.org/2026.html)**): *Domain Model as a Service* for Kotlin & TypeScript — write the domain model once, and derive event-sourced APIs, OpenAPI contracts, rebuildable read models, typed clients, interactive workbenches, and AI tools from a single compiled Manifest.
- **2026 GA Infrastructure Generation** *(JDK 21+ / Kotlin 2.4 / Spring Boot 4.2)*: Coordinated GA releases across **CosId 5**, **CoSky 8**, **CoSec 8**, **CoCache 8**, **Simba 5**, **Fetcher 8**, **CoApi 3**, **FluentAssert 1**, and **elasticsearch-script-velocity 2.0**.
- **Agent Skills Hub — [Ahoo-Wang/skills](https://github.com/Ahoo-Wang/skills)** ([skills.ahoo.me](https://skills.ahoo.me/)): **11 plugins / 37 Agent Skills** synced every 6 hours for **Claude Code, Codex, and Antigravity**.

### 🧱 Core Technical Stack
- **Languages:** Kotlin, Java, TypeScript, C#, Python
- **Architecture:** Distributed Systems, Domain-Driven Design (DDD), CQRS, Event Sourcing, Event-Driven Architecture (EDA), AI Agent Orchestration
- **Infrastructure & Data:** Kubernetes, PostgreSQL, Redis, MongoDB, Kafka, Elasticsearch, BigData Ecosystems

### 📫 Let's Connect
- **Site:** [i.ahoo.me](https://i.ahoo.me/)
- **Email:** ahoowang@gmail.com
- Open to discussions on **agent orchestration, distributed systems design, DDD/Event Sourcing, and challenging engineering problems.**

---

![Ahoo-Wang's GitHub stats](https://github-readme-stats-eight-theta.vercel.app/api?username=Ahoo-Wang&show_icons=true&theme=radical)

---

## ✨ Featured Projects | 开源项目

### 🏗️ Architecture Frameworks | 架构框架
- **[Wow](https://github.com/Ahoo-Wang/Wow)** | [📖 Wiki](https://wow.ahoo.me/) *(10 RC `v10.0.0-rc.32` · 9.x GA `v9.9.0` · [KaiCode’26 Excellent Award](https://www.kaicode.org/2026.html))* — Domain Model as a Service for Kotlin & TypeScript: one compiled Manifest drives HTTP routes, OpenAPI, typed clients, interactive workbenches, rebuildable read models, and AI tools; up to 50k/s (1-node) and 225k/s (8-node) in GCP PostgreSQL 17 benchmarks. | 面向 Kotlin 与 TypeScript 的「领域模型即服务」框架：由同一份编译 Manifest 驱动 HTTP 路由、OpenAPI、类型化客户端、交互式工作台、可重建读模型与 AI 工具；GCP PostgreSQL 17 基准测试达单节点 50k/s、8 节点 225k/s。`Kotlin` `TypeScript` `DDD` `CQRS` `EventSourcing` `AI Tools`
- **[CoSec](https://github.com/Ahoo-Wang/CoSec)** | [📖 Wiki](https://cosec.ahoo.me/) *(8 GA `v8.1.2`)* — Multi-tenant, non-blocking authorization for Spring: `schema: 2` typed-AST policies (zero OGNL/SpEL), deny-first and fail-closed, control plane with simulation, live-traffic shadow testing, and rollback, `< 2 µs` pipeline overhead, plus `@ahoo-wang/cosec-fetcher` and `@ahoo-wang/cosec-react`. | 面向 Spring 的多租户非阻塞授权框架：`schema: 2` 类型化 AST 策略（零 OGNL/SpEL）、拒绝优先且故障关闭，内置支持模拟、实时流量影子测试与回滚的控制面、`< 2 µs` 管线开销，并提供 `@ahoo-wang/cosec-fetcher` 与 `@ahoo-wang/cosec-react`。`Kotlin` `Security` `RBAC` `Policy` `Gateway`
- **[wow-project-template](https://github.com/Ahoo-Wang/wow-project-template)** — Wow 10 Blog domain service template (`Article`, `Review`, `ArticleReviewSaga`) for DDD, Event Sourcing, and CQRS, serving as the reference layout and ecosystem version baseline. | 基于博客领域（`Article`、`Review`、`ArticleReviewSaga`）的 Wow 10 DDD、事件溯源与 CQRS 服务模板，同时作为生态版本基线参考。`Wow 10` `Template` `DDD` `CQRS`

### ⚙️ Distributed Infrastructure | 分布式基础设施
- **[CosId](https://github.com/Ahoo-Wang/CosId)** | [📖 Wiki](https://cosid.ahoo.me/) *(5 GA `v5.1.3`)* — Distributed ID generator whose uniqueness depends on no clock via non-overlapping machine slot leases; supports Snowflake, Segment, CosId80, and RFC 9562 `UUIDv7` at up to `406 ops/µs`. | 唯一性不依赖任何时钟的分布式 ID 生成器，通过互不重叠的机器槽位租约保障唯一性，支持 Snowflake、号段、CosId80 与 RFC 9562 `UUIDv7`，号段吞吐最高达 `406 ops/µs`。`Java` `Distributed ID` `Snowflake` `UUIDv7`
- **[CoSky](https://github.com/Ahoo-Wang/CoSky)** | [📖 Wiki](https://cosky.ahoo.me/) *(8 GA `v8.0.2`)* — Lightweight gRPC/REST server and embedded dashboard in front of Redis for service discovery and configuration, with 0-RTT in-process local views kept current via Watch streams and RBAC/OIDC auth. | 位于 Redis 之前的轻量 gRPC/REST 服务端与内置控制台，提供服务发现与配置中心，读取走 Watch 流实时同步的 0-RTT 进程内视图，支持 RBAC 与 OIDC 鉴权。`Kotlin` `Service Discovery` `Config` `Redis`
- **[Simba](https://github.com/Ahoo-Wang/Simba)** | [📖 Wiki](https://simba.ahoo.me/) *(5 GA `v5.1.0`)* — Leader election and distributed locks with fencing tokens on JDBC, Redis, or ZooKeeper with no extra server: single session per process, virtual-thread leader work, and `simba-coroutines`. | 基于 JDBC、Redis 或 ZooKeeper 的领导者选举与分布式锁（无需额外服务端）：单进程单会话、虚拟线程承载主节点任务、严格单调 fencing token，并提供 `simba-coroutines`。`Kotlin` `Distributed Lock` `Leader Election` `Virtual Threads`
- **[CoCache](https://github.com/Ahoo-Wang/CoCache)** | [📖 Wiki](https://cocache.ahoo.me/) *(8 GA `v8.3.1`)* — Two-level coherent cache (Caffeine + Redis/Valkey) with 5 role-safe types (`Cache`, `VersionedCache`, `Store`, `VersionedStore`, `SetStore`), lease-fenced L1 loads, single-script atomic invalidation, and `@JoinCacheable`. | 两级一致性缓存（Caffeine + Redis/Valkey），提供 5 种职责安全的抽象类型、租约栅栏 L1 回源、单脚本原子失效广播以及 `@JoinCacheable`。`Kotlin` `Cache` `Redis` `Caffeine`

### 🛠️ Developer Tools & Agent Skills | 开发工具与智能体技能
- **[Ahoo Skills](https://github.com/Ahoo-Wang/skills)** | [📖 Wiki](https://skills.ahoo.me/) — Central Agent Skills hub packaging **11 plugins / 37 Agent Skills**, synced every 6 hours for **Claude Code, Codex, and Antigravity**. | 开源生态 Agent Skills 聚合仓库，打包 **11 个插件 / 37 项 Agent Skills**，每 6 小时自动同步，支持 **Claude Code、Codex 与 Antigravity**。`Agent Skills` `Claude Code` `Codex` `Antigravity`
- **[fetcher](https://github.com/Ahoo-Wang/fetcher)** | [📖 Wiki](https://fetcher.ahoo.me/) *(8 GA `v8.1.0`)* — Clean 8-package TypeScript HTTP client ecosystem built on `fetch`: decorators, SSE/LLM streaming, OpenAI client, React hooks, OpenAPI types, storage, and eventbus. | 基于 `fetch` 的 8 包 TypeScript HTTP 客户端生态：装饰器服务、SSE/LLM 流式响应、OpenAI 客户端、React Hooks、OpenAPI 类型生成、存储与事件总线。`TypeScript` `HTTP Client` `LLM` `React` `OpenAPI`
- **[CoApi](https://github.com/Ahoo-Wang/CoApi)** | [📖 Wiki](https://coapi.ahoo.me/) *(3 GA `v3.1.2`)* — Zero-boilerplate Spring Boot 4 / Spring Framework 7 HTTP Interface auto-configuration with reactive/sync auto-detection, proactive token refresh, and client-side load balancing. | 面向 Spring Boot 4 / Spring Framework 7 的零样板 HTTP Interface 自动配置，支持响应式/同步自动识别、令牌过期前主动刷新与客户端负载均衡。`Kotlin` `Spring` `HTTP Interface`
- **[FluentAssert](https://github.com/Ahoo-Wang/FluentAssert)** | [📖 Javadoc](https://javadoc.io/doc/me.ahoo.test/fluent-assert-core) · [🔍 DeepWiki](https://deepwiki.com/Ahoo-Wang/FluentAssert) *(1 GA `v1.3.1`)* — Kotlin `.assert()` and reified `assertThrownBy<T>` extensions over AssertJ for concise, fluent test assertions. | 基于 AssertJ 的 Kotlin `.assert()` 与泛型实化 `assertThrownBy<T>` 扩展，让测试断言更简洁流畅。`Kotlin` `Testing` `AssertJ`
- **[elasticsearch-script-velocity](https://github.com/Ahoo-Wang/elasticsearch-script-velocity)** *(2.0 GA `v9.5.7-2.0.2`)* — Apache Velocity language plugin for Elasticsearch 9 search templates with a safe-by-default JSON-escaped sandbox (~1.37M renders/s). | 面向 Elasticsearch 9 的 Apache Velocity 搜索模板语言插件，内置默认 JSON 转义的安全沙箱（单线程约 137 万次渲染/秒）。`Java` `Elasticsearch` `Velocity`

### 🔷 .NET
- **[SmartSql](https://github.com/dotnetcore/SmartSql)** | [📖 Wiki](https://wiki.smartsql.net/) — High-performance C# / .NET ORM with multi-level caching and read/write splitting. | 支持多级缓存与读写分离的高性能 C# / .NET ORM 框架。`C#` `.NET` `ORM`
- **[SmartCode](https://github.com/dotnetcore/SmartCode)** — Code generation platform driven by structured data sources. | 由结构化数据源驱动的代码生成平台。`C#` `.NET` `CodeGen`
