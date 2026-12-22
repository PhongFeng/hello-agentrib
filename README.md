<div align="center">

# Hello Agentrib · 零基础图解版 AI Agent 学习路线

**少文字 · 重图解 · 玩动画 · 看视频 · 讲清实现逻辑 · 指挥 AI 交付上线**

[![交互式学习站](https://img.shields.io/badge/交互式学习站-agentrib.com%2Flearn-C4410E?style=for-the-badge)](https://agentrib.com/learn/)
[![B站官方频道](https://img.shields.io/badge/B站原创频道-Agentrib-BE185D?style=for-the-badge)](https://space.bilibili.com/1652078084)
[![路线图版本](https://img.shields.io/badge/Roadmap-v2026.Q4-0D7F5C?style=for-the-badge)](docs/radar/latest.md)
[![llms.txt](https://img.shields.io/badge/AI_Ready-llms.txt-0369A1?style=for-the-badge)](llms.txt)

<p>
  面向 <strong>零基础与 AI 协作开发时代</strong> 打造的视觉化 AI Agent 学习路线。<br/>
  由单数据源 <code>data/*.json</code> 驱动，一次构建同步生成本仓库文档与 <a href="https://agentrib.com/learn/"><strong>agentrib.com/learn/</strong></a> 交互网站。
</p>

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/roadmap-overview-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/roadmap-overview-light.svg">
  <img alt="Hello Agentrib 全景学习路线图" src="assets/diagrams/roadmap-overview-light.svg" width="100%">
</picture>

---

## 30 秒找到你的入口

> 不想一口气读完？按当前目标直接切入：

| 你的定位 | 推荐学习方式 | 建议路径 | 预计投入 |
| :--- | :--- | :--- | :--- |
| **完全零基础入门** | 先看图、玩动画、看 B 站视频，按生活类比从 0 建立完整认知 | `S00` → `S01` → `S02` → `S05` → `S08` | 约 3–5 小时（碎片时间可看完） |
| **只看图解与动画懂原理** | 跳过繁琐代码细节，直接玩转 4 个微模拟器吃透所有核心架构 | `S01` → `S02` → `S03` → `S04` → `S05` | 约 45 分钟速通核心机制 |
| **想指挥 AI 做出靠谱项目** | 重点看 Harness、红黑避坑榜、Eval 验收，复制 Prompt 让 AI 帮你建 | `S03` → `S04` → `S06` → `S07` → `S08` | 约 1 周末跑通 1 个可上线项目 |

- 🌐 **最佳沉浸体验（推荐）**：直接打开 **[agentrib.com/learn/](https://agentrib.com/learn/)**，内置 **4 个可交互动画微模拟器**、一键勾选进度追踪、中英双语与纯白/纯黑双主题。
- 🎬 **偏爱看视频学习**：直达 **[Agentrib 官方 B 站频道](https://space.bilibili.com/1652078084)** 或按下方表格一键跳转各阶段 B 站 / YouTube 精选教程。
- 🤖 **让你的 AI 当私教**：将本仓库的 [`llms.txt`](llms.txt) 或 [`llms-full.txt`](llms-full.txt) 喂给 Claude / ChatGPT / Cursor，即可随时随堂抽查。

---

## 9 阶段图解学习总览

点击任意阶段标题进入**独立图解页**（每页含高清双主题架构图 + Mermaid 逻辑图 + 10 行心智伪代码 + 避坑红黑榜 + 验收清单 + AI 私教抽查 Prompt）：

| 阶段 | 专题图解页 | 一句话生活类比 | 视频精讲 | 交互动画 |
| :---: | :--- | :--- | :---: | :---: |
| **00** | [认识 Agent：什么时候该用、什么时候别用](docs/stages/stage-00.md) | Chatbot 是只动嘴的顾问，Workflow 是按固定清单干活的流水线，Agent 则是能自己查资料、点工具、看结果再决定下一步的实习生。 | [B站](https://space.bilibili.com/1652078084) · [YouTube](https://www.youtube.com/watch?v=EWvNQjAaOHw) | — |
| **01** | [Agent 的心跳：循环与工具调用（Tool Use）](docs/stages/stage-01.md) | 大模型本身像被关在玻璃房里的天才，Tool Schema 就是递进去的“点单表格”——填对格式，房外程序就帮它查天气、算账或改文件，再把结果递回玻璃房。 | [B站](https://search.bilibili.com/all?keyword=AI%20Agent%20Function%20Calling%20ReAct%20%E5%8E%9F%E7%90%86&order=click) · [YouTube](https://www.youtube.com/@anthropic-ai/search?query=agents) | [▶ 动画](https://agentrib.com/learn/#simulators) |
| **02** | [上下文工程与记忆：为什么聊久了 AI 会变笨？](docs/stages/stage-02.md) | Context 窗口是办公桌桌面（面积有限，堆满废纸就找不到重点），短期记忆是便签，长期记忆是带目录的档案柜（按需抽出，不用全摊桌上）。 | [B站](https://search.bilibili.com/all?keyword=Context%20Engineering%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B%20Agent%20Memory&order=click) · [YouTube](https://www.youtube.com/@aiDotEngineer/search?query=context%20engineering) | [▶ 动画](https://agentrib.com/learn/#simulators) |
| **03** | [现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw](docs/stages/stage-03.md) | 大模型是 F1 赛车的发动机，Agent Harness 就是整车底盘、方向盘、刹车、防滚架和仪表盘——没有外壳，裸发动机根本上不了路。 | [B站](https://search.bilibili.com/all?keyword=Claude%20Code%20OpenClaw%20%E6%95%99%E7%A8%8B%20%E6%9E%B6%E6%9E%84&order=click) · [YouTube](https://www.youtube.com/watch?v=Ghu6Od2nCuA) | [▶ 动画](https://agentrib.com/learn/#simulators) |
| **04** | [多智能体协作（Multi-Agent）：分工不是开群闲聊](docs/stages/stage-04.md) | 好的多智能体像医院分诊台（导诊分流 → 专科医生并行检查 → 主任汇总），坏的多智能体像拉 8 个人进微信群反复“好的收到辛苦了”。 | [B站](https://search.bilibili.com/all?keyword=Multi-Agent%20%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8D%8F%E4%BD%9C%20%E6%9E%B6%E6%9E%84&order=click) · [YouTube](https://www.youtube.com/@HungyiLeeNTU/search?query=Agent) | [▶ 动画](https://agentrib.com/learn/#simulators) |
| **05** | [协议与能力打包：MCP、Skills 与 A2A](docs/stages/stage-05.md) | MCP 是 AI 世界的 USB-C 通用接口（插上就能连数据库/飞书/GitHub）；Skills 是给员工的岗位 SOP 手册（教它怎么把活干漂亮）；A2A 是不同公司 Agent 之间互通的标准化外交邮件。 | [B站](https://search.bilibili.com/all?keyword=MCP%20%E5%8D%8F%E8%AE%AE%20Agent%20Skills%20%E5%8E%9F%E7%90%86&order=click) · [YouTube](https://www.youtube.com/watch?v=dyt-bhxrrbk) | [▶ 动画](https://agentrib.com/learn/#simulators) |
| **06** | [浏览器与电脑操控（Browser & Computer Use）](docs/stages/stage-06.md) | API 像走员工内部通道（快且稳），Browser/Computer Use 像雇一名操作员盯着屏幕点鼠标——万不得已才点屏幕，而且绝不能把支付密码直接交给它。 | [B站](https://search.bilibili.com/all?keyword=browser-use%20Computer%20Use%20Agent%20%E6%BC%94%E7%A4%BA&order=click) · [YouTube](https://www.youtube.com/@anthropic-ai/search?query=computer%20use) | — |
| **07** | [评测、追踪与安全：从 Demo 走向靠谱的关键](docs/stages/stage-07.md) | Trace 是飞机黑匣子（出事能回放每一秒），Eval 是驾照考题库（每次改动先过考卷再上路），Safety 是防诈骗防火墙（防网页藏暗指令拐跑 AI）。 | [B站](https://search.bilibili.com/all?keyword=AI%20Agent%20Eval%20%E8%AF%84%E6%B5%8B%20Prompt%20Injection%20%E5%AE%89%E5%85%A8&order=click) · [YouTube](https://www.youtube.com/@aiDotEngineer/search?query=evals) | — |
| **08** | [指挥 AI 交付上线：从架构蓝图到真实产品](docs/stages/stage-08.md) | 在 AI 编程时代，你不再是逐块搬砖的泥瓦匠，而是拿着施工蓝图和验收标准的建筑总师：讲清逻辑、划清红线、让 AI 施工、按清单验收。 | [B站](https://search.bilibili.com/all?keyword=AI%20Agent%20%E4%BB%8E0%E5%88%B01%20%E5%AE%9E%E6%88%98%20%E4%B8%8A%E7%BA%BF&order=click) | — |

---

## 4 个交互式逻辑微模拟器（免写代码直观看懂）

在 **[agentrib.com/learn/#simulators](https://agentrib.com/learn/#simulators)** 中可直接交互演练：

1. **微模拟器 01 · 循环与报错自救** — 切换“实习生类比”与“JSON 协议”双视角，看清参数报错如何触发自动纠错闭环。
2. **微模拟器 02 · 上下文压缩** — 亲手把 50k 网页塞进上下文看模型如何“变笨”，再一键 Compaction 压缩恢复专注。
3. **微模拟器 03 · Harness 权限门控** — 热插拔 MCP 工具与 Skills 手册，亲身触发高危删除/推送时的 HITL 人工审批拦截门。
4. **微模拟器 04 · 多智能体 4 拓扑** — 一键对比 Single / Router / Supervisor / Evaluator-Optimizer 与“反面教材自由群聊”的成本与可靠性。

---

## 6 级 AI 协作实战阶梯（讲清逻辑，指挥 AI 造出来）

> 不用从零手敲几百行样板代码——先看懂逻辑流，再用现成工具体验，最后复制下方“AI 构建蓝图 Prompt”交给 Claude Code / Cursor / Antigravity 生成并按清单验收！

<details open>
<summary><strong>点击展开 / 折叠 Level 1 ~ Level 6 逻辑蓝图总表</strong></summary>

<br/>

| 级别 | 实战项目 | 核心逻辑流 | 预计耗时 |
| :---: | :--- | :--- | :---: |
| **L1** | 智能计算与单位换算助手 | 接收自然语言算式 → 模型输出严格 JSON 参数 → 安全计算器执行并返回结果 → 格式错误时自动提示重试 | 入门 · 15 分钟 |
| **L2** | 带来源引用的联网调研助手 | 把宽泛问题拆成 2–3 个搜索词 → 只取前 5 条摘要筛选高相关页面 → 精简提取关键事实防 Context 撑爆 → 输出结构化简报 + 原始链接引用 | 入门 · 30 分钟 |
| **L3** | 个人文档问答助手（防幻觉版） | 把文档按章节切块并记下页码/文件名 → 先搜目录再取最相关的 3 个片段 → 仅基于片段作答并附原文定位 → 文档没写时明确回答“未找到依据” | 基础 · 40 分钟 |
| **L4** | 自动化变更审查助手（合同/文档/代码通用） | 读取两版文件差异（Diff） → 按安全/逻辑/边界规则逐条扫描 → 只输出高/中/低风险分级清单 → 给出具体修改建议与验证项 | 进阶 · 45 分钟 |
| **L5** | 带安全围栏的浏览器信息采集助手 | 打开白名单公开网页 → 读取 DOM 结构并翻页定位 → 遇登录/验证码立刻暂停提醒人工 → 导出清洗后的 CSV / Markdown 表格 | 进阶 · 60 分钟 |
| **L6** | 个人专属 Agent Harness（工具 + Skills + 护栏 + Eval） | 加载用户目标与可插拔 MCP/Skills → 运行循环并自动压缩超长上下文 → 高危写操作触发人工确认门控 → 落盘全链路 Trace 并跑通 10 道 Eval | 综合 · 1 周末 |

每个级别的**完整一键复制「指挥 AI 构建蓝图 Prompt」与可观察验收清单**均已内置在 [agentrib.com/learn/#projects](https://agentrib.com/learn/#projects) 与 [`data/projects.json`](data/projects.json)。

</details>

---

## 最新前沿技术雷达（每周自动更新）

> 本仓库通过 [`radar.yml`](.github/workflows/radar.yml) 每周一自动抓取 Claude Code、Codex、OpenClaw、MCP Spec、LangGraph、browser-use 与官方博客动态，并**自动提 PR** 供审阅合并。查看完整四象限雷达：[docs/radar/latest.md](docs/radar/latest.md)（最近更新：`2026-12-22`）。

- **2026-12-22** `Harness` — [OpenAI Codex 发布 rust-v0.180.0-alpha.22](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.22)（OpenAI Codex (GitHub)）
- **2026-12-21** `Harness` — [Claude Code 发布 v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)（Claude Code (GitHub)）
- **2026-12-21** `Harness` — [OpenClaw 发布 openclaw 2026.12.18-beta.3](https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.3)（OpenClaw (GitHub)）
- **2026-12-21** `Ecosystem` — [From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck)（Hugging Face Blog）
- **2026-12-18** `Orchestration` — [LangGraph 发布 langgraph==1.3.5](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)（LangGraph (GitHub)）

---

## 单数据源维护与本地预览（零 `npm` 依赖，Node v24 原生运行）

```bash
# 1. 修改 data/*.json 或 site-src/* 后，一键生成全部图解、README、分阶段文档、llms.txt 与静态站
node scripts/build.mjs

# 2. 本地启动预览服务器（默认 http://127.0.0.1:4173）
node scripts/serve.mjs

# 3. 手动预览本周前沿技术雷达抓取结果（不改文件）
node scripts/update-radar.mjs --dry-run

# 4. 将生成的学习站同步到 Agentrib 官网仓库（https://agentrib.com/learn/）
node scripts/sync-to-agentrib.mjs --target "D:/Github/Agentrib/learn"
```

---

## 关于与参与贡献

- 由 [Agentrib 工作室](https://agentrib.com/) 维护，视觉规范与双主题交互站遵循 Agentrib 设计体系。
- 欢迎提交 Issue / PR 补充优质 B 站与 YouTube 视频教程、图解案例或前沿技术雷达信源。
