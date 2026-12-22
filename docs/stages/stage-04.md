# Stage 04：多智能体协作（Multi-Agent）：分工不是开群闲聊

> **用清晰拓扑解决上下文隔离与并行效率，避免无意义互相吹捧** · 预计耗时：`25 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：好的多智能体像医院分诊台（导诊分流 → 专科医生并行检查 → 主任汇总），坏的多智能体像拉 8 个人进微信群反复“好的收到辛苦了”。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/04-multi-agent-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/04-multi-agent-light.svg">
  <img alt="Stage 04 多智能体协作（Multi-Agent）：分工不是开群闲聊" src="../../assets/diagrams/04-multi-agent-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. 多智能体不是万能魔法：能用一个干净的单 Agent 做好的事，千万别拆成多 Agent（通信本身会产生信息损耗和额外延迟）。
2. 真正需要多 Agent 只有三个理由：隔离污染上下文、并行加速独立子任务、把“干活的人”和“验收挑刺的人”角色分离。
3. 生产中最常用的 4 种结构：路由（Router）、主管派单（Supervisor-Workers）、流水线（Pipeline）、生成-评审闭环（Evaluator-Optimizer）。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart TB
  U["复杂目标"] --> S["主管 / 路由器 (Supervisor)"]
  S -->|"只传精简子任务"| W1["执行子 Agent A<br/>(独立上下文)"]
  S -->|"并行派发"| W2["执行子 Agent B<br/>(独立上下文)"]
  W1 & W2 -->|"只交回结构化结论"| R["独立评审员 (Reviewer)"]
  R -->|"不通过：附具体问题打回"| S
  R -->|"通过"| OUT["交付最终成果"]
```

```text
默认先用单 Agent 验证需求
只有遇到以下信号才拆分:
    1. 搜索/探索日志太长，会污染主决策上下文 -> 派只读调研子 Agent
    2. 有 3+ 个互不依赖的切片任务 -> 并行派单再汇总
    3. 产出质量必须严格把关 -> 加一个只负责挑刺的独立 Reviewer
交接规范：子 Agent 只回传“结构化摘要”，不传原始聊天记录
```

> 🧪 **5 分钟零代码体验**：零代码体验：操作「微模拟器 04：Multi-Agent 拓扑对比动画」，一键切换 Single / Router / Supervisor / Evaluator-Optimizer，直观对比耗时、Token 消耗与出错概率。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [Multi-Agent 多智能体协作模式对比：路由、主管与评审闭环](https://search.bilibili.com/all?keyword=Multi-Agent%20%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8D%8F%E4%BD%9C%20%E6%9E%B6%E6%9E%84&order=click) | B 站高播精选 | 约 20–35 分钟 | 对比不同多智能体编排结构，搞懂为什么“明确分工 + 上下文隔离”远胜自由群聊。 |
| **YouTube** | [李宏毅 YouTube 官方频道：生成式 AI 与多智能体最新课程](https://www.youtube.com/@HungyiLeeNTU/search?query=Agent) | Hung-yi Lee (NTU) | 系列公开课 | 官方原版高清更新最快，图解丰富，适合系统化补齐多智能体与规划原理。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 让“产品经理/架构师/测试/老板”4 个 AI 在一个群里自由发言 20 轮 | ✅ 用确定性图/主管调度控制谁在何时发言，且每次交接有明确输入输出契约 |
| ❌ 子 Agent 干完活把 2 万字过程全塞回主 Agent，把主上下文直接撑爆 | ✅ 子 Agent 负责消化噪音，只向上级汇报精炼结论与关键证据链接 |

---

## 5. 验收自测 Checklist

- [ ] 记住“能单不拆”原则，并能说出真正值得拆分多 Agent 的 3 个信号
- [ ] 在微模拟器 04 中对比过 4 种编排拓扑的成本与可靠性差异
- [ ] 明白为什么子 Agent 必须“隔离上下文、精简回报”

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
我想做一个“自动写公众号文章并配图排版”的系统。请先给我展示一个过度设计、容易翻车的 6-Agent 群聊方案，再让我帮你精简成最高效的 2-3 节点协作拓扑。
```

### 延伸一手官方资料

- [Anthropic：How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [LangGraph：Multi-Agent 编排概念文档](https://langchain-ai.github.io/langgraph/concepts/multi_agent/)

---

[← 上一阶段：03 现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw](stage-03.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：05 协议与能力打包：MCP、Skills 与 A2A →](stage-05.md)
