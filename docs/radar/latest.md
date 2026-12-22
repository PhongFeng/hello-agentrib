# AI Agent 前沿技术雷达（Tech Radar）

> 路线图版本：`v2026.Q4` · 最近更新：`2026-12-22` · [返回总目录](../../README.md) · [在线可视化雷达](https://agentrib.com/learn/#radar)

本文件由 [`scripts/update-radar.mjs`](../../scripts/update-radar.mjs) 与 GitHub Actions 每周自动追踪核心开源仓库 Releases 与官方技术博客生成，并以 Pull Request 方式提交审阅。

---

## 四象限技术判断

### ADOPT · 立即掌握

> 已成为 2026 年生产级 Agent 标配的主流范式与协议。

| 领域 | 技术 / 范式 | 核心判断 |
| :---: | :--- | :--- |
| `Harness` | **Agent Harness 工程外壳** (Agent Harness Engineering) | 围绕模型构建工具契约、沙箱隔离、权限门控、上下文压缩与轨迹回放。 |
| `Context` | **上下文工程与 Compaction** (Context Engineering & Compaction) | 用渐进式披露、前缀缓存与状态摘要替代“超长系统提示词”。 |
| `Protocol` | **MCP（模型上下文协议）** (MCP (Model Context Protocol)) | 连接模型与外部数据/工具的通用 USB-C 标准。 |
| `Packaging` | **模块化 Skills（SKILL.md）** (Modular Agent Skills (SKILL.md)) | 把垂类工作流与避坑经验打包为按需加载的技能包。 |
| `Eval` | **Eval 与 Trace 优先开发** (Eval & Trace-First Development) | 把每个线上 Bug 沉淀为回归考题，用指标而非手感迭代。 |

### TRIAL · 实战试点

> 生态快速成熟，适合在新项目中积极探索和验证。

| 领域 | 技术 / 范式 | 核心判断 |
| :---: | :--- | :--- |
| `Protocol` | **MCP Apps 交互组件** (MCP Apps (Interactive UI)) | 让工具不止返回纯文本，还能直接渲染可交互表单与可视化面板。 |
| `Protocol` | **A2A 跨智能体协议** (A2A (Agent-to-Agent Protocol)) | 通过 Agent Card 发现能力，实现跨框架、跨系统的安全协作。 |
| `Harness` | **本地常驻个人 Agent（OpenClaw 等）** (Local-First Personal Agents (OpenClaw)) | 跨消息渠道、本地优先、具备长期记忆与定时任务的个人助理形态。 |
| `GUI` | **浏览器与 Computer Use** (Browser & Computer-Use Agents) | 针对无 API 遗留系统的界面操控，配合域名白名单与人工接管围栏。 |

### ASSESS · 前沿追踪

> 代表下一代演进方向，保持关注并理解核心逻辑即可。

| 领域 | 技术 / 范式 | 核心判断 |
| :---: | :--- | :--- |
| `Model` | **多步强化学习（Agentic RL / GiGPO）** (Multi-Turn Agentic RL (GiGPO)) | 在长程工具调用任务中进行步骤级信用分配，直接强化模型规划能力。 |
| `Architecture` | **轨迹蒸馏与系统自进化** (Trace Distillation & Self-Evolution) | 从真实运行轨迹与失败复盘中自动沉淀新规则与可复用 Skills。 |
| `Embodied` | **VLA 端侧与具身智能网关** (VLA & Embodied Edge Agents) | 把 Agent 能力从屏幕延伸到智能硬件语音交互与物理设备控制。 |

### HOLD · 谨慎避坑

> 已被新范式替代或极易在生产环境翻车的旧套路。

| 领域 | 技术 / 范式 | 核心判断 |
| :---: | :--- | :--- |
| `Anti-Pattern` | **无护栏角色扮演多 Agent 群聊** (Unbounded Role-Play Multi-Agent Chats) | 大量无效寒暄、延迟飙升、状态失控，已逐步被结构化路由与图编排取代。 |
| `Anti-Pattern` | **万字全量堆砌系统提示词** (Monolithic Unpruned Mega-Prompts) | 引发上下文腐烂与指令冲突，应拆分为精简核心指令 + 按需 Skills。 |
| `Anti-Pattern` | **零评测靠手感上线的套壳 Demo** (Eval-Free Vibe-Checked Demos) | 模型微调或上游更新即悄悄劣化，缺乏可复现验收门禁无法落地。 |

---

## 最新追踪动态流

| 日期 | 标签 | 信源 | 动态摘要 |
| :---: | :---: | :--- | :--- |
| `2026-12-22` | `Harness` | **OpenAI Codex (GitHub)** | [OpenAI Codex 发布 rust-v0.180.0-alpha.22](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.22)<br/>Release 0.180.0-alpha.22 |
| `2026-12-21` | `Harness` | **Claude Code (GitHub)** | [Claude Code 发布 v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)<br/>What's changed Added Claude Opus 5.6 ( claude-opus-5-6 ), now the default Opus model on most plans and providers — 1M context, $4/$20 per Mtok Added Claude Son… |
| `2026-12-21` | `Harness` | **OpenClaw (GitHub)** | [OpenClaw 发布 openclaw 2026.12.18-beta.3](https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.3)<br/>2026.12.18-beta.3 Highlights When a model runs out of quota, a compatible fallback can continue from recorded tool results without repeating completed work or … |
| `2026-12-21` | `Ecosystem` | **Hugging Face Blog** | [From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck)<br/>From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano |
| `2026-12-18` | `Orchestration` | **LangGraph (GitHub)** | [LangGraph 发布 langgraph==1.3.5](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)<br/>Changes since 1.3.4 release(prebuilt): 1.2.0, langgraph 1.3.5 ( 10228 ) |
| `2026-12-18` | `Ecosystem` | **Hugging Face Blog** | [The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level](https://huggingface.co/blog/qwen4-harness-adapters)<br/>The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level |
| `2026-12-17` | `Ecosystem` | **Hugging Face Blog** | [Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness](https://huggingface.co/blog/mapping-evaluation-ecosystem)<br/>Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness |
| `2026-12-16` | `Framework` | **smolagents (GitHub)** | [smolagents 发布 v1.26.1](https://github.com/huggingface/smolagents/releases/tag/v1.26.1)<br/>Bug Fixes 🐛 Load tokenizer and processor from the same revision as the model by @albertvillanova in c20e3af1 Only upload files for file-type parameters in Too… |
| `2026-12-15` | `Architecture` | **Anthropic Engineering** | [核心基准：Building Effective Agents & Context Engineering 仍是首选起点](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)<br/>坚持“能用简单循环解决就别堆重型框架”，把精力放在工具说明书、上下文洁净度与验证闭环。 |
| `2026-12-10` | `Protocol` | **Model Context Protocol** | [MCP 与 Skills 分工定型：接口归协议，方法论归技能包](https://modelcontextprotocol.io/introduction)<br/>主流 Agent 宿主已普遍原生支持 MCP 工具接入与渐进式 SKILL.md 能力发现。 |
| `2026-12-08` | `GUI` | **browser-use (GitHub)** | [browser-use 发布 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12)<br/>Stealth browser infrastructure for AI agents. The action highlight is drawn with the DevTools overlay, not an element injected into the page: pages and their s… |
| `2026-12-05` | `Harness` | **Open-Source Ecosystem** | [Harness 工程成为焦点：Claude Code、Codex 与 OpenClaw 确立现代范式](https://github.com/anthropics/claude-code)<br/>沙箱隔离、权限门控（HITL）、上下文压缩与任务回放成为衡量 Agent 工程成熟度的硬指标。 |
| `2026-11-28` | `Protocol` | **A2A Protocol** | [A2A 规范持续推进跨智能体互操作与 Agent Card 能力声明](https://a2a-protocol.org/)<br/>为跨团队、跨异构框架的 Agent 协作建立统一的任务生命周期与流式回传标准。 |
| `2026-11-20` | `Eval` | **Production Engineering** | [评测先行：从线上 Trace 自动反哺 Golden Eval 回归集](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)<br/>每周通过 GitHub Actions 自动运行雷达更新与验收回归，确保学习路线与生产系统同步演进。 |
| `2026-07-28` | `Protocol` | **MCP Spec (GitHub)** | [MCP Spec 发布 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28)<br/>This release marks the stable release of the 2026-07-28 revision of the Model Context Protocol. The specification is available on the official Model Context Pr… |
