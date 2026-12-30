# rstack

[English](./README.md) | 中文

rstack 是一套 Agent Skill 集合。我使用它们进行真正的工程开发。

rstack 提供的 Skill 是通用的。也可以在此基础上创建和维护项目及个人的偏好与工作流程。

## 范围

每次收录说明来源、用途和采用理由。已有 Skill 可以原样采用，个人版本在使用经历带来具体需求后形成。

Skill 分类、触发方式、个人适配及项目适配随具体收录项逐步确定。

## Skills

推荐选择一种语言，整套安装正式 Skill，并让各个 Skill 独立自动触发。英文版位于 `./skills/`，中文版位于 `./skills-zh/`。

部分 Skill 在 `SKILL.md` 中链接到同目录的 `glossary.md`。需要查阅中英文术语或辨别相近概念时，可打开这份术语表。

支持关键词推荐的宿主还可以读取 `SKILL.md` 同级的可选文件 `keywords.yaml`。例如，`keywords: [Shotgun Surgery, 霰弹式修改]` 可让任一语言版本提供这两个检索词。从实际请求中挑选辨识度高的词，按需分别列出不同拼写。匹配方式和推荐形式由宿主决定。常规自动发现仍使用名称和描述。

### 通用

- [thinking-method](./skills-zh/thinking-method/SKILL.md)：为当前问题选择或组合机制解释、原因分析、类比、讨论、建模、第一性原理、假设和元认知八种方法。将重要假设写入当前活动的文档，用于计划、复盘、诊断或情境推演。
- [research](./skills-zh/research/SKILL.md)：搜集和核对证据，围绕研究问题形成有出处的结论。追溯一手来源，区分事实、推断和待解分歧。需要保存成果时，将原始资料和待解问题一并整理，便于后续会话接续。
- [teach](./skills-zh/teach/SKILL.md)：讲解概念、机制和方法。从学习者已有的认识出发，根据反馈调整讲法，按需安排练习。默认在会话中教学，持久学习材料按明确需要安排。
- [diagnose](./skills-zh/diagnose/SKILL.md)：围绕具体问题及异常取得证据、比较解释、执行有区分力的检查。处理可重复、偶发、历史及流程问题，说明因果结论的证据强度，按授权衔接修复。软件问题按需读取专项方法。
- [engineering-judgment](./skills-zh/engineering-judgment/SKILL.md)：判断一项工程措施是否必要、做到什么程度、何时采用或撤销。可按名查阅工程原则，也可进入寻找替代、契约范围、保证的建立、变化与共享、投入与时机和决定前的证据。

### 工作流

- [as-planner](./skills-zh/as-planner/SKILL.md)：澄清需求、比较方案、推敲设计、确定交付目标和分工。也可以单独委托制定或修订任务计划、判断拆分和依赖，或起草和修订 Spec。
- [as-builder](./skills-zh/as-builder/SKILL.md)：在 Execute 阶段按约定完成改动，检查遗漏，修复缺陷。
- [as-evaluator](./skills-zh/as-evaluator/SKILL.md)：在 Verify 阶段按约定独立验证候选，报告发现，复验修复版。
- [improve](./skills-zh/improve/SKILL.md)：围绕约定目标，通过前后对照迭代改进已有成果。先确定基线、评价方法和必须保持的属性，再逐轮比较候选改动，作出保留、撤回或待定的判断。适用于代码、文档和 Agent 指引等对象。
- [reflect](./skills-zh/reflect/SKILL.md)：复盘工作过程，提炼可复用的经验和具体改进建议。从判断、工具使用和发散思考三个视角检查记录，核对发现的证据、适用范围及已有规则。落实用户选定的改动。

### 设计

