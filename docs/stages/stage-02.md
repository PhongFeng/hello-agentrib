# Stage 02：上下文工程与记忆：为什么聊久了 AI 会变笨？

> **从“背 Prompt 话术”升级为“管理 AI 的有限工作台”** · 预计耗时：`30 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：Context 窗口是办公桌桌面（面积有限，堆满废纸就找不到重点），短期记忆是便签，长期记忆是带目录的档案柜（按需抽出，不用全摊桌上）。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/02-context-memory-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/02-context-memory-light.svg">
  <img alt="Stage 02 上下文工程与记忆：为什么聊久了 AI 会变笨？" src="../../assets/diagrams/02-context-memory-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. 2026 年的核心技能不是写超长 Prompt，而是 Context Engineering：只把此刻做决策最需要的干净信息放进上下文。
2. 工具返回整页 HTML 或海量日志会触发“上下文腐烂（Context Rot）”——既贵又慢，模型注意力还会被稀释。
3. 三大解法：渐进式披露（先看目录再读正文）、周期性 Compaction 压缩摘要、利用 Prompt Cache 省钱提速。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart TB
  CTX["有限的 Context 工作台"]
  P1["固定前缀 (可命中 Prompt Cache)<br/>系统指令 + 工具定义"] --> CTX
  P2["热状态 (精简保留)<br/>目标 + 压缩后的历史摘要"] --> CTX
  P3["冷知识库 / 长期记忆 (按需检索)<br/>RAG 片段 / 跨会话偏好"] -.->|"渐进式按需加载"| CTX
  RAW["原始超长日志 / 整页 HTML"] -->|"❌ 禁止直接塞入 → 先裁剪/摘要"| P2
```

```text
固定不动的内容放最前面 -> 命中 Prompt Cache（省 70%+ 成本）
每次工具返回超长内容 -> 只保留摘要或前 50 行，全文存临时文件
当上下文占用 > 70%:
    把旧的试错日志压缩成 5 条“已验证结论”
跨会话偏好 -> 写入独立记忆文件，下次按需检索
```

> 🧪 **5 分钟零代码体验**：零代码体验：使用「微模拟器 02：Context 膨胀与压缩动画」，先连续注入原始网页和报错日志把上下文撑红，再点击“渐进加载 + Compaction”观察 Token 占比与推理专注度如何瞬间恢复。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [上下文工程（Context Engineering）与 Agent 记忆系统图解](https://search.bilibili.com/all?keyword=Context%20Engineering%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B%20Agent%20Memory&order=click) | B 站高播精选 | 约 20–40 分钟 | 搞懂短期上下文、RAG 检索、长效记忆和上下文压缩如何在长对话里保持 AI 聪明。 |
| **YouTube** | [AI Engineer 官方峰会：Context Engineering 实战演讲](https://www.youtube.com/@aiDotEngineer/search?query=context%20engineering) | AI Engineer Summit | 约 25 分钟 | 一线工程师分享为什么上下文策划比堆砌 Prompt 更决定 Agent 成败。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 每次工具调用都把整份 5 万字网页或全量数据库表直接塞进对话 | ✅ 先返回标题/结构目录，由 Agent 按需精确读取目标段落或页码 |
| ❌ 在系统提示词开头塞动态时间戳，导致 Prompt Cache 每次全部失效 | ✅ 静态指令和工具定义稳居前缀，动态状态一律追加在末尾 |

---

## 5. 验收自测 Checklist

- [ ] 理解什么是“上下文腐烂（Context Rot）”以及它为什么会让大模型变笨
- [ ] 能说清 Context、短期记忆、长期记忆（RAG/Memory）三者的分工
- [ ] 在微模拟器 02 中体验过 Compaction 压缩与渐进式披露的效果

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
请用“整理书桌”的比喻考考我：一个长程调研 Agent 跑了 20 轮后开始胡言乱语、忘记最初目标，可能发生了什么？我该按哪 3 步做上下文工程优化？
```

### 延伸一手官方资料

- [Anthropic：Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

[← 上一阶段：01 Agent 的心跳：循环与工具调用（Tool Use）](stage-01.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：03 现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw →](stage-03.md)
