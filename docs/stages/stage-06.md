# Stage 06：浏览器与电脑操控（Browser & Computer Use）

> **没有 API 也能干活：让 Agent 看懂界面并安全操作网页与桌面** · 预计耗时：`25 分钟` · [返回总目录](../../README.md) · [在线交互版](https://agentrib.com/learn/)

> 💡 **一句话生活类比**：API 像走员工内部通道（快且稳），Browser/Computer Use 像雇一名操作员盯着屏幕点鼠标——万不得已才点屏幕，而且绝不能把支付密码直接交给它。

---

## 1. 一图看懂核心架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/06-computer-use-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/diagrams/06-computer-use-light.svg">
  <img alt="Stage 06 浏览器与电脑操控（Browser & Computer Use）" src="../../assets/diagrams/06-computer-use-light.svg" width="100%">
</picture>

### 三条核心要点（TL;DR）

1. 黄金优先级：有 API / MCP 先用 API，只有遇到老旧网页或封闭软件没有接口时，才上浏览器/GUI Agent。
2. 两大感知路线：DOM/无障碍树（快、准、省 Token，适合网页）vs 截屏视觉坐标（通用但更慢，适合复杂桌面与 Canvas）。
3. 页面随时会弹广告、跳登录、出验证码：必须设计“遇登录/支付/验证码立即暂停交还人工”的安全围栏。

---

## 2. 逻辑流程图与心智模型（无需死记语法）

```mermaid
flowchart LR
  P["获取页面状态<br/>DOM 树 / 截屏标注"] --> M["模型决策下一步动作<br/>点击 / 输入 / 滚动"]
  M --> G{"安全围栏检查"}
  G -->|"遇到登录 / 支付 / 验证码"| H["暂停交还人工接管"]
  G -->|"常规浏览与填表"| ACT["浏览器执行动作"]
  ACT -->|"页面变化后重新观察"| P
```

```text
优先检查目标网站有没有现成 API 或公开 RSS
若必须操作界面:
    1. 提取精简 DOM / 可交互元素编号（而非整页源码）
    2. 限制允许访问的域名白名单
    3. 一旦检测到“提交订单 / 转账 / 删除 / 验证码” -> 立即暂停请人工操作
    4. 每次点击后等待页面稳定，再截新状态验证是否点成功
```

> 🧪 **5 分钟零代码体验**：零代码体验：用带有浏览器插件/网页自动化能力的 Agent 体验一次“自动打开公开文档站检索并汇总表格”，观察它如何标注页面元素编号并逐页翻看。

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
| **Bilibili 中文** | [Browser Use 与 Computer Use 实操演示：让 AI 自己操作网页和电脑](https://search.bilibili.com/all?keyword=browser-use%20Computer%20Use%20Agent%20%E6%BC%94%E7%A4%BA&order=click) | B 站高播精选 | 约 15–30 分钟 | 通过真实录屏演示直观理解网页元素标注、视觉点击和异常接管机制。 |
| **YouTube** | [Computer Use 与浏览器 Agent 官方演示合集](https://www.youtube.com/@anthropic-ai/search?query=computer%20use) | Anthropic / Browser Use | 约 10–20 分钟 | 查看一手官方演示与边界说明，理解哪些操作适合 GUI 自动化、哪些必须走人工确认。 |

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
| ❌ 明明有公开接口或 CSV 导出，却硬用视觉模型截屏点击 50 次抓数据 | ✅ 能调接口绝不点屏幕，把视觉操控留给真正没有接口的遗留系统 |
| ❌ 让浏览器 Agent 用管理员账号裸跑，且不拦截敏感提交按钮 | ✅ 独立隔离浏览器配置 + 域名白名单 + 破坏性/支付动作强停人工确认 |

---

## 5. 验收自测 Checklist

- [ ] 明白“优先 API/MCP，最后才用 GUI 操控”的工程权衡
- [ ] 理解 DOM 树感知与纯截图视觉定位的优缺点
- [ ] 能列出浏览器 Agent 必须交还人工处理的 3 类高危边界

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

```text
请考考我：如果我想做一个每天自动帮我查竞品官网价格变动的 Agent，我该怎么一步步判断是用 RSS/接口、DOM 解析还是视觉操控？有哪些容易翻车的网页陷阱？
```

### 延伸一手官方资料

- [browser-use 开源项目（主流浏览器 Agent 框架）](https://github.com/browser-use/browser-use)
- [Playwright 官方文档（底层浏览器自动化引擎）](https://playwright.dev/)

---

[← 上一阶段：05 协议与能力打包：MCP、Skills 与 A2A](stage-05.md) &nbsp;|&nbsp; [🌐 在交互网站打开本阶段](https://agentrib.com/learn/#stage-inspector) &nbsp;|&nbsp; [下一阶段：07 评测、追踪与安全：从 Demo 走向靠谱的关键 →](stage-07.md)
