# Stage 01：Agent 的心跳：循环与工具调用（Tool Use）

> **看懂大模型如何靠“严格说明书”驱动外部工具并遇错自救** · 预计耗时：`30 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：大模型本身像被关在玻璃房里的天才，Tool Schema 就是递进去的“点单表格”——填对格式，房外程序就帮它查天气、算账或改文件，再把结果递回玻璃房。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/01-agent-loop-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/01-agent-loop-light.svg">
  <img alt="Stage 01 Agent 的心跳：循环与工具调用（Tool Use）" src="../../assets/diagrams/01-agent-loop-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. 大模型自己并不会真的点击按钮，它只输出结构化“调用请求”（工具名 + JSON 参数），由外层程序代为执行。
2. 工具成败 80% 取决于 Schema 写得清不清楚：参数名、类型、必填项与错误提示越清晰，模型越稳。
3. 工具报错不是崩溃的终点——把清晰报错原样喂回循环，模型往往能立刻自我修正重试。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
sequenceDiagram
  participant U as 用户目标
  participant M as 模型大脑 (LLM)
  participant H as 运行时校验 (Schema)
  participant T as 外部工具 (API/文件)
  U->>M: 提出任务
  loop 直到完成或达步数上限
    M->>H: 输出工具调用 JSON
    alt 参数不合法
      H-->>M: 返回明确错误提示(自动纠错)
    else 参数合法
      H->>T: 执行工具
      T-->>M: 返回精简观测结果
    end
  end
  M-->>U: 输出最终答案
```

```text
步数 = 0
当 步数 < 最大步数(例如 10):
    回复 = 询问大模型(当前上下文, 可用工具说明书)
    如果 回复不需要调用工具 -> 直接交付最终答案
    检查参数是否符合工具 Schema:
        不合法 -> 把错误原因写回上下文，让模型下一轮改正
        合法 -> 执行工具，截取关键结果写回上下文
    步数 += 1
```

> 🧪 **5 分钟零代码体验**：零代码体验：直接玩本页的「微模拟器 01：Agent Loop 步进动画」，切换“实习生类比”与“JSON 协议”双视角，观察参数填错时如何触发自救闭环。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [一图看懂 ReAct 循环与 Function Calling 工具调用原理](https://search.bilibili.com/all?keyword=AI%20Agent%20Function%20Calling%20ReAct%20%E5%8E%9F%E7%90%86&order=click) | B 站高播精选 | 约 15–30 分钟 | 按播放量精选图解视频，快速看懂大模型如何输出 JSON 调用外部工具并形成闭环。 |
| **YouTube** | [Anthropic 官方频道：Building Effective Agents 与工具调用精讲](https://www.youtube.com/@anthropic-ai/search?query=agents) | Anthropic Official | 专题合集 | 一手官方工程师拆解如何用简单可靠的循环和工具说明书替代复杂黑盒框架。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 给一个 Agent 一口气塞进 50 个重叠的工具，说明只写一句模糊的话 | ✅ 工具少而精（通常 3–10 个核心动作），清晰写明用途、入参限制与失败示例 |
| ❌ 不设最大步数上限，工具持续报错导致死循环刷光预算 | ✅ 强制设置 max_steps、超时熔断与连续错误降级退出机制 |

---

## 5. 验收自测 Checklist

- [ ] 理解“模型发出请求 → 宿主执行工具 → 结果回填”的三段接力机制
- [ ] 玩通微模拟器 01 的正常分支与参数报错自救分支
- [ ] 明白为什么必须设置步数上限和精简工具返回内容

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
我刚学完 Agent Loop 和 Tool Schema。请你给我设计一个“订机票工具”的糟糕说明书，让我来挑刺并改成不容易让 AI 填错参数的版本。
```

### 延伸一手官方资料

- [Anthropic：Tool Use 工具调用设计指南](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)
- [OpenAI：Function Calling 官方指南](https://platform.openai.com/docs/guides/function-calling)

---

[← 上一阶段：00 认识 Agent：什么时候该用、什么时候别用](stage-00.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：02 上下文工程与记忆：为什么聊久了 AI 会变笨？ →](stage-02.md)