- [system-architecture](./skills-zh/system-architecture/SKILL.md)：分析、设计、评估、选择及演进由软件、人员、流程、设施或外部组织构成的系统。沿具体情景追踪责任、交接、资源、状态及失效。通用核心配合软件参考，处理数据、分布式保证、迁移、技术选择及 AI 系统。
- [domain-driven-design](./skills-zh/domain-driven-design/SKILL.md)：探索领域知识，形成共同语言，选择限界上下文及战略重点，表达不变量和领域操作，随新认识演进模型。专题参考覆盖身份、聚合、生命周期、事件、模型落地及验证。
- [code-design](./skills-zh/code-design/SKILL.md)：从调用者反复维护的规则推导接口、模块和资源归属。通过[类型设计](./skills-zh/code-design/type-design/overview.md)表达合法用法，通过[数据建模](./skills-zh/code-design/approaches/data-modeling.md)确定事实和布局。含 Python、Rust 示例及既有代码的诊断和迁移方法。
- [prototype](./skills-zh/prototype/SKILL.md)：通过低成本、可丢弃原型回答设计选择及可行性问题。在可比条件下比较有实质差异的候选，操作实际界面或运行程序，交接证据、取舍、建议及可运行产物。

### 验证与审查

- [blast-radius](./skills-zh/blast-radius/SKILL.md)：从拟议或已实现的软件改动追踪受影响的消费者、历史数据及运行行为。识别决定结论的前提，取得相称证据，保留已排除路径，确定具体检查及回退条件。
- [code-quality](./skills-zh/code-quality/SKILL.md)：分析代码、测试及代码设计的质量，选择或配置格式化、lint、自定义规则及类型检查。按契约及反证独立判断正确性、结构、测试和变更安全性，说明问题位置、影响及修复方向。
- [verification-engineering](./skills-zh/verification-engineering/SKILL.md)：判断证据是否充分。设计能暴露常见错误的场景，按真实用户操作建立验证地图，校准验证方法，裁剪冗余检查。

### 写作

- [wellsaid](./skills-zh/wellsaid/SKILL.md)：自然、直接地表达，适用于回复、文档、代码注释和协作消息。清理套话、冗余和防御性表述。保留事实、原意及作者的声音，让文字贴合读者和使用场景。
- [tech-writing](./skills-zh/tech-writing/SKILL.md)：编写和修订技术文档或错误消息。按读者的任务组织指南，在错误消息中解释问题和解决办法。
- [agent-instructions](./skills-zh/agent-instructions/SKILL.md)：编写和审计 Agent 能找到并执行的指引。选择指引的存放位置，定义触发条件，设计 Playbook，诊断 Agent 遗漏步骤的原因。

### 实验性 Skill

仅在任务确实需要时安装实验性 Skill。英文版位于 `./experimental/skills/`，中文版位于 `./experimental/skills-zh/`。

- [clean-comments](./experimental/skills-zh/clean-comments/SKILL.md)：按用户明确请求清理指定代码中多余、过时的注释。保留有用的说明，存疑的约束交给用户判断。
- [feature-map](./experimental/skills-zh/feature-map/SKILL.md)：建立和维护项目功能地图，从用户用语查到功能入口及实现位置，供规划、实现和验证时定位现有行为。
- [grilling](./experimental/skills-zh/grilling/SKILL.md)：想把初步想法或已有方案整理成可执行的规格时，用它核对已有证据、分轮追问，并记录已定事项和待解问题。
- [msgspec](./experimental/skills-zh/msgspec/SKILL.md)：定义结构体，配置字段和选项。按类型和约束验证数据，将输入转换为指定类型，并处理编码与解码。也介绍标签联合和自定义钩子的用法。
- [python-engineering](./experimental/skills-zh/python-engineering/SKILL.md)：审查 Python 项目的依赖管理、类型检查或测试方案时使用。制定项目约定时，也可以用它比较不同方案。
- [statechart](./experimental/skills-zh/statechart/SKILL.md)：建模状态行为，表达安全性和进展性质，绘制读者视角的状态图，将检查对应到实际实现。按问题选择轻量推演或完整的 TLA+/TLC 示例，由用户显式请求调用。
- [use-rstack](./experimental/skills-zh/use-rstack/SKILL.md)：可选索引，用于选择 Skill 或 Playbook、衔接活动或接续工作。

### 归档

