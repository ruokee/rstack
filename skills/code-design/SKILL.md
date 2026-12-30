---
name: code-design
description: Use to design or refactor code, model types and states, define interfaces, choose physical data layouts, diagnose structural issues, or plan cutovers within an agreed migration scope.
metadata:
  version: "1.0.10"
---

# Code design

Judge a design at the point of use. What must someone know, remember, check, or keep in sync to make a correct call or change a rule? Give that work to the smallest part of the program that can do it reliably. Count the work it adds for implementers and at runtime too. Use the [glossary](./glossary.md) to find the name of a technique or distinguish an alias, a new type, and a value constraint.

## Start with a call

Trace a real input to its result and the caller's next action. For new code, sketch the call where it will be used. Include a case where the answer changes. Keep the requested endpoint in view: explain a problem, propose a design, or carry out an authorized change.

For example, a caller opens a report file, writes rows, closes it and announces success. A second caller writes to a stream shared with other reports. Moving `close` into the row writer would simplify one caller and break the other. Write the two uses first: `save_report(path, rows)` owns the file and delegates to `write_report(out, rows)`, which borrows the stream. Now ask what readers see if writing fails halfway. Releasing a file and publishing a complete report need different mechanisms.

When a business term changes the answer, find an input on which the interpretations disagree. Resolve its meaning with [domain-driven-design](skill://domain-driven-design/discovery/language.md). When choosing which decisions callers can rely on and which stay local, read [leave breathe](skill://engineering-judgment/principles/leave-breathe.md).

Before choosing a guard or a narrower type for a configuration value or parameter, read [Contract scope](skill://engineering-judgment/principles/contract-scope.md). Distinguish the parameter type from the contract's input domain. Identify the caller's preconditions and the inputs that require a specific response. When multiple constructors or side effects need comparing, read [Establishing guarantees](skill://engineering-judgment/references/guarantees.md) to choose the property to protect before designing types.

## Find the decision callers keep making

Follow the question that matters for this operation. A local change can end with one decision.

- **What must travel together?** Repeated null checks, casts, swapped arguments, and branches that unpack the same fields point to [type design](./type-design/overview.md). Trace repeated workarounds in [existing types](./type-design/existing-types.md) and lost or expired checks in [guarantees](./type-design/guarantees.md). Go directly to [Python](./type-design/python.md) or [Rust](./type-design/rust.md) for language mechanisms.
- **Which facts should we keep?** For identity, cardinality, authoritative values, projections, conversions, or physical layout, read [data modeling](./approaches/data-modeling.md). A column scan can change the storage layout while preserving the public types.
- **What does a call promise?** Use [interfaces](./interfaces.md) for parameters, failure outcomes, ordering and observable cost. For borrowing versus transfer and views versus independent results, see [Rust ownership](./type-design/rust-ownership.md). Use [resource lifecycle](./approaches/resource-lifecycle.md) for acquisition, transfer, cancellation, completion and cleanup.
- **Who can make the next change?** Compare legal snapshots with legal histories in [Rust job state](./type-design/job-state.md). Use [state machines](./approaches/state-machine.md) for legal transitions and guards, [events](./approaches/event-driven.md) for published facts and delivery, and [async concurrency](./approaches/async-concurrency.md) for scheduling, cancellation and bounded work. Use the optional `statechart` Skill for explicit requests to model states or check interleavings.
- **Where should a rule live?** Trace which module knows its inputs, can enforce it, and changes with it. When changing existing boundaries or planning a cutover within an agreed scope, read [existing code](./existing-code.md). For an end-to-end migration from ambiguous results to variants, see [batch import](./type-design/worked-example.md).

## Put the rule where it can hold

Find the first point with enough information to decide. Pass the decision on in a form the next operation can use. Look for a second constructor, an alias, a reload, a competing write or a failure between effects that can invalidate it. Name the operation that restores the guarantee or tell the caller when to check again.

A validated quantity can travel with an order. A stock check is an observation at one instant. If two orders can claim the last unit, put the decision in an operation that can reserve it under the required concurrency rules. A type for the reservation can then identify what to release. Check what happens if the caller loses the reply.

Choose a structure by the work it owns:

- Keep a short sequence in an [imperative operation](./approaches/imperative.md). Separate a [pure decision](./approaches/functional-core.md) when the same policy applies to different effects. Use [declarative rules](./approaches/declarative.md) when an interpreter owns their meaning.
- Give [an object](./approaches/object-oriented.md) control of related state changes. Give a module the decisions callers would otherwise reconstruct. To test a boundary, remove it on paper and name the work each caller regains. See [deep modules](./design-principles/deep-modules.md), [GRASP](./design-principles/grasp.md), [Tell Don't Ask](./design-principles/tell-dont-ask.md) and the [Law of Demeter](./design-principles/law-of-demeter.md).
- When an implementation varies, write the behavior both versions must preserve. Decide who defines the contract and who selects the implementation. See [SOLID](./design-principles/solid.md), [dependency inversion](./design-principles/dependency-inversion.md) and [composition over inheritance](./design-principles/composition-over-inheritance.md).

## Compare the work left over

Compare the simplest call and the proposed design on the same success and failure cases. Show which requirement justifies the extra structure and what becomes simpler if it goes away. If one rule changes, which callers, representations and tests must change with it? Compare [shared knowledge](skill://engineering-judgment/principles/dry.md) with [incidental similarity](skill://engineering-judgment/principles/rule-of-three.md). Remove layers that only rename or forward a call. Use [KISS](skill://engineering-judgment/principles/kiss.md) for complexity and [YAGNI](skill://engineering-judgment/principles/yagni.md) for speculative flexibility. When two flows or configurations should share a rule up to a boundary, read [Change and sharing](skill://engineering-judgment/references/change.md).

Count conversions, allocations, copies, retained buffers, dispatches, I/O and tasks where they affect the choice. A single `save_report` call may buffer the entire report. Compare the actual workload and the required failure behavior before choosing buffering, streaming or staging a file for publication.

Show the resulting call, the rule it relies on, its owner, and the caller's next valid action after failure. Give a case that would expose a broken promise. If exceptions keep accumulating, revisit the assumption behind the boundary. For a quality judgment read [code-quality](skill://code-quality); for migration review read [change safety](skill://code-quality/code/change-safety.md). To design evidence for a guarantee, use [verification-engineering](skill://verification-engineering).

## Patterns by decision

Start with the direct call the language already supports. Change one requirement at a time. Identify the call that breaks or the work that starts recurring, then compare the responsibility a pattern can take over. When the requirement goes away, try removing the structure too.

- Construction: choose a product with a [factory](./design-patterns/factory.md), compatible products with an [abstract factory](./design-patterns/abstract-factory.md), or accumulate options with a [builder](./design-patterns/builder.md).
- Behavior: vary a [strategy](./design-patterns/strategy.md), organize behavior by [state](./design-patterns/state.md), or add operations over known node kinds with a [visitor](./design-patterns/visitor.md).
- Boundaries: translate a contract with an [adapter](./design-patterns/adapter.md), wrap one operation with a [decorator](./design-patterns/decorator.md), or coordinate a subsystem with a [facade](./design-patterns/facade.md).
- Delivery: separate a [command](./design-patterns/command.md) from execution or define subscriptions with an [observer](./design-patterns/observer.md).
- Persistence: express queries with a [repository](./design-patterns/repository.md) or coordinate tracked changes with a [unit of work](./design-patterns/unit-of-work.md).
