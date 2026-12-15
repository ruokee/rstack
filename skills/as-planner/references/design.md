# Refine the design

A design question can start from usage: who does what under which conditions, and what result do they expect? When an order is partly shipped, for example, "cancel the order" may mean cancelling the remaining items, or it may mean refunding the shipped part. Laying both results out helps the user clarify intent, and it shows which distinctions the interface must express.

Use [domain-driven-design](skill://domain-driven-design) to clarify business meaning, and [system-architecture](skill://system-architecture) to find who holds the data and owns recovery. [code-design](skill://code-design) helps work out how callers complete an operation, and [type-driven-design](skill://type-driven-design) helps express the data and state that operation needs. Following one call through produces evidence that can send you back to revise an earlier design.

Delivery planning can also refine a design. Use [plan-task](skill://plan-task) to sketch a migration order, and two units may turn out to read the same field differently. Both readings can go into a `Draft` through [write-spec](skill://write-spec), so the discussion continues around what that field gives readers.

## Business rules

In a batch of three contacts, one has a duplicate email. Skipping it adds two; stopping the batch adds none. Use the [ubiquitous language](skill://domain-driven-design/discovery/language.md) or [domain behavior](skill://domain-driven-design/tactical/behavior.md) of [domain-driven-design](skill://domain-driven-design), and keep asking through preview, confirm, and write to find the step where the two readings first give different results. The partial-shipment case above also frames who still owes what after a cancellation.

Existing implementation and documentation show how the terms are used today. The business decides what commitments to make from here. Write the definitions, examples that separate the two meanings, and existing compatibility requirements together. While a rule is unsettled, an interface sketch can show both consequences; agreed error categories and messages can stay as design inputs.

## System boundaries

Pause on responsibility when a new external actor appears, two components can both write the same fact, a failed handoff has no owner, or a request leaves a mechanism without saying what is retained. Read the [boundaries](skill://system-architecture/core/boundaries.md), [failure](skill://system-architecture/core/failure.md), or [migration](skill://system-architecture/software/migration.md) material of [system-architecture](skill://system-architecture); people and process are system objects too.

Three judgments are typical. Who decides, who holds authoritative data, and who can commit writes. What a handoff promises, how partial completion becomes visible, who recovers after failure, and how in-flight operations continue. Which responsibilities stay and which go to an external component or a person. When leaving repository-level distribution, do you remove only the installer, or also stop shipping the Skill bundled with the component, and who updates installed copies? The two answers imply different retained entry points and migration scope. Compare candidates against the same failure scenario, for example whether readers can still find an alternative path when a component entry fails. When a diagram helps, choose the view by the question readers must answer.

How to cut modules inside a unit is usually settled on site. Deployment and process arrangements need a conclusion here when they affect fault isolation, data ownership, or a cross-team handoff.

To compare keeping the status quo with replacing a mechanism, evaluate candidates against the same set of operating situations from [decisions](skill://system-architecture/core/decisions.md). When the queue is down, for example, who keeps pending exports, and who resumes them after recovery? Hand the decision maker the commitments each option can meet and the operating cost it carries.

## Call contracts

The contract needs writing down when several callers interpret the same rule differently, when callers must know a module's internal structure, when a new capability has no obvious home, or when a different implementation would break callers. Read [code-design](skill://code-design) and [interfaces](skill://code-design/interfaces.md); add [existing code](skill://code-design/existing-code.md) when existing callers must migrate.

How callers complete an operation, including failure and edges. `write_report(out, rows)` borrows the caller's stream; `save_report(path, rows)` opens and closes its own file. The two make different promises about resource ownership and state after failure. Inputs, outputs, errors, ordering, ownership, and observable cost all need stating: what a failed partial write leaves behind, whether the operation can safely be redone, what the caller can still do afterwards. Once consumers depend on field names, error categories, and ordering, they are compatibility promises. If a detail is only today's implementation, describe it as implementation and do not raise it to a contract.

Use [blast-radius](skill://blast-radius) to trace actual callers along public entry points, and write the results they depend on into the contract. Give the next owner a call example that shows what success and failure each leave behind, and how old callers migrate. Local choices such as helper functions, algorithms, file layout, and log wording belong to the maintainer, guided by existing usage.

## Data representation

When illegal combinations can be constructed; when absent, explicitly cleared, empty collection, and not-yet-obtained cases are mixed together; when two identifiers of the same kind can be swapped; when the internal model, transport format, and persistence format disagree; or when type escapes keep recurring, the data shape has not yet stated the judgment. Read [type-driven-design](skill://type-driven-design); read [existing models](skill://type-driven-design/references/existing-models.md) first when changing an existing model.

For example, take a history record with an explicit `null`, and hand it to the baseline and the candidate query. Then compare a record with a missing field the same way. If the agreement preserves old behavior, a candidate that returns records the baseline skipped is a regression. Identifiers work the same way: would swapping two identifiers with the same underlying type point at the wrong object? Starting from real calls shows which roles, units, or states deserve their own type.

Trace how a record is constructed, updated, and read back, and find which step establishes each guarantee. When planning a migration, use the old and new field mapping to check how producers, consumers, and historical data batches read and write. A Python project can combine the existing model with [Python type models](skill://type-driven-design/references/python.md) from type-driven-design.

Go back to business rules when business meaning is still missing; do not let types decide the rule. Constructor internals, private field types, and in-module naming are left to implementation. External schemas, persistence formats, and semantic distinctions that change behavior must be settled at handoff.

## Distinguish candidates by observation

[prototype](skill://prototype) turns a difference in design into one actual observation. For example, compare how a table and a card read with the same long-title record; or observe an interface between a callback and a refresh to see whether readers see stale state. When you need to check a specific version's capability or an external precedent, use [research](skill://research) to add sources.

For a two-way comparison, use the same inputs and actions. When testing whether an approach can work at all, one prototype answers the question. Record the behavior and timing you observe; visual preference and acceptable cost are weighed by the user.

A planned experiment can deliver inputs, observation points, and how each result would change the design. After running it under the authorization at hand, deliver the actual observation, applicable conditions, recommendation, and a reviewable artifact. Prototype code can be discarded when the experiment ends.

## Compatible migration

Treat it as a migration when existing consumers, historical data, or runtime behavior must stay; when old and new implementations must coexist; when rollback matters; or when behavior changes have slipped into a "refactor". Historical records entering new code count too. Read [blast-radius](skill://blast-radius) first to trace consumers, data, and operating conditions, then [migration](skill://system-architecture/software/migration.md); for code-level adjustments read [existing code](skill://code-design/existing-code.md).

To decide whether to retire an old entry point, use [why](skill://thinking-method/references/why.md) to find why it was kept. Who depends on it, and what choices existed then? Separate the reasons in the decision record from the evidence that it is still used today. The first explains a past choice; the second helps judge whether the compatibility promise can be released.

When someone suggests repeating the last migration, use [analogy](skill://thinking-method/references/analogy.md) to check the writers, old-version readers, and rollback conditions in both cases. Both may switch a read entry point, for example, while old clients are still writing this time. The last switch's experience can be borrowed; handling data during the write needs its own arrangement based on this case's facts.

Write separately what behavior must be preserved and what is deliberately changed. Judge a pure refactor by behavior preservation; an intentional change needs a new requirement behind it and cannot change results consumers depend on under the name of refactoring. List affected consumers, persisted data, and runtime entry points in full. After `retryAfterMs` is renamed, every in-repo type changed, while `tools/poller.py` outside the repo still reads the old key. That path decides whether a compatibility obligation exists.

Then settle the coexistence window, write authority, and switch order. Decide whether to prepare a readable complete copy before switching the entry point or stop the old path outright, and at which point you can still stop safely. Do not skip rollback conditions: reversing routes alone drops data the new authority has already written, so check current data, external effects, and deployment relations separately. For each stage, state the entry condition, completion evidence, and recovery owner. Copy utilities, iteration order, and internal steps that produce no externally observable intermediate state are left to implementation. When consumers can see an intermediate state during the switch, that is a planning decision.

## Quality targets

"Fast", "stable", and "cheap" have no numbers. Turn the goal into something measurable first when two options trade off latency, memory, or reliability; when tail latency and concurrency change the conclusion; when the baseline is unknown; or when several goals conflict. Read the [scaling](skill://system-architecture/software/scaling.md), [dynamics](skill://system-architecture/core/dynamics.md), or [resilience](skill://system-architecture/software/resilience.md) material of [system-architecture](skill://system-architecture). To judge the level of the existing implementation and tests, use [code-quality](skill://code-quality); it assesses the status quo and does not pick targets for you.

A page waits for 100 parallel requests to finish. If they are independent and each returns on time with probability 0.99, the whole page finishes on time with probability about `0.99^100 ≈ 0.366`. If the requests share a bottleneck, observe the page completion time directly. At a steady arrival rate of 200 per second with an average lifetime of 0.5 seconds, 100 operations are in flight on average. If each holds 2 MB for its lifetime, that is about 200 MB on average; peak and queueing need their own inputs. Once the numbers are written down, separate the guarantees consumers depend on from internal targets, who bears the cost, and which target yields first when something is unacceptable. Where only measurement can settle the point, plan a prototype or a benchmark; without measurement conditions, mark the conclusion as unproven instead of writing it as a guarantee.

A goal constrains design or implementation. Algorithms, data structures, caching strategies, and micro-optimizations are left to the Builder, who chooses from on-site evidence.

## State semantics

Put state on the table when results depend on the allowed transitions and ordering; when cancel, retry, or recovery semantics are unclear; when multiple participants interleave operations; when a crash leaves state unexplained; or when state is visible to consumers and nobody states what each state promises. Read [type-driven-design](skill://type-driven-design) first for single-object semantics and representation; return to [boundaries](skill://system-architecture/core/boundaries.md) for protocol boundaries and write authority.

Use [modeling](skill://thinking-method/references/modeling.md) to separate "local wait" from "external operation": the caller has timed out while the external operation may still succeed. Write down who can change state and who can observe the result, then walk both "the request completes first" and "the cancellation arrives first". These two paths help state what cancellation, a late result, and recovery should each do.

If [statechart](skill://statechart) is installed, it can map transitions or counterexamples to actual operations when the user wants to draw a state model, check event interleavings, or maintain an existing model. A short transition table also works for reasoning in discussion. Once state semantics and recovery promises are settled, the Builder can choose the representation, such as an enum, a class, or a local transition function.

## How methods combine

How methods combine depends on what one decision gives the next piece of work. For example:

- The partial-shipment business case explains the operations an interface must separate. Drawing those operations' inputs and results may expose two rules hidden under one word.
- Settling who holds authoritative data helps write a cross-component handoff contract. Conversely, walking through who recovers a failed handoff can reveal two components writing the same fact.
- Sketching migration batches with data samples shows which old values the target type must still keep. Distinctions already settled in the model also help order the switch of producers, consumers, and historical data.
- Observing a real load to compare interface options, or walking a cancellation through state transitions, brings the evidence back to the design choice it affects.

Supporting methods each have a place. To separate promises consumers depend on from practices implementers can adjust, read [leave room to breathe](skill://engineering-principles/references/leave-breathe.md) in [engineering-principles](skill://engineering-principles). When a proposed mechanism is more complex than the original problem, read [subtract before add](skill://engineering-principles/references/subtract-before-add.md) and list the existing approach as a candidate too. When one wrong switch would invalidate later observations, read [verify before advancing](skill://engineering-principles/references/verify-before-advancing.md) and place the check before the action that truly depends on the result.

[blast-radius](skill://blast-radius) can point out which consumers, historical data, and runtime entry points an interface, type, or migration affects. [code-quality](skill://code-quality) can assess the baseline implementation and tests. For a scenario that must distinguish a wrong result, the Evaluator can use a wrong candidate to check whether existing assertions observe that promise.

When a migration turns up a new entry point, connect it back to the user action as described in [tracking existing behavior](./discovery.md#look-up-verifiable-facts). When a design discussion spans several business choices, use [discussion tradeoffs](./discovery.md#ask-the-user-to-choose) to sort out which decision affects the next.

## Hand over the decision

Who depends on this decision today? If it goes another way tomorrow, who has to change? Write the behavior, errors, ordering, formats, and compatibility window that consumers depend on into the relevant units. For priorities and acceptable costs, hand the situations and their consequences to the user. When several implementations can meet the same promise, write the expected result and let the Builder choose under on-site conditions.

A stage can deliver a recommendation, a design, or a handoff draft. Record the conditions the conclusion rests on and the facts still to observe. To connect to implementation, use [write-spec](skill://write-spec) to assemble the agreement and [plan-task](skill://plan-task) to check each unit's inputs and dependencies; existing material can be cited directly. Write the acceptance conditions and the scenarios that distinguish a correct result from a plausible wrong one into the relevant units; the Evaluator chooses how to verify them.

Walk the route from the next owner's position. Where does the Builder get the input for the first step? Which scenario or observation lets the Evaluator catch a plausible but wrong implementation? That walkthrough also helps continue the discussion of unsettled business rules. Permission to run a prototype, modify the project, or enable an asset comes from the user request and project conventions.
