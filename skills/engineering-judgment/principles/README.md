# Engineering principles

Each principle here has a name, a claim, the conditions where it applies, and counterexamples. Open one page by name when a review comment or a principle name raises a question it can answer on its own.

When the question is a concrete decision rather than a named principle, start from the judgment methods in [References](#judgment-methods) below. Principles point to the consequences worth checking; methods compare alternatives, promises, guarantees, sharing, timing, and evidence.

## Judgment methods

- [Find alternatives](../references/alternatives.md) (寻找替代): separate required effects from mechanisms, compare present arrangements, minimum commitments, and materially different candidates.
- [Contract scope](../references/contract.md) (契约范围): decide what one side may rely on, what an implementation must guarantee, and whether an input is out of contract.
- [Establishing guarantees](../references/guarantees.md) (保证的建立): trace a specific misuse to facts, paths, timing, and the mechanism that can enforce the invariant.
- [Change and sharing](../references/change.md) (变化与共享): derive what to share and what to keep separate from common and independent changes.
- [Investment and timing](../references/economics.md) (投入与时机): separate greenfield preference, current cost, and incremental value; locate the switching value.
- [Evidence before deciding](../references/uncertainty.md) (决定前的证据): decide what to check, how sensitive the choice is, and when investigation can stop.

## With alternatives and requirements

- [Keep Laziness](./keep-laziness.md) (保持懒惰): count implementation and later-changing work together; a larger change can be cheaper overall.
- [Subtract before add](./subtract-before-add.md) (先减后加): first check whether deleting an obsolete rule solves the problem.
- [Redesign from first principles](./redesign-from-first-principles.md) (从第一性原理重新设计): when a new requirement defeats an old assumption, re-derive the structure from all current requirements.
- [Exhaust the design space](./exhaust-the-design-space.md) (穷尽设计空间): when uncertainty can change the choice, compare candidates that differ in mechanism.
- [YAGNI](./yagni.md) (You are not gonna need it): defer capability whose need is speculative and keep later change cheap.
- [KISS](./kiss.md) (Keep it simple): choose the least complicated design that satisfies the actual contract.
- [Rule of Three](./rule-of-three.md) (三的原则): learn from concrete cases before extracting a shared abstraction.

## With contracts and guarantees

- [Contract scope](./contract-scope.md) (契约范围): separate caller preconditions from implementation postconditions before adding or removing validation.
- [Boundary discipline](./boundary-discipline.md) (边界纪律): place necessary checks where the responsible operation has enough facts and can establish the property.
- [Leave breathe](./leave-breathe.md) (留出呼吸空间, leave room to breathe): fix what consumers depend on, leave each operation's choices to the operator, and keep replaceable decisions inside the implementation.
- [Type-system discipline](./type-system-discipline.md) (类型系统纪律): make construction and use preserve the facts later operations rely on.
- [Encode lessons in structure](./encode-lessons-in-structure.md) (把教训落实到结构): carry confirmed recurring rules in a mechanism that covers their real paths.
- [Isolate before sharing](./isolate-before-sharing.md) (共享前先隔离): separate independent writes first; handle necessary serialization where the invariant lives.
- [Idempotency](./idempotency.md) (幂等性): make repeated execution and recovery converge on the intended result, including across systems.
- [Explicit ownership](./ownership.md) (明确所有权): assign state and resources to an owner that can obtain the facts and fulfill release or completion.
- [Liskov substitution](./liskov-substitution.md) (里氏替换, LSP): a substitute must honor the contract consumers were given.
- [Interface segregation](./interface-segregation.md) (接口隔离, ISP): offer the smallest coherent capability each consumer actually needs.
- [Dependency inversion](./dependency-inversion.md) (依赖倒置, DIP): let policy define the contract it needs from details and point details toward it.

## With structure and change

- [Single responsibility](./single-responsibility.md) (单一职责, SRP): group behavior by its reason to change, not by its operation count.
- [Open closed principle](./open-closed.md) (开闭原则, OCP): protect a stable operation behind a contract for a known direction of variation.
- [Don't repeat yourself (DRY)](./dry.md) (Do not repeat yourself, 不要重复自己): maintain each decision through one authoritative representation, while keeping independent judgments separate.
- [Hide details](./information-hiding.md) (隐藏细节, information hiding): hide design decisions that can change independently behind their owner.
- [Deep modules](./deep-modules.md) (深模块): provide substantial capability behind an interface that is cheap to learn and use.
- [Law of Demeter](./law-of-demeter.md) (迪米特法则, LoD, Principle of Least Knowledge, 最少知识原则): limit what a unit knows about another unit's internal structure.
- [Composition over inheritance](./composition-over-inheritance.md) (组合优于继承): separate implementation reuse from a promise of behavioral substitution.
- [Change locality](./change-locality.md) (变更局部性): keep a decision's change with its owner and readers' tasks working.
- [Minimize reader load](./minimize-reader-load.md) (降低理解负担): reduce the layers, lookups, and state a reader must track.
- [Reveal details progressively](./progressive-disclosure.md) (渐进式披露, progressive disclosure): load branch-specific detail on demand through clear triggers.
- [Experience first](./experience-first.md) (体验优先): judge implementation choices along the consumer's complete task.

## With evidence and delivery

- [Make foundational decisions first](./foundational-decisions.md) (先做基础决策): settle decisions whose change would invalidate later work.
- [Protect context](./protect-context.md) (保护上下文): keep decisions and constraints available while bulky evidence stays recoverable at its source.
- [Verify before advancing](./verify-before-advancing.md) (验证后再推进): establish a result before dependent work relies on it.
- [Prove it works](./prove-it-works.md) (证明有效): match the evidence to the claim and observe it where the consumer does.
- [Build the tool first](./build-the-tool-first.md) (先造工具): make repeatable work cheaper or more checkable when that pays for its own cost.
- [Attack the premise](./attack-the-premise.md) (质疑前提): compare what repeated failed repairs took for granted.
- [Fix root causes](./fix-root-causes.md) (修复根因): repair the mechanism that produces the contract violation.
- [Outcome-oriented execution](./outcome-oriented-execution.md) (结果导向执行): judge migration progress by the target result and what consumers must adopt.
- [Migrate then clean up](./migrate-then-clean-up.md) (先迁移再清理): finish migrating real consumers before retiring an old path.
- [Keep work moving](./keep-work-moving.md) (保持工作推进): let unresolved decisions block only the work that depends on them.

## Professional collections and paths

These two names cover a family of methods and remain in their professional packages:

- [GRASP](skill://code-design/design-principles/grasp.md): nine heuristics for assigning responsibility by information, control, and collaboration.
- [Model the domain](skill://domain-driven-design/modeling/implementation.md) (Domain modeling, 领域建模): express domain identities, invariants, and rules in the model's structure.