[engineering-principles 1.0.7](./archive/skills-zh/engineering-principles/) 是工程原则包的最后独立版本。原则正文现由 [engineering-judgment](./skills-zh/engineering-judgment/SKILL.md) 维护，其中包括原在 `code-design` 的 KISS、YAGNI、DRY 和三的原则。归档保留该版本当时的正文、链接和包布局。

[code-design](./skills-zh/code-design/SKILL.md) 已收录类型设计。最后独立版见 [type-driven-design 1.0.5](./archive/skills-zh/type-driven-design/)。

设计和维护验证方法时使用 [verification-engineering](./skills-zh/verification-engineering/SKILL.md)。归档保留 [create-verification 1.0.0](./archive/skills-zh/create-verification/)。

[as-planner](./skills-zh/as-planner/SKILL.md) 包含任务计划和 Spec 写作方法。最后独立版为 [plan-task 1.0.2](./archive/skills-zh/plan-task/) 和 [write-spec 1.0.10](./archive/skills-zh/write-spec/)。使用独立版时，安装对应的完整目录。需要用独立版 `write-spec` 制定或修订实施计划时，同时安装 `plan-task`。

[归档目录](./archive/skills-zh/)还保留 `agent-doctor`、`create-playbook`、`writing-for-agents` 和 `technical-writing`，供查阅。

## 使用

默认情况下，Agent 根据各个 Skill 的描述直接选择方法，按项目指引查找适用的 Playbook。

如果把专业 Skill 设为手动触发，可以单独安装 [use-rstack](./experimental/skills-zh/use-rstack/SKILL.md)，让这个索引自动触发。Agent 可以通过索引选择专业 Skill，按名称加载。这种用法要求宿主允许 Agent 按名称读取设为手动触发的 Skill。

`skill://tech-writing/one/paragraphs.md` 这样的链接指向已安装的 `tech-writing` 包内的 `one/paragraphs.md`。宿主采用其他寻址方式时，按名称找到 Skill，再打开包内文件。

### Playbooks

Playbook 是用 Markdown 保存的可复用工作流程，说明活动、依赖、选择、反馈及完成条件。可选索引查找和使用流程的方法见[使用 Playbook](./experimental/skills-zh/use-rstack/SKILL.md#使用-playbook)。

项目或工作区的 Playbook 放在相应根目录下的 `.agents/playbooks/`，个人的 Playbook 放在 `~/.agents/playbooks/`。也可以在请求中直接指定 Playbook，或从已有指引链接到它。

创建或维护 Playbook 时，阅读 `agent-instructions` 的 [Playbook 指南](./skills-zh/agent-instructions/references/playbook.md)。单文件流程链接到 `<name>.md`，目录型流程链接到 `<name>/playbook.md`。

## 开发

使用 Node.js 22.12 或更新版本，以及 [package.json](./package.json) 声明的 pnpm 版本。

初始化：

```bash
pnpm install --frozen-lockfile
pnpm hooks:install
```

- `pnpm check` 检查正式 Skill 包和文件格式。它核对 `skills/` 与 `skills-zh/` 的包配对、目录名与 `SKILL.md` 中的 `name` 是否一致、双语版本是否相同、包内相对链接和跨包 `skill://` 目标能否解析（包括可选实验包），以及两份 README 是否列出全部正式包。 还会检查可选文件 `keywords.yaml` 的 `keywords` 字段是否为非空白字符串组成的列表。
- `pnpm docs:format` 格式化 Markdown。
- `pnpm docs:lint` 检查 Markdown 格式。
- pre-commit 钩子会自动格式化暂存文件。

Agent 使用的仓库约定见 [AGENTS.md](./AGENTS.md)。

## 许可

rstack 的原创内容采用 [MIT License](./LICENSE)。

第三方材料适用的许可和版权声明见[第三方声明](./THIRD-PARTY-NOTICES.zh.md)。

单独分发 Skill 时，请在分发物中随附适用的版权声明和许可全文。

## 致谢

rstack 的 Skill 借鉴了以下项目的资料：[pstack](https://github.com/cursor/plugins/tree/main/pstack)，[matt's skills](https://github.com/mattpocock/skills)。
