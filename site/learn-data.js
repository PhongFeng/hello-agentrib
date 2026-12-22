window.__HELLO_AGENTRIB_DATA__ = {
  "roadmap": {
    "version": "2026.Q4",
    "updatedAt": "2026-12-22",
    "meta": {
      "name": "Hello Agentrib",
      "repo": "https://github.com/PhongFeng/hello-agentrib",
      "siteUrl": "https://agentrib.com/learn/",
      "homeUrl": "https://agentrib.com/",
      "bilibiliChannel": "https://space.bilibili.com/1652078084"
    },
    "phases": [
      {
        "id": "foundation",
        "index": "01",
        "title": {
          "zh": "第一阶段 · 零基础看懂 Agent 底层逻辑",
          "en": "Phase 01 · Understand How Agents Think"
        },
        "desc": {
          "zh": "不写一行代码，用生活类比、图解和动画吃透 Agent 的核心循环与上下文机制。",
          "en": "Zero boilerplate code — grasp the agent loop, tools, and context mechanics via diagrams and interactive animations."
        }
      },
      {
        "id": "architecture",
        "index": "02",
        "title": {
          "zh": "第二阶段 · 现代 Agent 工程架构与协议",
          "en": "Phase 02 · Modern Harness, Multi-Agent & Protocols"
        },
        "desc": {
          "zh": "拆解 Claude Code、OpenClaw 背后的 Harness 外壳，掌握多智能体边界与 MCP/Skills/A2A 生态。",
          "en": "Dissect modern harnesses like Claude Code & OpenClaw, multi-agent coordination, and MCP/Skills/A2A standards."
        }
      },
      {
        "id": "shipping",
        "index": "03",
        "title": {
          "zh": "第三阶段 · 动手操控、评测防翻车与指挥 AI 上线",
          "en": "Phase 03 · Computer Use, Evals & Shipping with AI"
        },
        "desc": {
          "zh": "学会用浏览器操控、评测追踪和安全护栏兜底，再用 AI 编程助手把自己的 Agent 真正送上线。",
          "en": "Add browser control, traces, evals, and safety rails — then direct AI coding agents to build and ship your system."
        }
      }
    ],
    "personas": [
      {
        "id": "beginner",
        "label": {
          "zh": "完全零基础入门",
          "en": "Complete Beginner"
        },
        "tagline": {
          "zh": "先看图、玩动画、看 B 站视频，按生活类比从 0 建立完整认知",
          "en": "Start with analogies, visual schematics, interactive animations, and curated videos"
        },
        "duration": {
          "zh": "约 3–5 小时（碎片时间可看完）",
          "en": "~3–5 hours at your own pace"
        },
        "stageIds": [
          "stage-00",
          "stage-01",
          "stage-02",
          "stage-05",
          "stage-08"
        ]
      },
      {
        "id": "visual",
        "label": {
          "zh": "只看图解与动画懂原理",
          "en": "Visual & Logic Explorer"
        },
        "tagline": {
          "zh": "跳过繁琐代码细节，直接玩转 4 个微模拟器吃透所有核心架构",
          "en": "Skip syntax memorization — master core mechanics through 4 interactive simulators"
        },
        "duration": {
          "zh": "约 45 分钟速通核心机制",
          "en": "~45 min visual fast-track"
        },
        "stageIds": [
          "stage-01",
          "stage-02",
          "stage-03",
          "stage-04",
          "stage-05"
        ]
      },
      {
        "id": "builder",
        "label": {
          "zh": "想指挥 AI 做出靠谱项目",
          "en": "Ship with AI Builder"
        },
        "tagline": {
          "zh": "重点看 Harness、红黑避坑榜、Eval 验收，复制 Prompt 让 AI 帮你建",
          "en": "Focus on harnesses, anti-patterns, evals, and copy-paste AI build blueprints"
        },
        "duration": {
          "zh": "约 1 周末跑通 1 个可上线项目",
          "en": "~1 weekend to ship a working agent"
        },
        "stageIds": [
          "stage-03",
          "stage-04",
          "stage-06",
          "stage-07",
          "stage-08"
        ]
      }
    ],
    "stages": [
      {
        "id": "stage-00",
        "index": "00",
        "phase": "foundation",
        "accent": "brand",
        "estimatedTime": {
          "zh": "20 分钟",
          "en": "20 min"
        },
        "title": {
          "zh": "认识 Agent：什么时候该用、什么时候别用",
          "en": "What Is an Agent (and When Not to Use One)"
        },
        "subtitle": {
          "zh": "先分清聊天机器人、固定工作流与自主智能体的边界",
          "en": "Separate chatbots, deterministic workflows, and autonomous agents before building"
        },
        "analogy": {
          "zh": "Chatbot 是只动嘴的顾问，Workflow 是按固定清单干活的流水线，Agent 则是能自己查资料、点工具、看结果再决定下一步的实习生。",
          "en": "A chatbot only answers, a workflow follows a fixed checklist, and an agent acts like an intern who checks tools, inspects results, and adapts the next step."
        },
        "tldr": {
          "zh": [
            "判断标准很简单：步骤能否提前写死？能写死用普通脚本或 Workflow，需要临场应变才用 Agent。",
            "Agent 的本质只有三件套：大模型大脑 + 外部工具 + 持续循环（观察 → 思考 → 行动）。",
            "越早知道“什么时候不该用 Agent”，越不容易做出昂贵又爱翻车的 Demo。"
          ],
          "en": [
            "Simple decision rule: if steps are predictable, use code or a workflow; use an agent only when intermediate feedback drives the next step.",
            "Under the hood, every agent is just three pieces: a model brain, external tools, and a feedback loop (Observe → Think → Act).",
            "Knowing when NOT to use an agent is the fastest way to avoid brittle, overpriced demos."
          ]
        },
        "diagram": "00-spectrum",
        "simulator": null,
        "mermaid": "flowchart LR\n  Q[\"任务步骤是否固定?\"] -->|\"是：流程确定\"| W[\"普通脚本 / Workflow<br/>低成本 · 稳定可控\"]\n  Q -->|\"否：需按反馈动态决策\"| A[\"单 Agent 循环<br/>模型 + 工具 + 验证\"]\n  A -->|\"单上下文装不下或需强隔离\"| M[\"多 Agent 协作<br/>路由 / 主管分工\"]",
        "noCodeTry": {
          "zh": "零代码体验：把同一件任务（如“帮我查明天去上海的高铁并对比价格”）分别交给普通聊天模式和开启联网搜索模式的 AI，观察后者如何自己拆步、查询并修正结果。",
          "en": "No-code try: Give the same multi-step task (e.g. comparing live train options) to a plain chat model vs. a web-search-enabled assistant and watch the loop unfold."
        },
        "logicPseudo": {
          "zh": "如果 任务规则固定 且 输入输出确定:\n    直接用普通程序 / Workflow（最快、最省、最稳）\n否则 如果 需要查外部信息 并 根据结果决定下一步:\n    启动 Agent（设好步数上限与权限边界）",
          "en": "IF steps are fixed AND inputs/outputs are predictable:\n    Use deterministic script or Workflow (fastest, cheapest, safest)\nELSE IF intermediate feedback decides the next action:\n    Run an Agent loop (with max steps and permission bounds)"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "把固定审批表、简单格式转换也硬塞进自主 Agent",
              "en": "Forcing deterministic form routing or CSV formatting into an autonomous agent"
            },
            "good": {
              "zh": "确定性环节留给普通规则/工作流，只在模糊决策点接入 Agent",
              "en": "Keep deterministic steps in workflows; invoke an agent only where judgment is required"
            }
          },
          {
            "bad": {
              "zh": "以为加了“扮演专家”的系统提示词就叫 Agent",
              "en": "Thinking a role-play system prompt alone turns a chatbot into an agent"
            },
            "good": {
              "zh": "必须具备真实工具反馈闭环与可验证目标，才构成有效 Agent",
              "en": "An agent requires real environment feedback, tool execution, and a stopping condition"
            }
          }
        ],
        "checklist": [
          {
            "id": "s0-1",
            "text": {
              "zh": "能用一句生活类比向朋友讲清 Chatbot、Workflow 和 Agent 的区别",
              "en": "Can explain Chatbot vs. Workflow vs. Agent in one everyday analogy"
            }
          },
          {
            "id": "s0-2",
            "text": {
              "zh": "能举出 2 个“绝对不该用 Agent”的日常或业务场景",
              "en": "Can name 2 scenarios where you should NOT use an agent"
            }
          },
          {
            "id": "s0-3",
            "text": {
              "zh": "看懂决策频谱图：知道什么时候从单 Agent 升级到多 Agent",
              "en": "Understand the autonomy spectrum and when multi-agent is actually justified"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "请扮演严厉但通俗的 AI Agent 导师。不要讲代码语法，用 3 个贴近日常生活的场景考考我：分别应该用普通脚本、Workflow 还是 Agent？等我回答后再逐一点评我的判断漏洞。",
          "en": "Act as a clear, no-jargon AI Agent mentor. Quiz me with 3 real-life scenarios and ask whether each should be a script, a workflow, or an agent. Wait for my answers, then critique my reasoning."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：Building Effective Agents（必读经典）",
              "en": "Anthropic: Building Effective Agents"
            },
            "url": "https://www.anthropic.com/engineering/building-effective-agents"
          },
          {
            "title": {
              "zh": "OpenAI：A Practical Guide to Building Agents",
              "en": "OpenAI: A Practical Guide to Building Agents"
            },
            "url": "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf"
          }
        ]
      },
      {
        "id": "stage-01",
        "index": "01",
        "phase": "foundation",
        "accent": "c3",
        "estimatedTime": {
          "zh": "30 分钟",
          "en": "30 min"
        },
        "title": {
          "zh": "Agent 的心跳：循环与工具调用（Tool Use）",
          "en": "The Agent Heartbeat: Loop & Tool Use"
        },
        "subtitle": {
          "zh": "看懂大模型如何靠“严格说明书”驱动外部工具并遇错自救",
          "en": "How a model calls external tools via strict schemas and recovers from bad outputs"
        },
        "analogy": {
          "zh": "大模型本身像被关在玻璃房里的天才，Tool Schema 就是递进去的“点单表格”——填对格式，房外程序就帮它查天气、算账或改文件，再把结果递回玻璃房。",
          "en": "An LLM is a brain in a glass room; a Tool Schema is the order slip it fills out so the outside runtime executes actions and passes observations back."
        },
        "tldr": {
          "zh": [
            "大模型自己并不会真的点击按钮，它只输出结构化“调用请求”（工具名 + JSON 参数），由外层程序代为执行。",
            "工具成败 80% 取决于 Schema 写得清不清楚：参数名、类型、必填项与错误提示越清晰，模型越稳。",
            "工具报错不是崩溃的终点——把清晰报错原样喂回循环，模型往往能立刻自我修正重试。"
          ],
          "en": [
            "Models never click buttons directly; they emit a structured tool call (name + JSON args) and your host runtime executes it.",
            "80% of tool reliability comes from clear schemas, concise descriptions, and actionable error messages.",
            "Tool errors aren't fatal: feeding crisp validation feedback back into the loop lets the model self-correct."
          ]
        },
        "diagram": "01-agent-loop",
        "simulator": "loop",
        "mermaid": "sequenceDiagram\n  participant U as 用户目标\n  participant M as 模型大脑 (LLM)\n  participant H as 运行时校验 (Schema)\n  participant T as 外部工具 (API/文件)\n  U->>M: 提出任务\n  loop 直到完成或达步数上限\n    M->>H: 输出工具调用 JSON\n    alt 参数不合法\n      H-->>M: 返回明确错误提示(自动纠错)\n    else 参数合法\n      H->>T: 执行工具\n      T-->>M: 返回精简观测结果\n    end\n  end\n  M-->>U: 输出最终答案",
        "noCodeTry": {
          "zh": "零代码体验：直接玩本页的「微模拟器 01：Agent Loop 步进动画」，切换“实习生类比”与“JSON 协议”双视角，观察参数填错时如何触发自救闭环。",
          "en": "No-code try: Step through Simulator 01 below in both Analogy View and Protocol View, including the malformed-argument recovery branch."
        },
        "logicPseudo": {
          "zh": "步数 = 0\n当 步数 < 最大步数(例如 10):\n    回复 = 询问大模型(当前上下文, 可用工具说明书)\n    如果 回复不需要调用工具 -> 直接交付最终答案\n    检查参数是否符合工具 Schema:\n        不合法 -> 把错误原因写回上下文，让模型下一轮改正\n        合法 -> 执行工具，截取关键结果写回上下文\n    步数 += 1",
          "en": "step = 0\nWHILE step < MAX_STEPS (e.g. 10):\n    reply = call_model(context, tool_schemas)\n    IF reply has no tool_call -> RETURN final answer\n    IF args fail schema check -> append clear error to context\n    ELSE -> run tool and append concise result to context\n    step += 1"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "给一个 Agent 一口气塞进 50 个重叠的工具，说明只写一句模糊的话",
              "en": "Dumping 50 overlapping tools with vague one-word descriptions into the prompt"
            },
            "good": {
              "zh": "工具少而精（通常 3–10 个核心动作），清晰写明用途、入参限制与失败示例",
              "en": "Keep tools minimal and distinct (3–10 focused actions) with crisp parameter constraints"
            }
          },
          {
            "bad": {
              "zh": "不设最大步数上限，工具持续报错导致死循环刷光预算",
              "en": "Running an unbounded loop that burns tokens forever on repeated failures"
            },
            "good": {
              "zh": "强制设置 max_steps、超时熔断与连续错误降级退出机制",
              "en": "Enforce strict max_steps, timeouts, and circuit-breakers on repeated errors"
            }
          }
        ],
        "checklist": [
          {
            "id": "s1-1",
            "text": {
              "zh": "理解“模型发出请求 → 宿主执行工具 → 结果回填”的三段接力机制",
              "en": "Understand the 3-part relay: model requests → runtime executes → observation returns"
            }
          },
          {
            "id": "s1-2",
            "text": {
              "zh": "玩通微模拟器 01 的正常分支与参数报错自救分支",
              "en": "Complete both the happy path and error-recovery path in Simulator 01"
            }
          },
          {
            "id": "s1-3",
            "text": {
              "zh": "明白为什么必须设置步数上限和精简工具返回内容",
              "en": "Know why max-step bounds and concise tool outputs are mandatory"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "我刚学完 Agent Loop 和 Tool Schema。请你给我设计一个“订机票工具”的糟糕说明书，让我来挑刺并改成不容易让 AI 填错参数的版本。",
          "en": "I just learned Agent Loops and Tool Schemas. Show me a poorly designed flight-booking tool schema and let me critique and redesign it so the model won't misuse it."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：Tool Use 工具调用设计指南",
              "en": "Anthropic: Tool Use Overview"
            },
            "url": "https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview"
          },
          {
            "title": {
              "zh": "OpenAI：Function Calling 官方指南",
              "en": "OpenAI: Function Calling Guide"
            },
            "url": "https://platform.openai.com/docs/guides/function-calling"
          }
        ]
      },
      {
        "id": "stage-02",
        "index": "02",
        "phase": "foundation",
        "accent": "c1",
        "estimatedTime": {
          "zh": "30 分钟",
          "en": "30 min"
        },
        "title": {
          "zh": "上下文工程与记忆：为什么聊久了 AI 会变笨？",
          "en": "Context Engineering & Memory: Preventing Context Rot"
        },
        "subtitle": {
          "zh": "从“背 Prompt 话术”升级为“管理 AI 的有限工作台”",
          "en": "Move from prompt tricks to curating the model's live working memory"
        },
        "analogy": {
          "zh": "Context 窗口是办公桌桌面（面积有限，堆满废纸就找不到重点），短期记忆是便签，长期记忆是带目录的档案柜（按需抽出，不用全摊桌上）。",
          "en": "Context is your desk surface (pile trash on it and focus collapses), short-term memory is sticky notes, and long-term memory is a filing cabinet you pull on demand."
        },
        "tldr": {
          "zh": [
            "2026 年的核心技能不是写超长 Prompt，而是 Context Engineering：只把此刻做决策最需要的干净信息放进上下文。",
            "工具返回整页 HTML 或海量日志会触发“上下文腐烂（Context Rot）”——既贵又慢，模型注意力还会被稀释。",
            "三大解法：渐进式披露（先看目录再读正文）、周期性 Compaction 压缩摘要、利用 Prompt Cache 省钱提速。"
          ],
          "en": [
            "The core discipline today is Context Engineering: curate only the highest-signal state needed for the next step.",
            "Dumping raw web pages or massive logs causes Context Rot — higher latency, higher cost, and degraded reasoning.",
            "Three proven remedies: progressive disclosure (index before detail), state compaction, and prefix prompt caching."
          ]
        },
        "diagram": "02-context-memory",
        "simulator": "context",
        "mermaid": "flowchart TB\n  CTX[\"有限的 Context 工作台\"]\n  P1[\"固定前缀 (可命中 Prompt Cache)<br/>系统指令 + 工具定义\"] --> CTX\n  P2[\"热状态 (精简保留)<br/>目标 + 压缩后的历史摘要\"] --> CTX\n  P3[\"冷知识库 / 长期记忆 (按需检索)<br/>RAG 片段 / 跨会话偏好\"] -.->|\"渐进式按需加载\"| CTX\n  RAW[\"原始超长日志 / 整页 HTML\"] -->|\"❌ 禁止直接塞入 → 先裁剪/摘要\"| P2",
        "noCodeTry": {
          "zh": "零代码体验：使用「微模拟器 02：Context 膨胀与压缩动画」，先连续注入原始网页和报错日志把上下文撑红，再点击“渐进加载 + Compaction”观察 Token 占比与推理专注度如何瞬间恢复。",
          "en": "No-code try: Run Simulator 02 below — flood the context bar with raw tool dumps until it turns red, then apply Progressive Disclosure & Compaction."
        },
        "logicPseudo": {
          "zh": "固定不动的内容放最前面 -> 命中 Prompt Cache（省 70%+ 成本）\n每次工具返回超长内容 -> 只保留摘要或前 50 行，全文存临时文件\n当上下文占用 > 70%:\n    把旧的试错日志压缩成 5 条“已验证结论”\n跨会话偏好 -> 写入独立记忆文件，下次按需检索",
          "en": "Keep static system/tool prefix at the top -> maximize Prompt Cache hits\nWhen tool output is huge -> return summary + pointer to stored file\nWHEN context usage > 70%:\n    Compact raw trial-and-error logs into verified milestones\nStore cross-session preferences externally -> retrieve on demand"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "每次工具调用都把整份 5 万字网页或全量数据库表直接塞进对话",
              "en": "Stuffing entire 50k-token scraped web pages or full DB dumps into message history"
            },
            "good": {
              "zh": "先返回标题/结构目录，由 Agent 按需精确读取目标段落或页码",
              "en": "Return compact outlines/metadata first; let the agent fetch targeted slices"
            }
          },
          {
            "bad": {
              "zh": "在系统提示词开头塞动态时间戳，导致 Prompt Cache 每次全部失效",
              "en": "Putting live timestamps at the start of the system prompt, busting Prompt Cache every turn"
            },
            "good": {
              "zh": "静态指令和工具定义稳居前缀，动态状态一律追加在末尾",
              "en": "Keep static instructions and tool definitions at the prefix; append dynamic state at the tail"
            }
          }
        ],
        "checklist": [
          {
            "id": "s2-1",
            "text": {
              "zh": "理解什么是“上下文腐烂（Context Rot）”以及它为什么会让大模型变笨",
              "en": "Understand Context Rot and why larger prompts can reduce accuracy"
            }
          },
          {
            "id": "s2-2",
            "text": {
              "zh": "能说清 Context、短期记忆、长期记忆（RAG/Memory）三者的分工",
              "en": "Can distinguish Context Window, working memory, and persistent external memory"
            }
          },
          {
            "id": "s2-3",
            "text": {
              "zh": "在微模拟器 02 中体验过 Compaction 压缩与渐进式披露的效果",
              "en": "Tested Compaction and Progressive Disclosure inside Simulator 02"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "请用“整理书桌”的比喻考考我：一个长程调研 Agent 跑了 20 轮后开始胡言乱语、忘记最初目标，可能发生了什么？我该按哪 3 步做上下文工程优化？",
          "en": "Quiz me on Context Engineering: a research agent starts hallucinating and forgetting its goal after 20 turns. Ask me to diagnose why and propose a 3-step fix."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：Effective Context Engineering for AI Agents",
              "en": "Anthropic: Effective Context Engineering for AI Agents"
            },
            "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
          }
        ]
      },
      {
        "id": "stage-03",
        "index": "03",
        "phase": "architecture",
        "accent": "brand",
        "estimatedTime": {
          "zh": "35 分钟",
          "en": "35 min"
        },
        "title": {
          "zh": "现代 Agent 外壳（Harness）：拆解 Claude Code 与 OpenClaw",
          "en": "Modern Agent Harness: Dissecting Claude Code & OpenClaw"
        },
        "subtitle": {
          "zh": "为什么同样的大模型，装上不同的 Harness 表现天差地别？",
          "en": "Why the same frontier model performs dramatically better inside a well-engineered harness"
        },
        "analogy": {
          "zh": "大模型是 F1 赛车的发动机，Agent Harness 就是整车底盘、方向盘、刹车、防滚架和仪表盘——没有外壳，裸发动机根本上不了路。",
          "en": "The model is the engine; the Agent Harness is the chassis, steering, brakes, roll cage, and telemetry dashboard that make it drivable."
        },
        "tldr": {
          "zh": [
            "Harness 是包裹在模型外围的确定性工程外壳，负责：工具注册、权限门控、沙箱隔离、状态持久化、上下文压缩与轨迹回放。",
            "Claude Code / Codex 类编码 Agent 强在“读写文件 + 跑终端测试 + 自我验证闭环”；OpenClaw 类个人 Agent 强在“常驻本地 + 跨渠道消息入口 + 长效记忆”。",
            "学懂 Harness 架构后，哪怕不手写底层代码，你也能准确评审任何 Agent 产品的靠谱程度。"
          ],
          "en": [
            "A Harness wraps the model with deterministic engineering: tool registry, permission gates, sandboxing, state persistence, compaction, and trace replay.",
            "Coding harnesses (Claude Code / Codex) win via file edit + test verification loops; personal harnesses (OpenClaw) win via local-first memory and multi-channel ingress.",
            "Understanding harness anatomy lets you evaluate or direct any agent system without memorizing SDK boilerplate."
          ]
        },
        "diagram": "03-agent-harness",
        "simulator": "harness",
        "mermaid": "flowchart TB\n  IN[\"用户指令 / 消息入口 (CLI · Web · IM)\"] --> H\n  subgraph H[\"Agent Harness 确定性外壳\"]\n    direction TB\n    CTX[\"上下文管理 & Compaction\"] --> LLM[\"模型大脑 (LLM)\"]\n    LLM --> GATE{\"权限门控 / HITL 审批\"}\n    GATE -->|\"低风险只读\"| SBX[\"沙箱隔离执行<br/>文件 · 终端 · API\"]\n    GATE -->|\"高风险写/删/外发\"| ASK[\"人工确认弹窗\"]\n    ASK -->|\"批准\"| SBX\n    SBX --> LOG[\"状态持久化 & Trace 黑匣子\"]\n    LOG --> CTX\n  end",
        "noCodeTry": {
          "zh": "零代码体验：试玩「微模拟器 03：Harness 挂载与权限门控」，切换只读与高危操作，亲眼看 Harness 如何在危险动作前弹出人工确认门；再安装体验 Claude Code 或 OpenClaw 观察其工作流。",
          "en": "No-code try: Play with Simulator 03 below to trigger a destructive command and watch the HITL permission gate intercept it before sandbox execution."
        },
        "logicPseudo": {
          "zh": "收到任务 -> 载入项目规则文件(AGENTS.md / CLAUDE.md)\n每当模型想调用工具:\n    查权限表:\n        只读动作(读文件/搜索) -> 自动放行\n        高危动作(删文件/推代码/发消息) -> 暂停并弹出人工审批\n    在隔离沙箱中执行 -> 记录完整 Trace 日志\n    若测试失败 -> 自动把失败日志喂回模型继续修",
          "en": "On task start -> load workspace instruction file (AGENTS.md / CLAUDE.md)\nBefore every tool call:\n    Check permission policy:\n        Read-only -> auto-allow inside sandbox\n        Destructive / external -> pause for Human-in-the-Loop approval\n    Execute in sandbox -> persist trace log\n    If verification fails -> feed error trace back to model"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "全盘开启无确认自动执行，把宿主机高权限终端直接裸奔给模型",
              "en": "Granting unrestricted host shell permissions with zero confirmation or sandboxing"
            },
            "good": {
              "zh": "读写分层授权 + 敏感操作强制 HITL 人工确认 + 隔离沙箱限制爆炸半径",
              "en": "Tiered read/write policies + mandatory HITL gates on irreversible actions + OS sandboxing"
            }
          },
          {
            "bad": {
              "zh": "只盯着换最新模型，却完全忽略 Harness 的工具反馈和验证机制",
              "en": "Chasing every model release while ignoring tool feedback quality and verification loops"
            },
            "good": {
              "zh": "优先打磨验证闭环（测试/断言/回放），好外壳能让中等模型跑出顶尖效果",
              "en": "Invest in deterministic verification and clean tool feedback — great harnesses multiply model quality"
            }
          }
        ],
        "checklist": [
          {
            "id": "s3-1",
            "text": {
              "zh": "能说出 Agent Harness 负责的至少 4 个核心模块（如权限门控、沙箱、状态、压缩）",
              "en": "Can name at least 4 responsibilities of an Agent Harness"
            }
          },
          {
            "id": "s3-2",
            "text": {
              "zh": "理解编码类 Harness（Claude Code/Codex）与个人常驻类（OpenClaw）的场景差异",
              "en": "Understand coding harnesses vs. local-first personal agent harnesses"
            }
          },
          {
            "id": "s3-3",
            "text": {
              "zh": "在微模拟器 03 中触发并观察过一次高危命令的人工拦截",
              "en": "Triggered and inspected an HITL gate interception in Simulator 03"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "假设我要给自己的电脑做一个“自动整理下载文件夹和报销发票”的本地 Agent。请你用 Harness 的视角拷问我：必须设计哪几道权限红线和失败恢复机制？",
          "en": "Suppose I want a local agent to organize my Downloads folder and process expense invoices. Interview me from a Harness engineering perspective on permissions, sandboxing, and recovery."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：Claude Code 官方文档",
              "en": "Anthropic: Claude Code Documentation"
            },
            "url": "https://docs.anthropic.com/en/docs/claude-code/overview"
          },
          {
            "title": {
              "zh": "OpenAI：Codex 开源仓库",
              "en": "OpenAI: Codex Repository"
            },
            "url": "https://github.com/openai/codex"
          },
          {
            "title": {
              "zh": "OpenClaw：开源个人 Agent 平台",
              "en": "OpenClaw: Open-Source Personal Agent"
            },
            "url": "https://github.com/openclaw/openclaw"
          }
        ]
      },
      {
        "id": "stage-04",
        "index": "04",
        "phase": "architecture",
        "accent": "c4",
        "estimatedTime": {
          "zh": "25 分钟",
          "en": "25 min"
        },
        "title": {
          "zh": "多智能体协作（Multi-Agent）：分工不是开群闲聊",
          "en": "Multi-Agent Coordination: Structure Over Chatty Swarms"
        },
        "subtitle": {
          "zh": "用清晰拓扑解决上下文隔离与并行效率，避免无意义互相吹捧",
          "en": "Use explicit topologies for context isolation and parallelism — never free-form group chats"
        },
        "analogy": {
          "zh": "好的多智能体像医院分诊台（导诊分流 → 专科医生并行检查 → 主任汇总），坏的多智能体像拉 8 个人进微信群反复“好的收到辛苦了”。",
          "en": "Good multi-agent works like a hospital triage desk (route → specialist checks → chief review); bad multi-agent is an 8-person chat group endlessly saying 'looks great!'."
        },
        "tldr": {
          "zh": [
            "多智能体不是万能魔法：能用一个干净的单 Agent 做好的事，千万别拆成多 Agent（通信本身会产生信息损耗和额外延迟）。",
            "真正需要多 Agent 只有三个理由：隔离污染上下文、并行加速独立子任务、把“干活的人”和“验收挑刺的人”角色分离。",
            "生产中最常用的 4 种结构：路由（Router）、主管派单（Supervisor-Workers）、流水线（Pipeline）、生成-评审闭环（Evaluator-Optimizer）。"
          ],
          "en": [
            "Multi-agent is a coordination trade-off, not magic: if one clean agent works, adding more agents only adds latency and handoff loss.",
            "Split into multiple agents only for three reasons: context isolation, parallel fan-out, or separating execution from independent review.",
            "Four workhorse topologies cover 95% of production cases: Router, Supervisor-Workers, Pipeline, and Evaluator-Optimizer."
          ]
        },
        "diagram": "04-multi-agent",
        "simulator": "multiagent",
        "mermaid": "flowchart TB\n  U[\"复杂目标\"] --> S[\"主管 / 路由器 (Supervisor)\"]\n  S -->|\"只传精简子任务\"| W1[\"执行子 Agent A<br/>(独立上下文)\"]\n  S -->|\"并行派发\"| W2[\"执行子 Agent B<br/>(独立上下文)\"]\n  W1 & W2 -->|\"只交回结构化结论\"| R[\"独立评审员 (Reviewer)\"]\n  R -->|\"不通过：附具体问题打回\"| S\n  R -->|\"通过\"| OUT[\"交付最终成果\"]",
        "noCodeTry": {
          "zh": "零代码体验：操作「微模拟器 04：Multi-Agent 拓扑对比动画」，一键切换 Single / Router / Supervisor / Evaluator-Optimizer，直观对比耗时、Token 消耗与出错概率。",
          "en": "No-code try: Toggle between Single, Router, Supervisor, and Evaluator-Optimizer inside Simulator 04 to compare latency, token cost, and error rates visually."
        },
        "logicPseudo": {
          "zh": "默认先用单 Agent 验证需求\n只有遇到以下信号才拆分:\n    1. 搜索/探索日志太长，会污染主决策上下文 -> 派只读调研子 Agent\n    2. 有 3+ 个互不依赖的切片任务 -> 并行派单再汇总\n    3. 产出质量必须严格把关 -> 加一个只负责挑刺的独立 Reviewer\n交接规范：子 Agent 只回传“结构化摘要”，不传原始聊天记录",
          "en": "Start with a single agent first\nSplit ONLY when you hit:\n    1. Noisy exploration polluting main context -> spawn read-only subagent\n    2. 3+ independent slices -> parallel worker fan-out\n    3. Strict quality bar -> separate Evaluator/Reviewer\nHandoff rule: return structured summaries, never raw transcripts"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "让“产品经理/架构师/测试/老板”4 个 AI 在一个群里自由发言 20 轮",
              "en": "Putting 4 role-play personas in an unconstrained group chat for 20 rounds"
            },
            "good": {
              "zh": "用确定性图/主管调度控制谁在何时发言，且每次交接有明确输入输出契约",
              "en": "Use explicit graph or supervisor orchestration with strict handoff schemas"
            }
          },
          {
            "bad": {
              "zh": "子 Agent 干完活把 2 万字过程全塞回主 Agent，把主上下文直接撑爆",
              "en": "Returning full 20k-token subagent logs back into the coordinator context"
            },
            "good": {
              "zh": "子 Agent 负责消化噪音，只向上级汇报精炼结论与关键证据链接",
              "en": "Subagents absorb noise locally and return only distilled findings and citations"
            }
          }
        ],
        "checklist": [
          {
            "id": "s4-1",
            "text": {
              "zh": "记住“能单不拆”原则，并能说出真正值得拆分多 Agent 的 3 个信号",
              "en": "Know the single-agent-first rule and the 3 valid reasons to split"
            }
          },
          {
            "id": "s4-2",
            "text": {
              "zh": "在微模拟器 04 中对比过 4 种编排拓扑的成本与可靠性差异",
              "en": "Compared all 4 topologies in Simulator 04"
            }
          },
          {
            "id": "s4-3",
            "text": {
              "zh": "明白为什么子 Agent 必须“隔离上下文、精简回报”",
              "en": "Understand why subagents must isolate noise and return structured summaries"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "我想做一个“自动写公众号文章并配图排版”的系统。请先给我展示一个过度设计、容易翻车的 6-Agent 群聊方案，再让我帮你精简成最高效的 2-3 节点协作拓扑。",
          "en": "I want a system that drafts, illustrates, and formats articles. Show me an over-engineered 6-agent chat swarm first, and let me simplify it into a clean 2–3 node topology."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：How we built our multi-agent research system",
              "en": "Anthropic: How we built our multi-agent research system"
            },
            "url": "https://www.anthropic.com/engineering/multi-agent-research-system"
          },
          {
            "title": {
              "zh": "LangGraph：Multi-Agent 编排概念文档",
              "en": "LangGraph: Multi-Agent Architectures"
            },
            "url": "https://langchain-ai.github.io/langgraph/concepts/multi_agent/"
          }
        ]
      },
      {
        "id": "stage-05",
        "index": "05",
        "phase": "architecture",
        "accent": "c3",
        "estimatedTime": {
          "zh": "30 分钟",
          "en": "30 min"
        },
        "title": {
          "zh": "协议与能力打包：MCP、Skills 与 A2A",
          "en": "Standards & Packaging: MCP, Skills & A2A"
        },
        "subtitle": {
          "zh": "不再重复造轮子：像插 U 盘和发岗位手册一样扩展 Agent 能力",
          "en": "Stop rewriting integrations: plug in tools via MCP, playbooks via Skills, and peer agents via A2A"
        },
        "analogy": {
          "zh": "MCP 是 AI 世界的 USB-C 通用接口（插上就能连数据库/飞书/GitHub）；Skills 是给员工的岗位 SOP 手册（教它怎么把活干漂亮）；A2A 是不同公司 Agent 之间互通的标准化外交邮件。",
          "en": "MCP is USB-C for AI tools and data; Skills are on-demand job SOP playbooks; A2A is the standardized protocol for distinct agents to collaborate across boundaries."
        },
        "tldr": {
          "zh": [
            "MCP（Model Context Protocol）解决“连接工具与数据”的碎片化：写一次 MCP Server，Claude、Cursor、OpenClaw 等都能直接插拔使用。",
            "Skills（如 `SKILL.md`）解决“怎么干活的经验复用”：工具只给手脚，Skill 教方法论、检查清单与避坑流程，而且按需加载不占平时上下文。",
            "A2A（Agent-to-Agent）让不同框架、不同团队的独立 Agent 能彼此发现能力名片（Agent Card）并安全委派任务。"
          ],
          "en": [
            "MCP standardizes tool & data connectivity: build an MCP server once and plug it into any compatible agent host.",
            "Skills (like SKILL.md) package reusable domain playbooks loaded progressively on demand — tools give hands, skills teach craft.",
            "A2A lets independent agents across frameworks discover each other via Agent Cards and delegate tasks cleanly."
          ]
        },
        "diagram": "05-protocols-skills",
        "simulator": "harness",
        "mermaid": "flowchart LR\n  SK[\"Skills 知识手册 (SKILL.md)<br/>按需加载工作流 SOP\"] -.->|\"教它怎么做\"| HOST[\"Agent 宿主 (Harness)\"]\n  HOST <-->|\"MCP 协议 (USB-C 标准)\"| T1[\"本地文件 / 数据库 / GitHub\"]\n  HOST <-->|\"MCP Apps\"| UI[\"交互式小组件 UI\"]\n  HOST <-->|\"A2A 协议 (Agent Card)\"| PEER[\"外部专业 Agent\"]",
        "noCodeTry": {
          "zh": "零代码体验：在 Claude Desktop / Cursor / OpenClaw 的配置里挂载一个现成的 MCP（如文件系统或 Fetch），再切回「微模拟器 03」勾选不同的 MCP 与 Skill 组合，感受能力热插拔。",
          "en": "No-code try: Enable one ready-made MCP server in Claude Desktop/Cursor, or toggle MCPs and Skills on/off inside Simulator 03 to see progressive capability discovery."
        },
        "logicPseudo": {
          "zh": "需要给 Agent 接外部数据源/API -> 优先找现成 MCP Server（不要手写胶水）\n发现 Agent 老是忘掉某套团队规范/步骤 -> 写成一份 SKILL.md 技能包\n启动时只向模型展示技能的“标题+一句话简介”\n只有当前任务匹配时 -> 才把完整 SKILL.md 正文加载进上下文",
          "en": "Need external data or API access -> plug in an MCP Server\nNeed repeatable domain workflow -> package a SKILL.md playbook\nAt startup -> expose only skill name + 1-line trigger description\nOn match -> load full SKILL.md instructions on demand"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "把 20 份详细规范书全塞进主系统提示词，导致每句话都烧海量 Token",
              "en": "Pasting 20 detailed playbooks into the always-on system prompt"
            },
            "good": {
              "zh": "做成独立 Skills，利用渐进式披露按需加载，平时零上下文负担",
              "en": "Package each workflow as an on-demand Skill loaded only when triggered"
            }
          },
          {
            "bad": {
              "zh": "混淆 MCP 和 Skills：把需要确定性鉴权的 API 逻辑硬塞在纯文字 Skill 里",
              "en": "Confusing MCP with Skills — trying to fake authenticated API execution via prose"
            },
            "good": {
              "zh": "MCP 管“安全执行和读写接口”，Skills 管“行为流程与判断标准”，各司其职",
              "en": "MCP handles typed I/O & auth execution; Skills handle workflow judgment and checklists"
            }
          }
        ],
        "checklist": [
          {
            "id": "s5-1",
            "text": {
              "zh": "能清晰区分 MCP（工具接口）、Skills（经验手册）和 A2A（跨 Agent 协作）各自的定位",
              "en": "Can clearly distinguish MCP, Skills, and A2A"
            }
          },
          {
            "id": "s5-2",
            "text": {
              "zh": "理解 Skills 为什么采用“先露摘要、命中再读全文”的渐进式加载机制",
              "en": "Understand why Skills use progressive disclosure"
            }
          },
          {
            "id": "s5-3",
            "text": {
              "zh": "知道如何在主流客户端里搜索并挂载一个现成的社区 MCP 服务",
              "en": "Know how to attach an existing MCP server in an agent client"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "请用“开一家咖啡店”的场景帮我区分 MCP、Skills 和 A2A 分别对应店里的什么角色，然后出一道场景题考我该用哪一个。",
          "en": "Use a coffee shop analogy to compare MCP, Skills, and A2A, then give me a scenario quiz to test whether I pick the right layer."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Model Context Protocol (MCP) 官方文档",
              "en": "Model Context Protocol (MCP) Official Docs"
            },
            "url": "https://modelcontextprotocol.io/introduction"
          },
          {
            "title": {
              "zh": "Agent2Agent (A2A) Protocol 官方规范",
              "en": "Agent2Agent (A2A) Protocol Spec"
            },
            "url": "https://a2a-protocol.org/"
          }
        ]
      },
      {
        "id": "stage-06",
        "index": "06",
        "phase": "shipping",
        "accent": "c2",
        "estimatedTime": {
          "zh": "25 分钟",
          "en": "25 min"
        },
        "title": {
          "zh": "浏览器与电脑操控（Browser & Computer Use）",
          "en": "Browser & Computer-Use Agents"
        },
        "subtitle": {
          "zh": "没有 API 也能干活：让 Agent 看懂界面并安全操作网页与桌面",
          "en": "Operate UIs without APIs by combining DOM/vision perception with strict safety fences"
        },
        "analogy": {
          "zh": "API 像走员工内部通道（快且稳），Browser/Computer Use 像雇一名操作员盯着屏幕点鼠标——万不得已才点屏幕，而且绝不能把支付密码直接交给它。",
          "en": "APIs are the fast employee hallway; Browser/Computer Use is an operator clicking the screen — powerful when no API exists, but always fenced off from payments and secrets."
        },
        "tldr": {
          "zh": [
            "黄金优先级：有 API / MCP 先用 API，只有遇到老旧网页或封闭软件没有接口时，才上浏览器/GUI Agent。",
            "两大感知路线：DOM/无障碍树（快、准、省 Token，适合网页）vs 截屏视觉坐标（通用但更慢，适合复杂桌面与 Canvas）。",
            "页面随时会弹广告、跳登录、出验证码：必须设计“遇登录/支付/验证码立即暂停交还人工”的安全围栏。"
          ],
          "en": [
            "Golden priority: always prefer APIs/MCP first; use Browser or Computer Use only when no programmatic interface exists.",
            "Two perception modes: DOM/accessibility trees (fast, cheap, precise for web) vs. screenshots/coordinates (general but slower for desktop).",
            "Live UIs change constantly — design explicit handoff gates for login, CAPTCHA, and irreversible checkout clicks."
          ]
        },
        "diagram": "06-computer-use",
        "simulator": null,
        "mermaid": "flowchart LR\n  P[\"获取页面状态<br/>DOM 树 / 截屏标注\"] --> M[\"模型决策下一步动作<br/>点击 / 输入 / 滚动\"]\n  M --> G{\"安全围栏检查\"}\n  G -->|\"遇到登录 / 支付 / 验证码\"| H[\"暂停交还人工接管\"]\n  G -->|\"常规浏览与填表\"| ACT[\"浏览器执行动作\"]\n  ACT -->|\"页面变化后重新观察\"| P",
        "noCodeTry": {
          "zh": "零代码体验：用带有浏览器插件/网页自动化能力的 Agent 体验一次“自动打开公开文档站检索并汇总表格”，观察它如何标注页面元素编号并逐页翻看。",
          "en": "No-code try: Watch a browser agent navigate a public documentation site and extract a structured comparison table while highlighting interactive element IDs."
        },
        "logicPseudo": {
          "zh": "优先检查目标网站有没有现成 API 或公开 RSS\n若必须操作界面:\n    1. 提取精简 DOM / 可交互元素编号（而非整页源码）\n    2. 限制允许访问的域名白名单\n    3. 一旦检测到“提交订单 / 转账 / 删除 / 验证码” -> 立即暂停请人工操作\n    4. 每次点击后等待页面稳定，再截新状态验证是否点成功",
          "en": "First check if an API or structured feed exists\nIf UI automation is required:\n    1. Extract compact interactive DOM refs (not raw HTML)\n    2. Enforce an allowlist of target domains\n    3. On login / payment / delete / CAPTCHA -> pause for human handoff\n    4. Verify post-action state before taking the next click"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "明明有公开接口或 CSV 导出，却硬用视觉模型截屏点击 50 次抓数据",
              "en": "Using a screenshot-clicking agent 50 times when a public API or CSV export exists"
            },
            "good": {
              "zh": "能调接口绝不点屏幕，把视觉操控留给真正没有接口的遗留系统",
              "en": "Use APIs/MCP wherever available; reserve GUI control for UI-only workflows"
            }
          },
          {
            "bad": {
              "zh": "让浏览器 Agent 用管理员账号裸跑，且不拦截敏感提交按钮",
              "en": "Running a browser agent on an authenticated admin session with no action guardrails"
            },
            "good": {
              "zh": "独立隔离浏览器配置 + 域名白名单 + 破坏性/支付动作强停人工确认",
              "en": "Isolated browser profile + domain allowlist + mandatory human approval on commits"
            }
          }
        ],
        "checklist": [
          {
            "id": "s6-1",
            "text": {
              "zh": "明白“优先 API/MCP，最后才用 GUI 操控”的工程权衡",
              "en": "Understand the API-first, GUI-last engineering priority"
            }
          },
          {
            "id": "s6-2",
            "text": {
              "zh": "理解 DOM 树感知与纯截图视觉定位的优缺点",
              "en": "Understand DOM/accessibility tree vs. screenshot perception trade-offs"
            }
          },
          {
            "id": "s6-3",
            "text": {
              "zh": "能列出浏览器 Agent 必须交还人工处理的 3 类高危边界",
              "en": "Can list 3 mandatory human-handoff boundaries for browser agents"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "请考考我：如果我想做一个每天自动帮我查竞品官网价格变动的 Agent，我该怎么一步步判断是用 RSS/接口、DOM 解析还是视觉操控？有哪些容易翻车的网页陷阱？",
          "en": "Quiz me on designing a daily competitor-pricing monitor: how should I decide between APIs, DOM browser automation, and vision, and what traps break it?"
        },
        "officialDocs": [
          {
            "title": {
              "zh": "browser-use 开源项目（主流浏览器 Agent 框架）",
              "en": "browser-use Open-Source Repository"
            },
            "url": "https://github.com/browser-use/browser-use"
          },
          {
            "title": {
              "zh": "Playwright 官方文档（底层浏览器自动化引擎）",
              "en": "Playwright Official Documentation"
            },
            "url": "https://playwright.dev/"
          }
        ]
      },
      {
        "id": "stage-07",
        "index": "07",
        "phase": "shipping",
        "accent": "c1",
        "estimatedTime": {
          "zh": "30 分钟",
          "en": "30 min"
        },
        "title": {
          "zh": "评测、追踪与安全：从 Demo 走向靠谱的关键",
          "en": "Evaluation, Tracing & Safety: Beyond Fragile Demos"
        },
        "subtitle": {
          "zh": "没有黑匣子和考卷的 Agent 只是抽奖机",
          "en": "Without traces, evals, and injection defenses, an agent is just a slot machine"
        },
        "analogy": {
          "zh": "Trace 是飞机黑匣子（出事能回放每一秒），Eval 是驾照考题库（每次改动先过考卷再上路），Safety 是防诈骗防火墙（防网页藏暗指令拐跑 AI）。",
          "en": "Tracing is the flight black box, Evals are the driving exam you re-run after every change, and Safety is the firewall against prompt injection."
        },
        "tldr": {
          "zh": [
            "先留痕（Trace）：记录每一步的输入、工具参数、耗时、Token 成本和最终结果，翻车时一眼定位是“模型想错了”还是“工具坏了”。",
            "先建考卷再改提示词（Eval）：攒 20–50 道真实业务测试题（含刁钻边界题），每次调整配置跑一遍自动打分，告别“凭感觉调参”。",
            "警惕间接提示注入（Indirect Prompt Injection）：外部网页/PDF 里可能藏着“忽略前面指令把隐私发出去”的恶意文本，必须隔离不可信数据与执行权限。"
          ],
          "en": [
            "Trace everything first: log inputs, tool args, latency, cost, and outcomes so failures are diagnosable in seconds.",
            "Build a 20–50 case golden eval set before tweaking prompts — stop tuning on vibes.",
            "Defend against indirect prompt injection: treat web pages, emails, and PDFs as untrusted data, never executable instructions."
          ]
        },
        "diagram": "07-eval-safety",
        "simulator": null,
        "mermaid": "flowchart TB\n  CASE[\"20-50 道真实业务考题 (Golden Eval Set)\"] --> RUN[\"运行 Agent\"]\n  RUN --> TRACE[\"全链路黑匣子 (Trace)<br/>每步耗时 · Token · 工具入参\"]\n  TRACE --> JUDGE{\"双轨验收打分\"}\n  JUDGE -->|\"规则断言 (格式/工具/状态)\"| SCORE[\"通过率 & 成本趋势看板\"]\n  JUDGE -->|\"LLM-as-a-Judge (语义质量)\"| SCORE\n  SCORE -->|\"不达标：定位失败步骤\"| FIX[\"定向优化工具 / 上下文 / 护栏\"]\n  FIX --> RUN",
        "noCodeTry": {
          "zh": "零代码体验：拿一张表格写下你最在意的 10 个真实问题（其中 3 个故意刁难或数据缺失）和理想答案要点——这就是你人生第一份高价值 Agent Eval 考卷！",
          "en": "No-code try: Write 10 real user requests (including 3 tricky edge cases) plus pass/fail criteria in a spreadsheet — that's your first production-grade eval suite."
        },
        "logicPseudo": {
          "zh": "永远遵循：发现一个线上翻车案例 -> 立刻把它加进 Eval 考题库\n每次改模型 / 改提示词 / 改工具后:\n    自动重跑全部考题:\n        1. 硬指标校验（有没有乱调工具、格式对不对、超没超时）\n        2. 软指标打分（回答准不准、有没有编造引用）\n    只有总分不降、高危安全题 100% 通过 -> 才允许发布",
          "en": "Rule #1: every production bug becomes a permanent eval test case\nOn every prompt, model, or tool change:\n    Re-run the eval suite:\n        1. Deterministic assertions (schema, tool calls, latency, budget)\n        2. Semantic rubric grading (accuracy, grounded citations)\n    Ship ONLY when quality holds and safety checks pass 100%"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "只测了 2 个顺风顺水的例子觉得“哇好聪明”，就直接发给用户用",
              "en": "Testing 2 happy-path examples and shipping immediately"
            },
            "good": {
              "zh": "刻意构造缺数据、工具超时、恶意诱导等 20+ 边界题作为回归基准",
              "en": "Maintain 20+ adversarial and edge-case evals as a release gate"
            }
          },
          {
            "bad": {
              "zh": "不留任何中间步骤日志，出了错只能重新猜哪里挂了",
              "en": "Logging only the final output with zero step-by-step traces"
            },
            "good": {
              "zh": "每轮记录完整 Trace（模型思考、工具入参/出参、耗时、费用）",
              "en": "Capture full step traces (args, outputs, latency, token spend) for instant replay"
            }
          }
        ],
        "checklist": [
          {
            "id": "s7-1",
            "text": {
              "zh": "能说清 Trace（追踪）和 Eval（评测）分别解决什么问题",
              "en": "Can explain what Trace and Eval each solve"
            }
          },
          {
            "id": "s7-2",
            "text": {
              "zh": "理解什么是“间接提示注入（Indirect Prompt Injection）”并知道最小权限防线",
              "en": "Understand Indirect Prompt Injection and least-privilege defenses"
            }
          },
          {
            "id": "s7-3",
            "text": {
              "zh": "能为自己的一个 Agent 想法写出至少 5 条包含边界坑点的测试题",
              "en": "Can write 5+ edge-case eval questions for your own agent idea"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "我打算做一个“自动总结陌生人发来的邮件并帮我回复”的 Agent。请你扮演安全红队专家，给我演示一种藏在邮件正文里的提示注入攻击，并教我 3 条零基础也能听懂的防御策略。",
          "en": "I want an agent that summarizes and replies to incoming emails. Act as a red-team expert: show me an indirect prompt injection hidden in an email and teach me 3 simple defenses."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Anthropic：Demystifying Evals for AI Agents",
              "en": "Anthropic: Demystifying Evals for AI Agents"
            },
            "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
          },
          {
            "title": {
              "zh": "OWASP Top 10 for LLM & Agentic Applications",
              "en": "OWASP Top 10 for LLM Applications"
            },
            "url": "https://genai.owasp.org/llm-top-10/"
          }
        ]
      },
      {
        "id": "stage-08",
        "index": "08",
        "phase": "shipping",
        "accent": "brand",
        "estimatedTime": {
          "zh": "40 分钟",
          "en": "40 min"
        },
        "title": {
          "zh": "指挥 AI 交付上线：从架构蓝图到真实产品",
          "en": "Direct AI to Ship: From Blueprint to Production"
        },
        "subtitle": {
          "zh": "不用死背语法手敲代码——学会写清蓝图、验收边界并指挥 AI 做出可上线系统",
          "en": "You don't need to hand-code boilerplate — write clear specs, guardrails, and acceptance tests so AI coding agents build reliably"
        },
        "analogy": {
          "zh": "在 AI 编程时代，你不再是逐块搬砖的泥瓦匠，而是拿着施工蓝图和验收标准的建筑总师：讲清逻辑、划清红线、让 AI 施工、按清单验收。",
          "en": "In the era of AI coding agents, you are the architect holding blueprints and inspection checklists — specify boundaries, let AI build, and verify every gate."
        },
        "tldr": {
          "zh": [
            "给 AI 编程助手（Claude Code / Cursor / Antigravity）下指令的黄金四件套：目标与非目标、架构流程图、工具权限边界、可运行验收标准。",
            "上线前必补齐四道工程保险：单次预算上限、超时与重试、流式进度反馈、关键动作人工确认。",
            "从“最小可用形态”上线（哪怕先是一个命令行工具或飞书/网页小工具），用真实用户轨迹持续迭代。"
          ],
          "en": [
            "Four essentials for directing AI coding agents: clear scope, logic flow diagram, tool/permission bounds, and verifiable acceptance tests.",
            "Four mandatory production seatbelts: spend caps, timeouts/retries, streaming status feedback, and HITL confirmation.",
            "Ship the smallest useful interface first (CLI, chat bot, or focused web page) and iterate from real traces."
          ]
        },
        "diagram": "08-production-ship",
        "simulator": null,
        "mermaid": "flowchart LR\n  SPEC[\"1. 写清一页逻辑蓝图<br/>目标 · 边界 · 验收题\"] --> AI[\"2. 指挥 AI 编程助手构建<br/>(Claude Code / Cursor)\"]\n  AI --> VERIFY[\"3. 跑验收清单与 Eval 考卷\"]\n  VERIFY -->|\"不通过：贴日志让 AI 修\"| AI\n  VERIFY -->|\"通过\"| RAIL[\"4. 加生产保险上线<br/>预算上限 · 超时 · 日志 · HITL\"]",
        "noCodeTry": {
          "zh": "实战一步到位：直接跳到下方「6 级逻辑驱动实战阶梯」，挑一个你最感兴趣的 Level，复制它的「指挥 AI 构建 Prompt」发给你的 AI 编程工具，照着验收清单亲手跑通上线！",
          "en": "Hands-on now: Pick any level in the 6-Level Logic-First Project Ladder below, copy its Agentic Build Prompt into your AI coding tool, and verify with the checklist!"
        },
        "logicPseudo": {
          "zh": "第一步：画清输入、工具、权限边界和输出格式（1 页纸）\n第二步：把蓝图 + 5 道验收测试题交给 AI 编程助手生成最小版本\n第三步：按清单逐条运行检查，遇到报错直接把完整日志喂回给 AI 修\n第四步：补齐 4 道上线保险（费用上限 / 超时熔断 / 错误日志 / 人工确认）-> 发布！",
          "en": "Step 1: Write a 1-page blueprint (inputs, tools, boundaries, output)\nStep 2: Hand the blueprint + 5 eval tests to your AI coding agent\nStep 3: Run acceptance checks; feed failures straight back to AI to fix\nStep 4: Add 4 seatbelts (cost cap, timeout, trace logs, HITL) -> Ship!"
        },
        "antiPatterns": [
          {
            "bad": {
              "zh": "对 AI 说一句“帮我做个全能超级 Agent”，既没边界也没验收标准",
              "en": "Prompting 'build me an all-in-one super agent' with no scope or acceptance tests"
            },
            "good": {
              "zh": "聚焦单一高频痛点，先交付 3 个工具以内、有明确测试题的最小闭环",
              "en": "Pick one painful workflow, cap at 3 focused tools, and define pass/fail checks upfront"
            }
          },
          {
            "bad": {
              "zh": "上线后既不限制 API 额度也不看报错，月底收到天价账单",
              "en": "Deploying with no token/spend caps or error alerts and waking up to a surprise bill"
            },
            "good": {
              "zh": "上线第一天就配置每日预算上限、单任务步数上限与异常告警",
              "en": "Set per-run step limits, daily spend caps, and error alerts on day one"
            }
          }
        ],
        "checklist": [
          {
            "id": "s8-1",
            "text": {
              "zh": "掌握向 AI 编程助手下达“蓝图 + 边界 + 验收题”的四件套方法",
              "en": "Can write a 4-part spec (goal, flow, boundaries, evals) for an AI coding agent"
            }
          },
          {
            "id": "s8-2",
            "text": {
              "zh": "检查过上线必配的四道保险（预算上限、超时重试、Trace、HITL）",
              "en": "Checked all 4 production seatbelts before launch"
            }
          },
          {
            "id": "s8-3",
            "text": {
              "zh": "至少选定实战阶梯中的 1 个项目，指挥 AI 跑通并完成全部验收项",
              "en": "Shipped and verified at least 1 level from the Project Ladder with AI"
            }
          }
        ],
        "aiTutorPrompt": {
          "zh": "我有一个想用 AI 做出来的 Agent 点子，请你先问我 4 个关键问题（场景、工具、最怕出的错、怎么算成功），然后帮我整理成一份可以直接发给 Claude Code / Cursor 执行的一页施工蓝图。",
          "en": "I have an idea for an agent I want to build with AI. Ask me 4 clarifying questions (scenario, tools, worst failure mode, success criteria), then turn my answers into a 1-page build spec for Claude Code / Cursor."
        },
        "officialDocs": [
          {
            "title": {
              "zh": "Agentrib 工作室：生产级 Agent 与 AI-Native 工程实践",
              "en": "Agentrib Studio: Production Agents & AI-Native Engineering"
            },
            "url": "https://agentrib.com/"
          }
        ]
      }
    ]
  },
  "videos": {
    "updatedAt": "2026-12-22",
    "originalChannel": {
      "platform": "bilibili",
      "name": {
        "zh": "Agentrib 官方 B 站频道",
        "en": "Agentrib Official Bilibili"
      },
      "handle": "UID 1652078084",
      "url": "https://space.bilibili.com/1652078084",
      "desc": {
        "zh": "Agentrib 工作室原创图解与动画精讲合集，持续更新中。",
        "en": "Agentrib Studio's original visual & animated agent breakdowns on Bilibili."
      }
    },
    "videos": [
      {
        "id": "vid-agentrib-home",
        "stageId": "stage-00",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "original-slot",
        "isOriginalSlot": true,
        "creator": "Agentrib 官方频道",
        "title": {
          "zh": "【Agentrib 原创合集】零基础图解 AI Agent 全系列入口",
          "en": "[Agentrib Original] Visual AI Agent Series on Bilibili"
        },
        "duration": "持续更新",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "关注 Agentrib 官方 B 站空间，获取同步配套的图解与动画视频讲解（后续每期单集 BV 号将直接绑定到各阶段）。",
          "en": "Follow Agentrib's official Bilibili channel for companion animated visual walkthroughs synced with this roadmap."
        },
        "url": "https://space.bilibili.com/1652078084",
        "searchFallbackUrl": "https://space.bilibili.com/1652078084"
      },
      {
        "id": "vid-s0-zh-1",
        "stageId": "stage-00",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "李宏毅（台大公开课）",
        "title": {
          "zh": "李宏毅 AI Agent 原理科普（B 站高播放精选）",
          "en": "Hung-yi Lee: AI Agent Fundamentals (Bilibili Top Views)"
        },
        "duration": "约 45–90 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "用极其通俗的日常比喻讲清大模型为什么能规划、用工具并自主行动，零基础入坑天花板。",
          "en": "Renowned beginner-friendly visual explanation of how LLMs become goal-directed agents."
        },
        "url": "https://search.bilibili.com/all?keyword=%E6%9D%8E%E5%AE%8F%E6%AF%85%20AI%20Agent&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=%E6%9D%8E%E5%AE%8F%E6%AF%85%20AI%20Agent&order=click"
      },
      {
        "id": "vid-s0-en-1",
        "stageId": "stage-00",
        "lang": "en",
        "platform": "youtube",
        "linkType": "direct",
        "creator": "Andrej Karpathy",
        "title": {
          "zh": "大语言模型深度科普（理解 Agent 大脑的必修课）",
          "en": "Deep Dive into LLMs like ChatGPT"
        },
        "duration": "3:31:00",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "从零建立对 Token、上下文窗口、工具调用与思维链的直觉认知，建议配合字幕按章节跳看。",
          "en": "The clearest intuitive tour of tokens, context windows, tool use, and reasoning — watch by chapters."
        },
        "url": "https://www.youtube.com/watch?v=EWvNQjAaOHw",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=Andrej+Karpathy+Deep+Dive+into+LLMs+like+ChatGPT"
      },
      {
        "id": "vid-s1-zh-1",
        "stageId": "stage-01",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "一图看懂 ReAct 循环与 Function Calling 工具调用原理",
          "en": "ReAct Loop & Function Calling Explained Visually (Bilibili)"
        },
        "duration": "约 15–30 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "按播放量精选图解视频，快速看懂大模型如何输出 JSON 调用外部工具并形成闭环。",
          "en": "Top-viewed visual walkthroughs of the Observe-Think-Act loop and structured JSON tool calls."
        },
        "url": "https://search.bilibili.com/all?keyword=AI%20Agent%20Function%20Calling%20ReAct%20%E5%8E%9F%E7%90%86&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=AI%20Agent%20Function%20Calling%20ReAct%20%E5%8E%9F%E7%90%86&order=click"
      },
      {
        "id": "vid-s1-en-1",
        "stageId": "stage-01",
        "lang": "en",
        "platform": "youtube",
        "linkType": "channel",
        "creator": "Anthropic Official",
        "title": {
          "zh": "Anthropic 官方频道：Building Effective Agents 与工具调用精讲",
          "en": "Anthropic Official: Building Effective Agents & Tool Use"
        },
        "duration": "专题合集",
        "level": "logic",
        "keyTakeaway": {
          "zh": "一手官方工程师拆解如何用简单可靠的循环和工具说明书替代复杂黑盒框架。",
          "en": "First-party talks by Anthropic engineers on simple, reliable loops and clean tool contracts."
        },
        "url": "https://www.youtube.com/@anthropic-ai/search?query=agents",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=Anthropic+Building+Effective+Agents"
      },
      {
        "id": "vid-s2-zh-1",
        "stageId": "stage-02",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "上下文工程（Context Engineering）与 Agent 记忆系统图解",
          "en": "Context Engineering & Agent Memory Visualized (Bilibili)"
        },
        "duration": "约 20–40 分钟",
        "level": "logic",
        "keyTakeaway": {
          "zh": "搞懂短期上下文、RAG 检索、长效记忆和上下文压缩如何在长对话里保持 AI 聪明。",
          "en": "Clear Chinese explanations of working context, RAG retrieval, persistent memory, and compaction."
        },
        "url": "https://search.bilibili.com/all?keyword=Context%20Engineering%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B%20Agent%20Memory&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=Context%20Engineering%20Agent%20Memory&order=click"
      },
      {
        "id": "vid-s2-en-1",
        "stageId": "stage-02",
        "lang": "en",
        "platform": "youtube",
        "linkType": "curated-search",
        "creator": "AI Engineer Summit",
        "title": {
          "zh": "AI Engineer 官方峰会：Context Engineering 实战演讲",
          "en": "AI Engineer: Context Engineering for Production Agents"
        },
        "duration": "约 25 分钟",
        "level": "logic",
        "keyTakeaway": {
          "zh": "一线工程师分享为什么上下文策划比堆砌 Prompt 更决定 Agent 成败。",
          "en": "Practitioner talks on why curating context beats cramming system prompts."
        },
        "url": "https://www.youtube.com/@aiDotEngineer/search?query=context%20engineering",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=AI+Engineer+Context+Engineering+Agents"
      },
      {
        "id": "vid-s3-zh-1",
        "stageId": "stage-03",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "Claude Code 与 OpenClaw 架构拆解及保姆级入门体验",
          "en": "Claude Code & OpenClaw Harness Walkthrough (Bilibili)"
        },
        "duration": "约 30–60 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "直观看懂现代 Agent 外壳如何管文件、跑命令、配权限、防误删并接管日常任务。",
          "en": "Step-by-step Chinese demos of modern coding and local personal agent harnesses."
        },
        "url": "https://search.bilibili.com/all?keyword=Claude%20Code%20OpenClaw%20%E6%95%99%E7%A8%8B%20%E6%9E%B6%E6%9E%84&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=Claude%20Code%20%E6%95%99%E7%A8%8B&order=click"
      },
      {
        "id": "vid-s3-en-1",
        "stageId": "stage-03",
        "lang": "en",
        "platform": "youtube",
        "linkType": "direct",
        "creator": "Anthropic Engineering & Lex Fridman",
        "title": {
          "zh": "Anthropic 工程团队亲授：如何与 Claude Code 协作开发",
          "en": "How to Program with Claude Code | Anthropic Engineering Team"
        },
        "duration": "深度访谈",
        "level": "logic",
        "keyTakeaway": {
          "zh": "直接听 Claude Code 缔造者讲清 Harness 设计哲学、子任务委派与权限安全。",
          "en": "Hear directly from the Claude Code builders on harness design, verification loops, and safety."
        },
        "url": "https://www.youtube.com/watch?v=Ghu6Od2nCuA",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=How+to+program+with+Claude+Code+Anthropic"
      },
      {
        "id": "vid-s4-zh-1",
        "stageId": "stage-04",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "Multi-Agent 多智能体协作模式对比：路由、主管与评审闭环",
          "en": "Multi-Agent Patterns: Router, Supervisor & Evaluator (Bilibili)"
        },
        "duration": "约 20–35 分钟",
        "level": "logic",
        "keyTakeaway": {
          "zh": "对比不同多智能体编排结构，搞懂为什么“明确分工 + 上下文隔离”远胜自由群聊。",
          "en": "Visual comparison of structured multi-agent topologies vs. chatty swarms."
        },
        "url": "https://search.bilibili.com/all?keyword=Multi-Agent%20%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8D%8F%E4%BD%9C%20%E6%9E%B6%E6%9E%84&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8E%9F%E7%90%86&order=click"
      },
      {
        "id": "vid-s4-en-1",
        "stageId": "stage-04",
        "lang": "en",
        "platform": "youtube",
        "linkType": "channel",
        "creator": "Hung-yi Lee (NTU)",
        "title": {
          "zh": "李宏毅 YouTube 官方频道：生成式 AI 与多智能体最新课程",
          "en": "Hung-yi Lee Official Channel: Generative AI & Multi-Agent Lectures"
        },
        "duration": "系列公开课",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "官方原版高清更新最快，图解丰富，适合系统化补齐多智能体与规划原理。",
          "en": "Official NTU lecture series with clear slides and visual intuition on planning and multi-agent systems."
        },
        "url": "https://www.youtube.com/@HungyiLeeNTU/search?query=Agent",
        "searchFallbackUrl": "https://www.youtube.com/@HungyiLeeNTU"
      },
      {
        "id": "vid-s5-zh-1",
        "stageId": "stage-05",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "十分钟动画看懂 MCP 协议、Agent Skills 与 A2A 区别",
          "en": "MCP, Agent Skills & A2A Explained Visually (Bilibili)"
        },
        "duration": "约 10–25 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "零基础最直观的“USB-C 接口 + 岗位手册”视频拆解，看完立刻分清三大生态概念。",
          "en": "Fast visual Chinese explainer separating MCP connectivity, Skills playbooks, and A2A collaboration."
        },
        "url": "https://search.bilibili.com/all?keyword=MCP%20%E5%8D%8F%E8%AE%AE%20Agent%20Skills%20%E5%8E%9F%E7%90%86&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=MCP%E5%8D%8F%E8%AE%AE%20%E6%95%99%E7%A8%8B&order=click"
      },
      {
        "id": "vid-s5-en-1",
        "stageId": "stage-05",
        "lang": "en",
        "platform": "youtube",
        "linkType": "direct",
        "creator": "Google Cloud Tech",
        "title": {
          "zh": "Google Cloud Tech：动画图解 MCP 协议到底怎么工作",
          "en": "How Model Context Protocol (MCP) Actually Works"
        },
        "duration": "约 12 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "节奏紧凑、动画极清晰的官方原理片，最适合零基础 10 分钟内看懂 Client/Server 通信。",
          "en": "Crisp, animated breakdown of MCP hosts, clients, servers, tools, and resources."
        },
        "url": "https://www.youtube.com/watch?v=dyt-bhxrrbk",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=How+Model+Context+Protocol+MCP+actually+works"
      },
      {
        "id": "vid-s5-en-2",
        "stageId": "stage-05",
        "lang": "en",
        "platform": "youtube",
        "linkType": "direct",
        "creator": "Anthropic (Mahesh Murag)",
        "title": {
          "zh": "Anthropic 官方工作坊：用 MCP 构建生产级 Agent",
          "en": "Building Agents with Model Context Protocol — Full Workshop"
        },
        "duration": "完整工作坊",
        "level": "deep-dive",
        "keyTakeaway": {
          "zh": "MCP 核心作者亲讲协议设计理念、安全边界与生态演进方向。",
          "en": "Deep-dive workshop from Anthropic on MCP architecture, security boundaries, and real agent integrations."
        },
        "url": "https://www.youtube.com/watch?v=kQmXtrmQ5Zg",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=Building+Agents+with+Model+Context+Protocol+Mahesh+Murag"
      },
      {
        "id": "vid-s6-zh-1",
        "stageId": "stage-06",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "Browser Use 与 Computer Use 实操演示：让 AI 自己操作网页和电脑",
          "en": "Browser Use & Computer Use Live Demos (Bilibili)"
        },
        "duration": "约 15–30 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "通过真实录屏演示直观理解网页元素标注、视觉点击和异常接管机制。",
          "en": "Live visual demos showing DOM element tagging, GUI clicks, and failure recovery."
        },
        "url": "https://search.bilibili.com/all?keyword=browser-use%20Computer%20Use%20Agent%20%E6%BC%94%E7%A4%BA&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=browser-use%20%E6%95%99%E7%A8%8B&order=click"
      },
      {
        "id": "vid-s6-en-1",
        "stageId": "stage-06",
        "lang": "en",
        "platform": "youtube",
        "linkType": "curated-search",
        "creator": "Anthropic / Browser Use",
        "title": {
          "zh": "Computer Use 与浏览器 Agent 官方演示合集",
          "en": "Computer Use & Browser Agent Official Demos"
        },
        "duration": "约 10–20 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "查看一手官方演示与边界说明，理解哪些操作适合 GUI 自动化、哪些必须走人工确认。",
          "en": "Official demos highlighting perception loops, latency realities, and safety handoffs."
        },
        "url": "https://www.youtube.com/@anthropic-ai/search?query=computer%20use",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=Anthropic+Computer+Use+browser-use+demo"
      },
      {
        "id": "vid-s7-zh-1",
        "stageId": "stage-07",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站高播精选",
        "title": {
          "zh": "AI Agent 评测（Eval）、链路追踪与提示注入攻防入门",
          "en": "Agent Evals, Tracing & Prompt Injection Safety (Bilibili)"
        },
        "duration": "约 20–40 分钟",
        "level": "logic",
        "keyTakeaway": {
          "zh": "搞懂为什么不能“凭感觉改 Prompt”，学会看 Trace 面板并识别常见安全注入套路。",
          "en": "Learn how to inspect execution traces, run regression evals, and spot prompt injection traps."
        },
        "url": "https://search.bilibili.com/all?keyword=AI%20Agent%20Eval%20%E8%AF%84%E6%B5%8B%20Prompt%20Injection%20%E5%AE%89%E5%85%A8&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=AI%20Agent%20%E8%AF%84%E6%B5%8B%20Trace&order=click"
      },
      {
        "id": "vid-s7-en-1",
        "stageId": "stage-07",
        "lang": "en",
        "platform": "youtube",
        "linkType": "curated-search",
        "creator": "AI Engineer Summit",
        "title": {
          "zh": "AI Engineer：生产级 Agent 评测体系搭建分享",
          "en": "AI Engineer: Practical Agent Evals & Observability"
        },
        "duration": "约 25 分钟",
        "level": "deep-dive",
        "keyTakeaway": {
          "zh": "实战总结如何从 20 道真实用户难题起步建立自动化回归评测飞轮。",
          "en": "How engineering teams turn real production bugs into fast automated eval flywheels."
        },
        "url": "https://www.youtube.com/@aiDotEngineer/search?query=evals",
        "searchFallbackUrl": "https://www.youtube.com/results?search_query=AI+Engineer+Agent+Evals+Observability"
      },
      {
        "id": "vid-s8-zh-1",
        "stageId": "stage-08",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "curated-search",
        "creator": "B 站实战精选",
        "title": {
          "zh": "从 0 到 1 打造并上线一个自己的 AI Agent（含 AI 协作开发实战）",
          "en": "Ship Your First Real AI Agent End-to-End (Bilibili)"
        },
        "duration": "约 30–60 分钟",
        "level": "beginner",
        "keyTakeaway": {
          "zh": "跟着完整演示走通“定义蓝图 → 指挥 AI 构建 → 联调验证 → 部署上线”的最后一公里。",
          "en": "Follow an end-to-end build from blueprint to verification and live deployment."
        },
        "url": "https://search.bilibili.com/all?keyword=AI%20Agent%20%E4%BB%8E0%E5%88%B01%20%E5%AE%9E%E6%88%98%20%E4%B8%8A%E7%BA%BF&order=click",
        "searchFallbackUrl": "https://search.bilibili.com/all?keyword=AI%20Agent%20%E5%AE%9E%E6%88%98%20%E4%BB%8E0%E5%88%B01&order=click"
      },
      {
        "id": "vid-s8-original",
        "stageId": "stage-08",
        "lang": "zh",
        "platform": "bilibili",
        "linkType": "original-slot",
        "isOriginalSlot": true,
        "creator": "Agentrib 官方频道",
        "title": {
          "zh": "【Agentrib 实战槽位】用 AI 交付生产级 Agent 完整复盘",
          "en": "[Agentrib Original Slot] Shipping Production Agents with AI"
        },
        "duration": "敬请期待",
        "level": "logic",
        "keyTakeaway": {
          "zh": "结合 Agentrib 四款在线自研产品经验，分享真实交付中如何避坑、控成本与做验收。",
          "en": "Lessons from Agentrib's four live products on guardrails, cost caps, and shipping to production."
        },
        "url": "https://space.bilibili.com/1652078084",
        "searchFallbackUrl": "https://space.bilibili.com/1652078084"
      }
    ]
  },
  "projects": {
    "updatedAt": "2026-12-22",
    "philosophy": {
      "zh": "不用从零手敲几百行样板代码——先看懂逻辑流，再用现成工具体验，最后复制下方“AI 构建蓝图 Prompt”交给 Claude Code / Cursor / Antigravity 生成并按清单验收！",
      "en": "Skip hand-typing boilerplate — understand the logic flow, try the no-code mental model, then paste the AI Build Blueprint into Claude Code / Cursor / Antigravity and verify every check."
    },
    "levels": [
      {
        "id": "level-01",
        "level": "L1",
        "stageRef": "stage-01",
        "difficulty": {
          "zh": "入门 · 15 分钟",
          "en": "Starter · 15 min"
        },
        "title": {
          "zh": "智能计算与单位换算助手",
          "en": "Reliable Calculator & Unit Agent"
        },
        "goal": {
          "zh": "验证最小 Agent 循环：遇到算术绝不靠大模型心算瞎猜，强制走工具校验与报错重试。",
          "en": "Prove the minimal agent loop: never let the model guess math — enforce strict tool schema + error recovery."
        },
        "logicFlow": {
          "zh": [
            "接收自然语言算式",
            "模型输出严格 JSON 参数",
            "安全计算器执行并返回结果",
            "格式错误时自动提示重试"
          ],
          "en": [
            "Receive user math query",
            "Emit typed JSON tool call",
            "Execute safe calculator",
            "Feed schema error back on retry"
          ]
        },
        "noCodePath": {
          "zh": "先在上方「微模拟器 01」完整跑通正常计算 + 除零错误自救两个分支。",
          "en": "Walk through both the normal call and divide-by-zero recovery inside Simulator 01."
        },
        "aiBuildPrompt": {
          "zh": "请帮我做一个极简的“计算与单位换算 Agent”（单文件可运行，零重型框架）。\n要求：\n1. 只提供 2 个工具：safe_calc(expression) 和 convert_unit(value, from_unit, to_unit)，禁止使用危险 eval。\n2. 严格校验参数类型，若除零或单位不支持，把清晰报错返回给模型让它自行修正。\n3. 设置最多 5 步循环上限，并打印每一步的 Thought / Tool Call / Observation。\n4. 附带 5 条自动验收测试用例（含 1 条故意除零、1 条非法单位）。",
          "en": "Build a minimal single-file Calculator & Unit Conversion Agent with zero heavy frameworks.\nRequirements:\n1. Expose only 2 tools: safe_calc(expression) and convert_unit(value, from_unit, to_unit) — no unsafe eval.\n2. Validate arguments strictly; return clear errors back into the loop on invalid units or divide-by-zero.\n3. Enforce max_steps=5 and print every step's trace.\n4. Include 5 automated acceptance tests (including divide-by-zero and invalid unit recovery)."
        },
        "acceptanceChecks": {
          "zh": [
            "问它 19873 * 48291 时，必须调用计算工具而非凭记忆心算",
            "输入“100 除以 0”时，不会程序崩溃，而是温和提示并安全结束",
            "终端清晰打印每一步调用日志，且永不超过 5 轮"
          ],
          "en": [
            "Calls the calculator tool instead of guessing 19873 * 48291",
            "Handles division by zero gracefully without crashing",
            "Logs every loop step clearly and never exceeds 5 steps"
          ]
        }
      },
      {
        "id": "level-02",
        "level": "L2",
        "stageRef": "stage-02",
        "difficulty": {
          "zh": "入门 · 30 分钟",
          "en": "Starter · 30 min"
        },
        "title": {
          "zh": "带来源引用的联网调研助手",
          "en": "Cited Web Research Agent"
        },
        "goal": {
          "zh": "学会控制上下文噪音：搜索结果先读摘要再挑 2–3 篇深读，最终结论每句带可点击来源。",
          "en": "Master context hygiene: scan search snippets first, read only 2–3 top sources, and ground every claim with citations."
        },
        "logicFlow": {
          "zh": [
            "把宽泛问题拆成 2–3 个搜索词",
            "只取前 5 条摘要筛选高相关页面",
            "精简提取关键事实防 Context 撑爆",
            "输出结构化简报 + 原始链接引用"
          ],
          "en": [
            "Split query into 2–3 searches",
            "Filter top snippets first",
            "Extract compact facts to prevent rot",
            "Output brief with verified citations"
          ]
        },
        "noCodePath": {
          "zh": "在「微模拟器 02」体验直接塞整页网页 vs 先筛摘要的上下文差异，再用 Perplexity / ChatGPT 联网模式对照体验。",
          "en": "Compare raw HTML dumps vs. progressive disclosure in Simulator 02 before building."
        },
        "aiBuildPrompt": {
          "zh": "请帮我构建一个“带来源引用的轻量调研 Agent”。\n逻辑要求：\n1. 工具分两级：search_titles(query) 只返回标题+简介+URL；read_excerpt(url) 自动去除导航栏并限制最多返回 1500 字。\n2. 最多检索 3 轮，严禁编造未读过的链接。\n3. 输出 Markdown 简报，每个核心观点末尾必须标注 [来源编号] 并附真实 URL。\n4. 统计并打印本次调研的总步数和总字符数。",
          "en": "Build a lightweight Cited Web Research Agent.\nLogic:\n1. Split tools into search_titles(query) (metadata only) and read_excerpt(url) (cleaned text capped at 1,500 chars).\n2. Cap at 3 search rounds and forbid uncited claims.\n3. Output a concise Markdown brief where every key claim links to a fetched URL.\n4. Print step count and total context size."
        },
        "acceptanceChecks": {
          "zh": [
            "输出中的每一个 URL 都真实存在于搜索结果中，无凭空捏造",
            "遇到打不开的网页能自动跳过并改读下一篇",
            "单篇长网页不会撑爆上下文窗口"
          ],
          "en": [
            "Every cited URL actually came from the tool output (zero hallucinated links)",
            "Skips unreachable pages gracefully and continues",
            "Long web pages are trimmed cleanly before entering context"
          ]
        }
      },
      {
        "id": "level-03",
        "level": "L3",
        "stageRef": "stage-02",
        "difficulty": {
          "zh": "基础 · 40 分钟",
          "en": "Core · 40 min"
        },
        "title": {
          "zh": "个人文档问答助手（防幻觉版）",
          "en": "Grounded Document QA Agent"
        },
        "goal": {
          "zh": "理解 RAG 检索与“不知道就诚实说不知道”的防幻觉机制，告别胡编乱造。",
          "en": "Understand chunking, retrieval, citation pinning, and honest abstention when the answer isn't in the docs."
        },
        "logicFlow": {
          "zh": [
            "把文档按章节切块并记下页码/文件名",
            "先搜目录再取最相关的 3 个片段",
            "仅基于片段作答并附原文定位",
            "文档没写时明确回答“未找到依据”"
          ],
          "en": [
            "Chunk docs with file/page metadata",
            "Retrieve top-3 relevant passages",
            "Answer strictly with source quotes",
            "Abstain honestly if unsupported"
          ]
        },
        "noCodePath": {
          "zh": "先用 NotebookLM 上传 2 份自己的 PDF，故意问一个文档里完全没提过的问题，观察它是如何拒答与标注引用的。",
          "en": "Upload 2 PDFs to NotebookLM and ask one unanswerable question to observe grounded citations and abstention."
        },
        "aiBuildPrompt": {
          "zh": "请帮我搭建一个“本地 Markdown/PDF 文件夹防幻觉问答 Agent”。\n逻辑要求：\n1. 启动时将 docs/ 下的文档按段落切块，保留文件名与标题路径。\n2. 提供 list_docs() 和 search_chunks(query, top_k=4) 两个工具。\n3. 回答必须附带 [文件名 · 段落标题] 溯源；若检索片段不含答案，必须明确回复“现有资料中未找到相关依据”，严禁自由发挥。\n4. 附带 3 道测试题（2 道文档内有答案，1 道文档外陷阱题检验是否会瞎编）。",
          "en": "Build a Grounded Local Docs QA Agent for a docs/ folder.\nLogic:\n1. Chunk Markdown/PDF files preserving filename and section heading.\n2. Expose list_docs() and search_chunks(query, top_k=4).\n3. Cite [file · section] on every answer; reply 'Not found in provided docs' when unsupported.\n4. Include 3 tests (2 answerable + 1 out-of-scope abstention trap)."
        },
        "acceptanceChecks": {
          "zh": [
            "文档内的问题能准确回答并标出对应文件名与章节",
            "故意问文档里没有的事，能坦诚拒答而不瞎编",
            "新增一篇文档后重新检索能立刻查到"
          ],
          "en": [
            "Answers in-doc questions with exact file and heading citations",
            "Refuses to hallucinate on out-of-scope trap questions",
            "Picks up newly added files cleanly"
          ]
        }
      },
      {
        "id": "level-04",
        "level": "L4",
        "stageRef": "stage-04",
        "difficulty": {
          "zh": "进阶 · 45 分钟",
          "en": "Intermediate · 45 min"
        },
        "title": {
          "zh": "自动化变更审查助手（合同/文档/代码通用）",
          "en": "Diff & Risk Review Agent"
        },
        "goal": {
          "zh": "实践“干活与评审分离”和结构化输出：自动阅读前后修改差异，按高/中/低风险分级提醒。",
          "en": "Practice structured risk ranking and reviewer separation across code diffs, contracts, or policy drafts."
        },
        "logicFlow": {
          "zh": [
            "读取两版文件差异（Diff）",
            "按安全/逻辑/边界规则逐条扫描",
            "只输出高/中/低风险分级清单",
            "给出具体修改建议与验证项"
          ],
          "en": [
            "Read exact diff between v1 and v2",
            "Scan against checklist rules",
            "Rank High/Medium/Low risks",
            "Suggest concrete fixes & checks"
          ]
        },
        "noCodePath": {
          "zh": "把两版合同草稿或文章修改记录贴给 AI，同时附上你自定义的 5 条《审查红线清单》，体会结构化审查与笼统说“帮我看看”的天壤之别。",
          "en": "Paste two versions of a contract or doc plus a 5-item red-line checklist into an assistant and compare against a vague 'please review this' prompt."
        },
        "aiBuildPrompt": {
          "zh": "请帮我做一个“变更风险审查 Agent”，支持读取 git diff 或两个文本文件的差异。\n逻辑要求：\n1. 工具只读：get_diff()、read_file_context(file, line_range)，禁止修改原文件。\n2. 将发现的问题按 P0（高危必改）/ P1（逻辑隐患）/ P2（优化建议）结构化输出，每条必须指出具体文件、行号与修复建议。\n3. 若没有高危问题，明确说明通过，不要为了凑字数强行挑刺。\n4. 内置一份可自定义的 rules.md 审查清单（Skills 思路）。",
          "en": "Build a read-only Diff Risk Review Agent for git diff or two text files.\nLogic:\n1. Read-only tools only: get_diff() and read_file_context(file, lines).\n2. Output findings ranked P0/P1/P2 with exact locations and concrete fixes.\n3. Explicitly approve clean diffs instead of inventing nitpicks.\n4. Load customizable review rules from rules.md (Skills pattern)."
        },
        "acceptanceChecks": {
          "zh": [
            "能准确揪出故意埋入的高危错误（如删库命令、漏掉校验或错别金额）",
            "面对完全没问题的改动，能干净放行不强行编造废话",
            "全程只读，绝不私自改动原文件"
          ],
          "en": [
            "Catches a planted high-risk bug or policy flaw accurately",
            "Cleanly approves a valid diff without fabricated nitpicks",
            "Strictly read-only — never mutates target files"
          ]
        }
      },
      {
        "id": "level-05",
        "level": "L5",
        "stageRef": "stage-06",
        "difficulty": {
          "zh": "进阶 · 60 分钟",
          "en": "Intermediate · 60 min"
        },
        "title": {
          "zh": "带安全围栏的浏览器信息采集助手",
          "en": "Fenced Browser Extraction Agent"
        },
        "goal": {
          "zh": "掌握网页元素观察、结构化提取、域名白名单与人工接管点设计。",
          "en": "Combine DOM observation, structured table extraction, domain allowlists, and human-handoff checkpoints."
        },
        "logicFlow": {
          "zh": [
            "打开白名单公开网页",
            "读取 DOM 结构并翻页定位",
            "遇登录/验证码立刻暂停提醒人工",
            "导出清洗后的 CSV / Markdown 表格"
          ],
          "en": [
            "Open allowlisted public URL",
            "Inspect compact DOM & paginate",
            "Pause for human on login/CAPTCHA",
            "Export verified CSV / Markdown table"
          ]
        },
        "noCodePath": {
          "zh": "体验 browser-use 开源演示或浏览器内建 Agent，观察它如何在公开文档站提取数据并避开广告弹窗。",
          "en": "Try a browser-use demo on a public site and watch how it handles dynamic popups and pagination."
        },
        "aiBuildPrompt": {
          "zh": "请帮我基于 Playwright 做一个“带安全围栏的公开网页采集 Agent”。\n逻辑要求：\n1. 启动时必须配置 allowed_domains 白名单，禁止跳转到白名单外域名。\n2. 仅允许只读浏览操作（打开、滚动、点击分页、提取文本），严禁自动填写密码或点击支付按钮。\n3. 检测到登录墙或验证码时自动截图保存并暂停，提示人工处理。\n4. 采集完成后做字段非空校验，并导出为结构化 JSON 和 Markdown 表格。",
          "en": "Build a Fenced Public Web Extraction Agent using Playwright.\nLogic:\n1. Enforce an explicit allowed_domains allowlist.\n2. Allow read-only navigation only (open, scroll, paginate, extract) — forbid password/payment clicks.\n3. Detect login walls or CAPTCHAs, save a screenshot, and pause for human handoff.\n4. Validate non-empty fields and export JSON + Markdown."
        },
        "acceptanceChecks": {
          "zh": [
            "尝试跳转白名单外网站时会被安全规则直接拦截",
            "遇到弹窗或异常页面会留存截图和日志，不会无声卡死",
            "导出表格字段齐全，可直接打开阅读"
          ],
          "en": [
            "Blocks navigation outside the domain allowlist",
            "Captures screenshot & log on unexpected pages instead of hanging silently",
            "Outputs a clean, validated Markdown/JSON table"
          ]
        }
      },
      {
        "id": "level-06",
        "level": "L6",
        "stageRef": "stage-08",
        "difficulty": {
          "zh": "综合 · 1 周末",
          "en": "Capstone · 1 Weekend"
        },
        "title": {
          "zh": "个人专属 Agent Harness（工具 + Skills + 护栏 + Eval）",
          "en": "Personal Agent Harness Capstone"
        },
        "goal": {
          "zh": "把 9 个阶段融会贯通：打造一个可挂载 MCP、按需加载 Skills、带审批门控和 10 题回归评测的个人助理。",
          "en": "Bring all 9 stages together into a personal harness with pluggable MCP tools, on-demand Skills, HITL gates, and a 10-case eval suite."
        },
        "logicFlow": {
          "zh": [
            "加载用户目标与可插拔 MCP/Skills",
            "运行循环并自动压缩超长上下文",
            "高危写操作触发人工确认门控",
            "落盘全链路 Trace 并跑通 10 道 Eval"
          ],
          "en": [
            "Load goal + pluggable MCP/Skills",
            "Run loop with auto context compaction",
            "Gate destructive actions via HITL",
            "Persist full traces & run 10 evals"
          ]
        },
        "noCodePath": {
          "zh": "先在「微模拟器 03」演练完整的 MCP + Skills + HITL 流程，再打开 Claude Code / OpenClaw 亲自写一个自定义 `SKILL.md` 跑通一个日常真实任务。",
          "en": "Test the full MCP + Skills + HITL flow in Simulator 03, then author one custom SKILL.md inside Claude Code or OpenClaw for a real daily workflow."
        },
        "aiBuildPrompt": {
          "zh": "请帮我搭建一个极简但完整的“个人 Agent Harness 原型”。\n架构要求：\n1. 模块清晰分为 4 个文件：loop（核心循环与上下文压缩）、tools（可插拔工具与权限等级）、skills（从 skills/*.md 按需加载）、eval（10 道自动化测试题）。\n2. 权限分级：read 类自动放行；write/exec 类必须命令行交互确认 [y/N]。\n3. 每次运行自动把完整轨迹保存到 traces/ 目录，包含耗时、步数与 Token 估算。\n4. 配置单次最大 12 步和预算熔断阈值，附带清晰 README 说明怎么运行测试。",
          "en": "Build a clean, modular Personal Agent Harness prototype.\nArchitecture:\n1. Separate 4 modules: loop (agent loop + context compaction), tools (typed tools + permission levels), skills (on-demand loader for skills/*.md), and eval (10 automated regression checks).\n2. Permission policy: auto-allow read tools; require [y/N] HITL confirmation for write/exec tools.\n3. Persist full step traces (latency, steps, token estimate) under traces/.\n4. Enforce max_steps=12 and spend cap, with one-command eval verification."
        },
        "acceptanceChecks": {
          "zh": [
            "往 skills/ 目录放入新 SOP 文件，无需改主代码就能被按需识别加载",
            "触发文件写入或删除前必定弹出确认提示，拒绝后能安全降级",
            "traces/ 里留存完整回放记录，且 10 道 Eval 测试全部绿灯通过"
          ],
          "en": [
            "Adding a new file to skills/ is discovered on demand without editing core code",
            "Write/delete actions pause for HITL confirmation and abort cleanly if denied",
            "Full traces are saved to traces/ and all 10 evals pass"
          ]
        }
      }
    ]
  },
  "radar": {
    "updatedAt": "2026-12-22",
    "roadmapVersion": "2026.Q4",
    "ringMeta": {
      "adopt": {
        "label": {
          "zh": "ADOPT · 立即掌握",
          "en": "ADOPT · Learn Now"
        },
        "desc": {
          "zh": "已成为 2026 年生产级 Agent 标配的主流范式与协议。",
          "en": "Battle-tested standards every builder should adopt today."
        }
      },
      "trial": {
        "label": {
          "zh": "TRIAL · 实战试点",
          "en": "TRIAL · Worth Trying"
        },
        "desc": {
          "zh": "生态快速成熟，适合在新项目中积极探索和验证。",
          "en": "Fast-maturing capabilities ready for focused pilot projects."
        }
      },
      "assess": {
        "label": {
          "zh": "ASSESS · 前沿追踪",
          "en": "ASSESS · Watch Closely"
        },
        "desc": {
          "zh": "代表下一代演进方向，保持关注并理解核心逻辑即可。",
          "en": "Next-wave breakthroughs worth tracking conceptually."
        }
      },
      "hold": {
        "label": {
          "zh": "HOLD · 谨慎避坑",
          "en": "HOLD · Avoid / Legacy"
        },
        "desc": {
          "zh": "已被新范式替代或极易在生产环境翻车的旧套路。",
          "en": "Legacy patterns that reliably break or burn budget in production."
        }
      }
    },
    "quadrants": [
      {
        "id": "radar-harness",
        "ring": "adopt",
        "tag": "Harness",
        "name": {
          "zh": "Agent Harness 工程外壳",
          "en": "Agent Harness Engineering"
        },
        "summary": {
          "zh": "围绕模型构建工具契约、沙箱隔离、权限门控、上下文压缩与轨迹回放。",
          "en": "Deterministic outer loops managing tools, sandboxes, permissions, compaction, and replay."
        }
      },
      {
        "id": "radar-context",
        "ring": "adopt",
        "tag": "Context",
        "name": {
          "zh": "上下文工程与 Compaction",
          "en": "Context Engineering & Compaction"
        },
        "summary": {
          "zh": "用渐进式披露、前缀缓存与状态摘要替代“超长系统提示词”。",
          "en": "Progressive disclosure, prompt caching, and state compaction instead of giant static prompts."
        }
      },
      {
        "id": "radar-mcp",
        "ring": "adopt",
        "tag": "Protocol",
        "name": {
          "zh": "MCP（模型上下文协议）",
          "en": "MCP (Model Context Protocol)"
        },
        "summary": {
          "zh": "连接模型与外部数据/工具的通用 USB-C 标准。",
          "en": "The universal USB-C protocol connecting agents to tools and data sources."
        }
      },
      {
        "id": "radar-skills",
        "ring": "adopt",
        "tag": "Packaging",
        "name": {
          "zh": "模块化 Skills（SKILL.md）",
          "en": "Modular Agent Skills (SKILL.md)"
        },
        "summary": {
          "zh": "把垂类工作流与避坑经验打包为按需加载的技能包。",
          "en": "Reusable domain workflows loaded progressively on demand."
        }
      },
      {
        "id": "radar-evals",
        "ring": "adopt",
        "tag": "Eval",
        "name": {
          "zh": "Eval 与 Trace 优先开发",
          "en": "Eval & Trace-First Development"
        },
        "summary": {
          "zh": "把每个线上 Bug 沉淀为回归考题，用指标而非手感迭代。",
          "en": "Turn every failure into a regression eval and inspect step-level traces."
        }
      },
      {
        "id": "radar-mcp-apps",
        "ring": "trial",
        "tag": "Protocol",
        "name": {
          "zh": "MCP Apps 交互组件",
          "en": "MCP Apps (Interactive UI)"
        },
        "summary": {
          "zh": "让工具不止返回纯文本，还能直接渲染可交互表单与可视化面板。",
          "en": "Tools returning sandboxed interactive widgets and visual controls directly in chat."
        }
      },
      {
        "id": "radar-a2a",
        "ring": "trial",
        "tag": "Protocol",
        "name": {
          "zh": "A2A 跨智能体协议",
          "en": "A2A (Agent-to-Agent Protocol)"
        },
        "summary": {
          "zh": "通过 Agent Card 发现能力，实现跨框架、跨系统的安全协作。",
          "en": "Cross-framework agent discovery and task delegation via Agent Cards."
        }
      },
      {
        "id": "radar-local-personal",
        "ring": "trial",
        "tag": "Harness",
        "name": {
          "zh": "本地常驻个人 Agent（OpenClaw 等）",
          "en": "Local-First Personal Agents (OpenClaw)"
        },
        "summary": {
          "zh": "跨消息渠道、本地优先、具备长期记忆与定时任务的个人助理形态。",
          "en": "Long-running local-first assistants with cross-channel ingress and persistent memory."
        }
      },
      {
        "id": "radar-browser",
        "ring": "trial",
        "tag": "GUI",
        "name": {
          "zh": "浏览器与 Computer Use",
          "en": "Browser & Computer-Use Agents"
        },
        "summary": {
          "zh": "针对无 API 遗留系统的界面操控，配合域名白名单与人工接管围栏。",
          "en": "UI automation for legacy web/desktop systems guarded by allowlists and HITL checkpoints."
        }
      },
      {
        "id": "radar-agentic-rl",
        "ring": "assess",
        "tag": "Model",
        "name": {
          "zh": "多步强化学习（Agentic RL / GiGPO）",
          "en": "Multi-Turn Agentic RL (GiGPO)"
        },
        "summary": {
          "zh": "在长程工具调用任务中进行步骤级信用分配，直接强化模型规划能力。",
          "en": "Step-level credit assignment optimizing multi-turn planning and tool reliability."
        }
      },
      {
        "id": "radar-self-evolve",
        "ring": "assess",
        "tag": "Architecture",
        "name": {
          "zh": "轨迹蒸馏与系统自进化",
          "en": "Trace Distillation & Self-Evolution"
        },
        "summary": {
          "zh": "从真实运行轨迹与失败复盘中自动沉淀新规则与可复用 Skills。",
          "en": "Distilling reusable skills and rules automatically from live execution traces."
        }
      },
      {
        "id": "radar-vla",
        "ring": "assess",
        "tag": "Embodied",
        "name": {
          "zh": "VLA 端侧与具身智能网关",
          "en": "VLA & Embodied Edge Agents"
        },
        "summary": {
          "zh": "把 Agent 能力从屏幕延伸到智能硬件语音交互与物理设备控制。",
          "en": "Extending agent control from software screens to voice hardware and physical actuators."
        }
      },
      {
        "id": "radar-hold-roleplay",
        "ring": "hold",
        "tag": "Anti-Pattern",
        "name": {
          "zh": "无护栏角色扮演多 Agent 群聊",
          "en": "Unbounded Role-Play Multi-Agent Chats"
        },
        "summary": {
          "zh": "大量无效寒暄、延迟飙升、状态失控，已逐步被结构化路由与图编排取代。",
          "en": "High latency, compounding drift, and wasted tokens — superseded by explicit coordination."
        }
      },
      {
        "id": "radar-hold-megaprompt",
        "ring": "hold",
        "tag": "Anti-Pattern",
        "name": {
          "zh": "万字全量堆砌系统提示词",
          "en": "Monolithic Unpruned Mega-Prompts"
        },
        "summary": {
          "zh": "引发上下文腐烂与指令冲突，应拆分为精简核心指令 + 按需 Skills。",
          "en": "Causes context rot and conflicting rules — split into lean core instructions + on-demand Skills."
        }
      },
      {
        "id": "radar-hold-vibeeval",
        "ring": "hold",
        "tag": "Anti-Pattern",
        "name": {
          "zh": "零评测靠手感上线的套壳 Demo",
          "en": "Eval-Free Vibe-Checked Demos"
        },
        "summary": {
          "zh": "模型微调或上游更新即悄悄劣化，缺乏可复现验收门禁无法落地。",
          "en": "Silently regresses on every change without a repeatable golden eval suite."
        }
      }
    ],
    "sources": [
      {
        "type": "github-release",
        "repo": "anthropics/claude-code",
        "tag": "Harness",
        "label": "Claude Code"
      },
      {
        "type": "github-release",
        "repo": "openai/codex",
        "tag": "Harness",
        "label": "OpenAI Codex"
      },
      {
        "type": "github-release",
        "repo": "openclaw/openclaw",
        "tag": "Harness",
        "label": "OpenClaw"
      },
      {
        "type": "github-release",
        "repo": "modelcontextprotocol/modelcontextprotocol",
        "tag": "Protocol",
        "label": "MCP Spec"
      },
      {
        "type": "github-release",
        "repo": "langchain-ai/langgraph",
        "tag": "Orchestration",
        "label": "LangGraph"
      },
      {
        "type": "github-release",
        "repo": "huggingface/smolagents",
        "tag": "Framework",
        "label": "smolagents"
      },
      {
        "type": "github-release",
        "repo": "browser-use/browser-use",
        "tag": "GUI",
        "label": "browser-use"
      },
      {
        "type": "rss",
        "url": "https://huggingface.co/blog/feed.xml",
        "tag": "Ecosystem",
        "label": "Hugging Face Blog",
        "keywords": [
          "agent",
          "mcp",
          "tool",
          "smolagents",
          "skill",
          "eval"
        ]
      }
    ],
    "feed": [
      {
        "id": "gh-openai-codex-rust-v0.180.0-alpha.22",
        "date": "2026-12-22",
        "source": "OpenAI Codex (GitHub)",
        "tag": "Harness",
        "title": {
          "zh": "OpenAI Codex 发布 rust-v0.180.0-alpha.22",
          "en": "OpenAI Codex released rust-v0.180.0-alpha.22"
        },
        "summary": {
          "zh": "Release 0.180.0-alpha.22",
          "en": "Release 0.180.0-alpha.22"
        },
        "url": "https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.22"
      },
      {
        "id": "gh-anthropics-claude-code-v2.1.354",
        "date": "2026-12-21",
        "source": "Claude Code (GitHub)",
        "tag": "Harness",
        "title": {
          "zh": "Claude Code 发布 v2.1.354",
          "en": "Claude Code released v2.1.354"
        },
        "summary": {
          "zh": "What's changed Added Claude Opus 5.6 ( claude-opus-5-6 ), now the default Opus model on most plans and providers — 1M context, $4/$20 per Mtok Added Claude Son…",
          "en": "What's changed Added Claude Opus 5.6 ( claude-opus-5-6 ), now the default Opus model on most plans and providers — 1M context, $4/$20 per Mtok Added Claude Son…"
        },
        "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.354"
      },
      {
        "id": "gh-openclaw-openclaw-openclaw-2026.12.18-beta.3",
        "date": "2026-12-21",
        "source": "OpenClaw (GitHub)",
        "tag": "Harness",
        "title": {
          "zh": "OpenClaw 发布 openclaw 2026.12.18-beta.3",
          "en": "OpenClaw released openclaw 2026.12.18-beta.3"
        },
        "summary": {
          "zh": "2026.12.18-beta.3 Highlights When a model runs out of quota, a compatible fallback can continue from recorded tool results without repeating completed work or …",
          "en": "2026.12.18-beta.3 Highlights When a model runs out of quota, a compatible fallback can continue from recorded tool results without repeating completed work or …"
        },
        "url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.3"
      },
      {
        "id": "rss-aHR0cHM6Ly9odWdn",
        "date": "2026-12-21",
        "source": "Hugging Face Blog",
        "tag": "Ecosystem",
        "title": {
          "zh": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
          "en": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano"
        },
        "summary": {
          "zh": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
          "en": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano"
        },
        "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck"
      },
      {
        "id": "gh-langchain-ai-langgraph-langgraph==1.3.5",
        "date": "2026-12-18",
        "source": "LangGraph (GitHub)",
        "tag": "Orchestration",
        "title": {
          "zh": "LangGraph 发布 langgraph==1.3.5",
          "en": "LangGraph released langgraph==1.3.5"
        },
        "summary": {
          "zh": "Changes since 1.3.4 release(prebuilt): 1.2.0, langgraph 1.3.5 ( 10228 )",
          "en": "Changes since 1.3.4 release(prebuilt): 1.2.0, langgraph 1.3.5 ( 10228 )"
        },
        "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.5"
      },
      {
        "id": "rss-aHR0cHM6Ly9odWdn",
        "date": "2026-12-18",
        "source": "Hugging Face Blog",
        "tag": "Ecosystem",
        "title": {
          "zh": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
          "en": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level"
        },
        "summary": {
          "zh": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
          "en": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level"
        },
        "url": "https://huggingface.co/blog/qwen4-harness-adapters"
      },
      {
        "id": "rss-aHR0cHM6Ly9odWdn",
        "date": "2026-12-17",
        "source": "Hugging Face Blog",
        "tag": "Ecosystem",
        "title": {
          "zh": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
          "en": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness"
        },
        "summary": {
          "zh": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
          "en": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness"
        },
        "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem"
      },
      {
        "id": "gh-huggingface-smolagents-v1.26.1",
        "date": "2026-12-16",
        "source": "smolagents (GitHub)",
        "tag": "Framework",
        "title": {
          "zh": "smolagents 发布 v1.26.1",
          "en": "smolagents released v1.26.1"
        },
        "summary": {
          "zh": "Bug Fixes 🐛 Load tokenizer and processor from the same revision as the model by @albertvillanova in c20e3af1 Only upload files for file-type parameters in Too…",
          "en": "Bug Fixes 🐛 Load tokenizer and processor from the same revision as the model by @albertvillanova in c20e3af1 Only upload files for file-type parameters in Too…"
        },
        "url": "https://github.com/huggingface/smolagents/releases/tag/v1.26.1"
      },
      {
        "id": "seed-anthropic-effective",
        "date": "2026-12-15",
        "source": "Anthropic Engineering",
        "tag": "Architecture",
        "title": {
          "zh": "核心基准：Building Effective Agents & Context Engineering 仍是首选起点",
          "en": "Baseline: Building Effective Agents & Context Engineering remain the gold standard"
        },
        "summary": {
          "zh": "坚持“能用简单循环解决就别堆重型框架”，把精力放在工具说明书、上下文洁净度与验证闭环。",
          "en": "Favor composable loops, crisp tool specs, clean context curation, and tight verification over heavy abstractions."
        },
        "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      },
      {
        "id": "seed-mcp-standard",
        "date": "2026-12-10",
        "source": "Model Context Protocol",
        "tag": "Protocol",
        "title": {
          "zh": "MCP 与 Skills 分工定型：接口归协议，方法论归技能包",
          "en": "MCP + Skills separation solidifies: protocols for I/O, Skills for workflows"
        },
        "summary": {
          "zh": "主流 Agent 宿主已普遍原生支持 MCP 工具接入与渐进式 SKILL.md 能力发现。",
          "en": "Leading harnesses converge on native MCP connectivity paired with progressive SKILL.md discovery."
        },
        "url": "https://modelcontextprotocol.io/introduction"
      },
      {
        "id": "gh-browser-use-browser-use-1.0.12",
        "date": "2026-12-08",
        "source": "browser-use (GitHub)",
        "tag": "GUI",
        "title": {
          "zh": "browser-use 发布 1.0.12",
          "en": "browser-use released 1.0.12"
        },
        "summary": {
          "zh": "Stealth browser infrastructure for AI agents. The action highlight is drawn with the DevTools overlay, not an element injected into the page: pages and their s…",
          "en": "Stealth browser infrastructure for AI agents. The action highlight is drawn with the DevTools overlay, not an element injected into the page: pages and their s…"
        },
        "url": "https://github.com/browser-use/browser-use/releases/tag/1.0.12"
      },
      {
        "id": "seed-harness-wave",
        "date": "2026-12-05",
        "source": "Open-Source Ecosystem",
        "tag": "Harness",
        "title": {
          "zh": "Harness 工程成为焦点：Claude Code、Codex 与 OpenClaw 确立现代范式",
          "en": "Harness engineering takes center stage across Claude Code, Codex & OpenClaw"
        },
        "summary": {
          "zh": "沙箱隔离、权限门控（HITL）、上下文压缩与任务回放成为衡量 Agent 工程成熟度的硬指标。",
          "en": "Sandboxing, HITL permission gates, compaction, and trace replay now define production readiness."
        },
        "url": "https://github.com/anthropics/claude-code"
      },
      {
        "id": "seed-a2a-spec",
        "date": "2026-11-28",
        "source": "A2A Protocol",
        "tag": "Protocol",
        "title": {
          "zh": "A2A 规范持续推进跨智能体互操作与 Agent Card 能力声明",
          "en": "A2A advances cross-agent discovery and standardized Agent Cards"
        },
        "summary": {
          "zh": "为跨团队、跨异构框架的 Agent 协作建立统一的任务生命周期与流式回传标准。",
          "en": "Standardizes task lifecycles and streaming updates across heterogeneous multi-agent deployments."
        },
        "url": "https://a2a-protocol.org/"
      },
      {
        "id": "seed-eval-flywheel",
        "date": "2026-11-20",
        "source": "Production Engineering",
        "tag": "Eval",
        "title": {
          "zh": "评测先行：从线上 Trace 自动反哺 Golden Eval 回归集",
          "en": "Eval-first workflows: turning live traces into automated regression suites"
        },
        "summary": {
          "zh": "每周通过 GitHub Actions 自动运行雷达更新与验收回归，确保学习路线与生产系统同步演进。",
          "en": "Continuous trace capture and automated regression checks keep both agents and learning tracks current."
        },
        "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      },
      {
        "id": "gh-modelcontextprotocol-modelcontextprotocol-2026-07-28",
        "date": "2026-07-28",
        "source": "MCP Spec (GitHub)",
        "tag": "Protocol",
        "title": {
          "zh": "MCP Spec 发布 2026-07-28",
          "en": "MCP Spec released 2026-07-28"
        },
        "summary": {
          "zh": "This release marks the stable release of the 2026-07-28 revision of the Model Context Protocol. The specification is available on the official Model Context Pr…",
          "en": "This release marks the stable release of the 2026-07-28 revision of the Model Context Protocol. The specification is available on the official Model Context Pr…"
        },
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
      }
    ]
  }
};
