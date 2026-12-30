# 工程原则

每条原则都有自己的名字、主张、适用条件和反例。评审意见或原则名引出一个能独立回答的问题时，按名称打开对应页面。

问题是一项具体决定而不是某个原则名时，从下方[判断方法](#判断方法)进入。原则指出值得检查的后果；方法负责比较替代、承诺、保证、共享、时机和证据。

## 判断方法

- [寻找替代](../references/alternatives.md)：把必需效果与实现方式分开，比较现状、最小达标方案和机制不同的候选。
- [契约范围](../references/contract.md)：确定一方可以依赖什么、实现必须保证什么，以及某种输入是否在契约之外。
- [保证的建立](../references/guarantees.md)：沿具体误用追踪事实、路径、时点和能执行不变量的机制。
- [变化与共享](../references/change.md)：从共同变化和独立变化推导该共享什么、该分开什么。
- [投入与时机](../references/economics.md)：区分从头设计的偏好、现状的已证实成本和今天迁移的增量价值，找出改判临界值。
- [决定前的证据](../references/uncertainty.md)：判断查什么、建议对事实有多敏感，以及何时可以停止调查。

## 替代与要求

- [保持懒惰](./keep-laziness.md)（Keep Laziness）：把实施和以后维护的工作一起计算，较大的改动也可能更省力。
- [先减后加](./subtract-before-add.md)（Subtract before add）：先看删除已经失效的规则能否解决问题。
- [从第一性原理重新设计](./redesign-from-first-principles.md)（Redesign from first principles）：新增要求推翻旧假设时，按全部现行要求重新推导结构。
- [穷尽设计空间](./exhaust-the-design-space.md)（Exhaust the design space）：剩余疑问仍会改变选择时，比较机制不同的候选。
- [YAGNI](./yagni.md)（You are not gonna need it）：推迟需求仍属猜测的能力，保持后续修改容易。
- [KISS](./kiss.md)（Keep it simple）：选择满足实际契约的最简单设计。
- [三的原则](./rule-of-three.md)（Rule of Three）：先从具体实例中学习，再提取共同抽象。

## 契约与保证

- [契约范围](./contract-scope.md)（Contract scope）：增删校验前，区分调用方的前置条件和实现的后置条件。
- [边界纪律](./boundary-discipline.md)（Boundary discipline）：把必要的检查放在有责任、又有足够事实建立该性质的操作处。
- [留出呼吸空间（leave breathe）](./leave-breathe.md)（leave room to breathe）：固定使用方依赖的结果，把每次操作的选择留给操作者，把可替换的做法留在实现内。
- [类型系统纪律](./type-system-discipline.md)（Type-system discipline）：让构造和使用共同保住后续操作依赖的事实。
- [把教训落实到结构](./encode-lessons-in-structure.md)（Encode lessons in structure）：用能覆盖实际路径的机制承载已确认的反复规则。
- [共享前先隔离](./isolate-before-sharing.md)（Isolate before sharing）：先把独立写入分开，再在不变量所在处处理必要的串行。
- [幂等性](./idempotency.md)（Idempotency）：让重复执行和恢复收敛到预期结果，包括跨系统的重复请求。
- [明确所有权](./ownership.md)（Explicit ownership）：把状态和资源交给能取得事实、兑现释放或完成义务的所有者。
- [里氏替换](./liskov-substitution.md)（Liskov substitution，LSP）：替换实现必须遵守使用方收到的契约。
- [接口隔离](./interface-segregation.md)（Interface segregation，ISP）：按使用方实际需要提供最小且完整的能力。
- [依赖倒置](./dependency-inversion.md)（Dependency inversion，DIP）：由策略定义它需要细节满足的契约，并让细节依赖该契约。

## 结构与变化

- [单一职责](./single-responsibility.md)（Single responsibility，SRP）：按变化原因组织行为，而不是按操作数量划分。
- [开闭原则](./open-closed.md)（Open closed principle，OCP）：围绕已知变化方向，用契约保护稳定操作。
- [不要重复自己（DRY）](./dry.md)（Do not repeat yourself）：每项决定由一个权威表示维护，同时把独立判断分开。
- [隐藏细节](./information-hiding.md)（Hide details，information hiding）：把可独立变化的设计决定藏在所有者边界后。
- [深模块](./deep-modules.md)（Deep modules）：通过学习成本较低的接口提供实质能力。
- [迪米特法则](./law-of-demeter.md)（Law of Demeter，LoD，最少知识原则，Principle of Least Knowledge）：限制一个单元对另一单元内部结构的了解。
- [组合优于继承](./composition-over-inheritance.md)（Composition over inheritance）：把实现复用与行为可替换的承诺分开。
- [变更局部性](./change-locality.md)（Change locality）：让一项决定的变化留在负责它的位置，调用方和读者的任务照常完成。
- [降低理解负担](./minimize-reader-load.md)（Minimize reader load）：减少读者必须追踪的层次、查找和状态。
- [渐进式披露](./progressive-disclosure.md)（Progressive disclosure）：通过清楚的触发条件按需加载分支细节。
- [体验优先](./experience-first.md)（Experience first）：沿使用者的完整任务判断实现取舍。

## 证据与交付

- [先做基础决策](./foundational-decisions.md)（Make foundational decisions first）：先处理改变后会使多处后续工作失效的决定。
- [保护上下文](./protect-context.md)（Protect context）：让决定和约束保持可用，大批证据保留在可恢复来源中。
- [验证后再推进](./verify-before-advancing.md)（Verify before advancing）：后继工作依赖某个结果前，先确立该结果。
- [证明有效](./prove-it-works.md)（Prove it works）：证据与声明相符，并从使用者能观察的位置取得。
- [先造工具](./build-the-tool-first.md)（Build the tool first）：能省下执行或审阅成本时，让重复工作更便宜或更可检查。
- [质疑前提](./attack-the-premise.md)（Attack the premise）：比较连续修复失败时共同依赖了什么。
- [修复根因](./fix-root-causes.md)（Fix root causes）：修复产生契约违约的机制。
- [结果导向执行](./outcome-oriented-execution.md)（Outcome-oriented execution）：按目标结果和使用方需要采用的变更判断迁移进展。
- [先迁移再清理](./migrate-then-clean-up.md)（Migrate then clean up）：先迁走真实使用方，再撤去旧路径。
- [保持工作推进](./keep-work-moving.md)（Keep work moving）：让未决事项只阻塞依赖它的工作。

## 成套方法与专业入口

以下两个名称覆盖一组方法，正文留在对应专业包：

- [GRASP](skill://code-design/design-principles/grasp.md)：按信息、控制和协作分配职责的九种启发。
- [领域建模](skill://domain-driven-design/modeling/implementation.md)（Domain modeling）：用模型结构承载领域身份、不变量和规则。
