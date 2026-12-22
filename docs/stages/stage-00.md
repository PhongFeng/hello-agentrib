# Stage 00：认识 Agent：什么时候该用、什么时候别用

> **先分清聊天机器人、固定工作流与自主智能体的边界** · 预计耗时：`20 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：Chatbot 是只动嘴的顾问，Workflow 是按固定清单干活的流水线，Agent 则是能自己查资料、点工具、看结果再决定下一步的实习生。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/00-spectrum-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/00-spectrum-light.svg">
  <img alt="Stage 00 认识 Agent：什么时候该用、什么时候别用" src="../../assets/diagrams/00-spectrum-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. 判断标准很简单：步骤能否提前写死？能写死用普通脚本或 Workflow，需要临场应变才用 Agent。
2. Agent 的本质只有三件套：大模型大脑 + 外部工具 + 持续循环（观察 → 思考 → 行动）。
3. 越早知道“什么时候不该用 Agent”，越不容易做出昂贵又爱翻车的 Demo。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart LR
  Q["任务步骤是否固定?"] -->|"是：流程确定"| W["普通脚本 / Workflow<br/>低成本 · 稳定可控"]
  Q -->|"否：需按反馈动态决策"| A["单 Agent 循环<br/>模型 + 工具 + 验证"]
  A -->|"单上下文装不下或需强隔离"| M["多 Agent 协作<br/>路由 / 主管分工"]
```

```text
如果 任务规则固定 且 输入输出确定:
    直接用普通程序 / Workflow（最快、最省、最稳）
否则 如果 需要查外部信息 并 根据结果决定下一步:
    启动 Agent（设好步数上限与权限边界）
```

> 🧪 **5 分钟零代码体验**：零代码体验：把同一件任务（如“帮我查明天去上海的高铁并对比价格”）分别交给普通聊天模式和开启联网搜索模式的 AI，观察后者如何自己拆步、查询并修正结果。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Agentrib 原创 (B站)** | [【Agentrib 原创合集】零基础图解 AI Agent 全系列入口](https://space.bilibili.com/1652078084) | Agentrib 官方频道 | 持续更新 | 关注 Agentrib 官方 B 站空间，获取同步配套的图解与动画视频讲解（后续每期单集 BV 号将直接绑定到各阶段）。 |
| **Bilibili 中文** | [李宏毅 AI Agent 原理科普（B 站高播放精选）](https://search.bilibili.com/all?keyword=%E6%9D%8E%E5%AE%8F%E6%AF%85%20AI%20Agent&order=click) | 李宏毅（台大公开课） | 约 45–90 分钟 | 用极其通俗的日常比喻讲清大模型为什么能规划、用工具并自主行动，零基础入坑天花板。 |
| **YouTube** | [大语言模型深度科普（理解 Agent 大脑的必修课）](https://www.youtube.com/watch?v=EWvNQjAaOHw) | Andrej Karpathy | 3:31:00 | 从零建立对 Token、上下文窗口、工具调用与思维链的直觉认知，建议配合字幕按章节跳看。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 把固定审批表、简单格式转换也硬塞进自主 Agent | ✅ 确定性环节留给普通规则/工作流，只在模糊决策点接入 Agent |
| ❌ 以为加了“扮演专家”的系统提示词就叫 Agent | ✅ 必须具备真实工具反馈闭环与可验证目标，才构成有效 Agent |

---

## 5. 验收自测 Checklist

- [ ] 能用一句生活类比向朋友讲清 Chatbot、Workflow 和 Agent 的区别
- [ ] 能举出 2 个“绝对不该用 Agent”的日常或业务场景
- [ ] 看懂决策频谱图：知道什么时候从单 Agent 升级到多 Agent

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
请扮演严厉但通俗的 AI Agent 导师。不要讲代码语法，用 3 个贴近日常生活的场景考考我：分别应该用普通脚本、Workflow 还是 Agent？等我回答后再逐一点评我的判断漏洞。
```

### 延伸一手官方资料

- [Anthropic：Building Effective Agents（必读经典）](https://www.anthropic.com/engineering/building-effective-agents)
- [OpenAI：A Practical Guide to Building Agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

---

[← 返回全景路线](../../README.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：01 Agent 的心跳：循环与工具调用（Tool Use） →](stage-01.md)
