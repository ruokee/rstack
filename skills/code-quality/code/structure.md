# Structural quality

A code smell is a symptom worth investigating. A structural finding explains which knowledge, responsibility, or dependency causes an actual cost. Check present use and confirmed changes before proposing a different shape.

## Long functions

Look for mixed abstraction levels, unrelated reasons to change, repeated state interpretation, and control flow that obscures a contract. A named extraction is useful when it gives a coherent operation a clear input, result, and responsibility.

A linear sequence, data table, flat dispatch, or necessary test setup can be long and readable. Line count alone gives no reason to split it. An extraction that makes callers reconstruct the original sequence can increase reading cost.

## Duplicated rules

Establish whether the locations express one rule with a shared authority and must change together. Independent product policies may look identical today. Derived or separately versioned representations may require generation or conformance checks rather than one runtime function.

For a rule copied into multiple callers, identify the actual disagreement or synchronization cost and report it. Decide the sharing boundary with [Change and sharing](skill://engineering-judgment/references/change.md), [DRY](skill://engineering-judgment/principles/dry.md), and [Rule of Three](skill://engineering-judgment/principles/rule-of-three.md). Money and protocol rules warrant careful consistency checks. Occurrence count alone does not choose an abstraction.

## Primitive representations

Look for **primitive obsession** where callers repeatedly infer units, roles, or rules from strings or numbers. Suppose three callers each interpret an integer amount and one mistakes cents for dollars. Locate where the unit was lost and check whether a wrapper would preserve it through construction and mutation. Keys and values in a mapping can also require this interpretation.

Recurring groups of fields or parameters suggest **data clumps**. Remove the end of a range. Can the start alone mean “read to the end”? If only complete ranges are legal, find the callers that keep having to pair the endpoints.

Check which invalid states the representation excludes and whether its guarantees come from compile-time checks, runtime checks, or usage conventions. Trace invariants through construction, mutation, aliasing, access, and nested mutable data. Judge field-assignment restrictions separately from the mutability of nested data. Choose runtime validation according to the project's input contract.

When fixing a demonstrated misuse requires changing the type model, use [type design](skill://code-design/type-design/overview.md). Show how the proposed types address the misuse at the call site. For example, distinct value types can prevent a unit or identity mix-up. An enum or record can make required combinations explicit.

Keep checks at the responsible construction or mutation boundary. Extra types also introduce conversions and interfaces; choose them for the actual rule they enforce. For the contract and representation decisions behind them, see [Contract scope](skill://engineering-judgment/principles/contract-scope.md) and [Type-system discipline](skill://engineering-judgment/principles/type-system-discipline.md).

## Foreign data dependencies

Feature envy means behavior depends on another owner's internal structure or duplicates that owner's decisions. Field-access counts are clues. Public records, reports, mappings, and pure calculations legitimately consume data.

Compare the dependency and caller knowledge before and after moving behavior. Move a decision to the owner of its rule and state when that reduces internal coupling, or expose a stable query containing only the data the caller needs. A move can exchange field access for callbacks, cycles, or a larger interface.

## Change diffusion

Shotgun surgery is one conceptual change scattered across owners, creating missed-update risk. Divergent change is one module serving independent reasons to change, causing unrelated edits and interference. Establish the concept and its owner before recommending a split or consolidation.

Protocol adapters, separately deployed consumers, and different storage formats can require several coordinated changes. Bring a scattered common rule under one owner when that removes missed-update risk. Separate independent responsibilities when that reduces demonstrated interference, keeping each invariant with the state and rules that enforce it. Explain the new dependency or interface cost and which variation is inherent.

## Thin wrappers

Compare the source and public contracts for accepted values, units, precision, error categories, required cause information, ownership, and observable effects. For a coordinating interface, trace the operations and order it promises, including partial failure and cleanup.

A useful name, translation, stable contract, lifecycle, replaceable boundary, or cross-cutting behavior can justify a wrapper. These responsibilities remain useful with one underlying implementation.

For a suspected middleman, compare the knowledge required of every caller if it is removed. Report indirection when the wrapper adds navigation and propagation cost without an independent responsibility. Check changes to error mapping, units, ownership, and compatibility before suggesting removal.

For a demonstrated translation defect, repair the responsible mapping while preserving the public contract. For a responsibility-free forwarding layer with proven navigation cost, simplify it only after accounting for all affected callers and their contract obligations. Further boundary design can use `code-design/design-patterns/adapter.md` or `code-design/design-patterns/facade.md`. When the dispute is whether a wrapper has an independent responsibility, read [Change and sharing](skill://engineering-judgment/references/change.md) to compare what work disappears, moves, or transfers when it is removed.

## Unnecessary machinery

Registries, configuration, parameters, and layers need a current responsibility or confirmed variation. Explain the concrete cost of tracing, extending, or calling them. When unused variation points cause that cost, prefer the direct operation or dependency that meets current contracts. Preserve extension points required by real consumers; simplification trades speculative flexibility for less maintenance. For the general tradeoff, see [YAGNI](skill://engineering-judgment/principles/yagni.md) and [KISS](skill://engineering-judgment/principles/kiss.md). Adding general machinery for imagined future changes is **speculative generality**. Third parties already using a published extension protocol give that extension point a present responsibility.

Dead-code claims need entry-point, registration, reflection, and dynamic-reference evidence. Comments become a maintenance issue when they contradict behavior or compensate for an avoidable structure. Public alternatives and necessary format duplication need their real consumer obligations checked.

## Repair direction

Choose the smallest change that removes the demonstrated cost. State the preserved behavior and affected callers. Transformation risks belong to [Change safety](./change-safety.md). Complete replacement structures can use code-design.

## Language guidance

For Python projects, see [Python type checking](../tooling/py-type-checking.md).

For Rust projects, see [Rust correctness](./rust-correctness.md).
