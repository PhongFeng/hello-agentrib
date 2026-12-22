# Stage 03：现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw

> **为什么同样的大模型，装上不同的 Harness 表现天差地别？** · 预计耗时：`35 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：大模型是 F1 赛车的发动机，Agent Harness 就是整车底盘、方向盘、刹车、防滚架和仪表盘——没有外壳，裸发动机根本上不了路。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/03-agent-harness-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/03-agent-harness-light.svg">
  <img alt="Stage 03 现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw" src="../../assets/diagrams/03-agent-harness-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. Harness 是包裹在模型外围的确定性工程外壳，负责：工具注册、权限门控、沙箱隔离、状态持久化、上下文压缩与轨迹回放。
2. Claude Code / Codex 类编码 Agent 强在“读写文件 + 跑终端测试 + 自我验证闭环”；OpenClaw 类个人 Agent 强在“常驻本地 + 跨渠道消息入口 + 长效记忆”。
3. 学懂 Harness 架构后，哪怕不手写底层代码，你也能准确评审任何 Agent 产品的靠谱程度。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart TB
  IN["用户指令 / 消息入口 (CLI · Web · IM)"] --> H
  subgraph H["Agent Harness 确定性外壳"]
    direction TB
    CTX["上下文管理 & Compaction"] --> LLM["模型大脑 (LLM)"]
    LLM --> GATE{"权限门控 / HITL 审批"}
    GATE -->|"低风险只读"| SBX["沙箱隔离执行<br/>文件 · 终端 · API"]
    GATE -->|"高风险写/删/外发"| ASK["人工确认弹窗"]
    ASK -->|"批准"| SBX
    SBX --> LOG["状态持久化 & Trace 黑匣子"]
    LOG --> CTX
  end
```

```text
收到任务 -> 载入项目规则文件(AGENTS.md / CLAUDE.md)
每当模型想调用工具:
    查权限表:
        只读动作(读文件/搜索) -> 自动放行
        高危动作(删文件/推代码/发消息) -> 暂停并弹出人工审批
    在隔离沙箱中执行 -> 记录完整 Trace 日志
    若测试失败 -> 自动把失败日志喂回模型继续修
```

> 🧪 **5 分钟零代码体验**：零代码体验：试玩「微模拟器 03：Harness 挂载与权限门控」，切换只读与高危操作，亲眼看 Harness 如何在危险动作前弹出人工确认门；再安装体验 Claude Code 或 OpenClaw 观察其工作流。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [Claude Code 与 OpenClaw 架构拆解及保姆级入门体验](https://search.bilibili.com/all?keyword=Claude%20Code%20OpenClaw%20%E6%95%99%E7%A8%8B%20%E6%9E%B6%E6%9E%84&order=click) | B 站高播精选 | 约 30–60 分钟 | 直观看懂现代 Agent 外壳如何管文件、跑命令、配权限、防误删并接管日常任务。 |
| **YouTube** | [Anthropic 工程团队亲授：如何与 Claude Code 协作开发](https://www.youtube.com/watch?v=Ghu6Od2nCuA) | Anthropic Engineering & Lex Fridman | 深度访谈 | 直接听 Claude Code 缔造者讲清 Harness 设计哲学、子任务委派与权限安全。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 全盘开启无确认自动执行，把宿主机高权限终端直接裸奔给模型 | ✅ 读写分层授权 + 敏感操作强制 HITL 人工确认 + 隔离沙箱限制爆炸半径 |
| ❌ 只盯着换最新模型，却完全忽略 Harness 的工具反馈和验证机制 | ✅ 优先打磨验证闭环（测试/断言/回放），好外壳能让中等模型跑出顶尖效果 |

---

## 5. 验收自测 Checklist

- [ ] 能说出 Agent Harness 负责的至少 4 个核心模块（如权限门控、沙箱、状态、压缩）
- [ ] 理解编码类 Harness（Claude Code/Codex）与个人常驻类（OpenClaw）的场景差异
- [ ] 在微模拟器 03 中触发并观察过一次高危命令的人工拦截

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
假设我要给自己的电脑做一个“自动整理下载文件夹和报销发票”的本地 Agent。请你用 Harness 的视角拷问我：必须设计哪几道权限红线和失败恢复机制？
```

### 延伸一手官方资料

- [Anthropic：Claude Code 官方文档](https://docs.anthropic.com/en/docs/claude-code/overview)
- [OpenAI：Codex 开源仓库](https://github.com/openai/codex)
- [OpenClaw：开源个人 Agent 平台](https://github.com/openclaw/openclaw)

---

[← 上一阶段：02 上下文工程与记忆：为什么聊久了 AI 会变笨？](stage-02.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：04 多智能体协作（Multi-Agent）：分工不是开群闲聊 →](stage-04.md)
