# Stage 05：协议与能力打包：MCP、Skills 与 A2A

> **不再重复造轮子：像插 U 盘和发岗位手册一样扩展 Agent 能力** · 预计耗时：`30 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：MCP 是 AI 世界的 USB-C 通用接口（插上就能连数据库/飞书/GitHub）；Skills 是给员工的岗位 SOP 手册（教它怎么把活干漂亮）；A2A 是不同公司 Agent 之间互通的标准化外交邮件。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/05-protocols-skills-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/05-protocols-skills-light.svg">
  <img alt="Stage 05 协议与能力打包：MCP、Skills 与 A2A" src="../../assets/diagrams/05-protocols-skills-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. MCP（Model Context Protocol）解决“连接工具与数据”的碎片化：写一次 MCP Server，Claude、Cursor、OpenClaw 等都能直接插拔使用。
2. Skills（如 `SKILL.md`）解决“怎么干活的经验复用”：工具只给手脚，Skill 教方法论、检查清单与避坑流程，而且按需加载不占平时上下文。
3. A2A（Agent-to-Agent）让不同框架、不同团队的独立 Agent 能彼此发现能力名片（Agent Card）并安全委派任务。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart LR
  SK["Skills 知识手册 (SKILL.md)<br/>按需加载工作流 SOP"] -.->|"教它怎么做"| HOST["Agent 宿主 (Harness)"]
  HOST <-->|"MCP 协议 (USB-C 标准)"| T1["本地文件 / 数据库 / GitHub"]
  HOST <-->|"MCP Apps"| UI["交互式小组件 UI"]
  HOST <-->|"A2A 协议 (Agent Card)"| PEER["外部专业 Agent"]
```

```text
需要给 Agent 接外部数据源/API -> 优先找现成 MCP Server（不要手写胶水）
发现 Agent 老是忘掉某套团队规范/步骤 -> 写成一份 SKILL.md 技能包
启动时只向模型展示技能的“标题+一句话简介”
只有当前任务匹配时 -> 才把完整 SKILL.md 正文加载进上下文
```

> 🧪 **5 分钟零代码体验**：零代码体验：在 Claude Desktop / Cursor / OpenClaw 的配置里挂载一个现成的 MCP（如文件系统或 Fetch），再切回「微模拟器 03」勾选不同的 MCP 与 Skill 组合，感受能力热插拔。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [十分钟动画看懂 MCP 协议、Agent Skills 与 A2A 区别](https://search.bilibili.com/all?keyword=MCP%20%E5%8D%8F%E8%AE%AE%20Agent%20Skills%20%E5%8E%9F%E7%90%86&order=click) | B 站高播精选 | 约 10–25 分钟 | 零基础最直观的“USB-C 接口 + 岗位手册”视频拆解，看完立刻分清三大生态概念。 |
| **YouTube** | [Google Cloud Tech：动画图解 MCP 协议到底怎么工作](https://www.youtube.com/watch?v=dyt-bhxrrbk) | Google Cloud Tech | 约 12 分钟 | 节奏紧凑、动画极清晰的官方原理片，最适合零基础 10 分钟内看懂 Client/Server 通信。 |
| **YouTube** | [Anthropic 官方工作坊：用 MCP 构建生产级 Agent](https://www.youtube.com/watch?v=kQmXtrmQ5Zg) | Anthropic (Mahesh Murag) | 完整工作坊 | MCP 核心作者亲讲协议设计理念、安全边界与生态演进方向。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 把 20 份详细规范书全塞进主系统提示词，导致每句话都烧海量 Token | ✅ 做成独立 Skills，利用渐进式披露按需加载，平时零上下文负担 |
| ❌ 混淆 MCP 和 Skills：把需要确定性鉴权的 API 逻辑硬塞在纯文字 Skill 里 | ✅ MCP 管“安全执行和读写接口”，Skills 管“行为流程与判断标准”，各司其职 |

---

## 5. 验收自测 Checklist

- [ ] 能清晰区分 MCP（工具接口）、Skills（经验手册）和 A2A（跨 Agent 协作）各自的定位
- [ ] 理解 Skills 为什么采用“先露摘要、命中再读全文”的渐进式加载机制
- [ ] 知道如何在主流客户端里搜索并挂载一个现成的社区 MCP 服务

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
请用“开一家咖啡店”的场景帮我区分 MCP、Skills 和 A2A 分别对应店里的什么角色，然后出一道场景题考我该用哪一个。
```

### 延伸一手官方资料

- [Model Context Protocol (MCP) 官方文档](https://modelcontextprotocol.io/introduction)
- [Agent2Agent (A2A) Protocol 官方规范](https://a2a-protocol.org/)

---

[← 上一阶段：04 多智能体协作（Multi-Agent）：分工不是开群闲聊](stage-04.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：06 浏览器与电脑操控（Browser & Computer Use） →](stage-06.md)
