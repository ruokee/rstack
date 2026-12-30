# Type design

Look for relationships that people repeatedly reconstruct from values or remember between calls. Use the language's type system to carry those relationships through construction, signatures and operations. Start with [existing types](./existing-types.md) when diagnosing a failure or deciding how much to change.

## Find a use that depends on the relationship

Trace a value from its producer to a decision. Which arguments travel together? Where do callers repeat a check, unpack a result, cast away a type or rely on a particular order of calls? Change one fact and say what should happen. A different outcome gives the distinction a purpose.

Suppose callers repeatedly check `start` and `end` for absence. Ask what `start` alone means. If it means “read to the end,” a one-sided range is valid. If both endpoints must be present together, make the whole `Interval` optional. Now a consumer that only handles complete intervals can take `Interval` directly. A separate construction rule must still establish `start <= end`.

Co-occurrence alone is weak evidence. A message, timeout and retry count often appear together. If callers reuse the same delivery policy across different messages, the last two values form a useful unit. If only one call needs them, named parameters may be enough.

## Decide whether a type earns its place

Imagine removing the wrapper. Which specific mistake becomes possible, which fact disappears, or which rule returns to callers? Separate these decisions:

- **Name.** A field name or alias can explain a unit or a role. An alias still accepts the underlying type.
- **Interchangeability.** When two integer IDs select different entities, let the checker distinguish them. A transfer between two accounts still needs names for the source and destination.
- **Admissible values.** Rejecting zero and rejecting an order ID in a user lookup are different requirements. Choose the [construction paths](./guarantees.md) that must enforce each one.
- **Runtime representation.** A record can bind facts together, control updates or give a value distinct equality. Count extra objects, conversions and changes to the wire format. In [batch import](./worked-example.md), the IDs need distinct roles; each row only needs its text.

These choices combine. A checked user ID can still travel as an integer. A single-field wrapper around an unrestricted integer can still admit zero. If the reader only needs a better name, stop there.

## Express the relationship

Write a correct call and the plausible mistake beside it. Choose the simplest mechanism that distinguishes them.

- **Composition.** A product type combines all its components in one value. For example, a record can name both endpoints. Keep a mapping for lookup by actual keys, a sequence for repeated or ordered items, and positional access for a genuine positional protocol. For questions about what facts belong together or how to store them, read [data modeling](../approaches/data-modeling.md).
- **Alternatives.** A sum type distinguishes alternatives and attaches each payload to the case that requires it. Pending, success and failure with two independent optional payloads allow twelve combinations. Three variants express the three legal cases. An empty collection still belongs to success. Branch on the case before reading its fields.
- **Independent dimensions.** A patch says whether to write. The target type says what can be stored. Preserve omission separately from a nullable value. Compare [Python field defaults](./python.md#decide-whether-omission-survives) and [nested types in Rust](./rust.md#carry-data-in-the-case-that-needs-it). A lookup returning zero, a missing record and a query still in progress may each require a different next action.
- **Lookup outcomes.** A valid ID can outlive the record it identifies. Separate absence from a failed lookup according to the [caller's next action](../interfaces.md).
- **Dependencies.** If selecting the first item preserves its element type, use a type parameter. If the decoder implementation determines the result, couple the result type to that implementation. If a consumer only reads, express the required capability. State semantic requirements such as ordering separately.
- **Authority over time.** Use borrowing or a read-only view for limited access. Distinguish the right to mutate from the ability to observe changes through another alias. For an operation available only after preparation, consider consuming a prepared value. For runtime phases with different payloads, compare variants and a [state machine](../approaches/state-machine.md).

For a new cancellation case followed by a late result, see [job state](./job-state.md). For language choices see [Python](./python.md) and [Rust](./rust.md). Both use the same update contract. For a model that must also preserve a wire format, see [batch import](./worked-example.md).

## Follow the guarantee

For each important claim, find where it first becomes true, what carries it and how it can expire. To choose between carrying a checked value and checking again, read [guarantees](./guarantees.md).

1. **Establish it.** Inspect public constructors, factories, parsing and restoration. A factory checking endpoint order establishes it for that factory's results. An unrestricted constructor may still admit reversed intervals. Put the rule on all supported paths or limit the claim to checked values.
2. **Preserve it.** Trace copies with changes, setters, nested aliases and projections. Changing endpoints independently can break their order. Replace the interval as a unit when the two must change together. Splitting it back into integers gives the next caller the original problem.
3. **Find the limit.** A file path and digest describe one observation. Reading the path again can yield different bytes. Keep the data or a stable version when later operations need that exact content. A stored state describes what was read. A legal transition, durable write or external effect needs evidence from the operation responsible for it.

## Try the call again

Show which mistake is now unrepresentable, which the configured checker reports, which the boundary rejects, and what still relies on the caller. Try one valid edge and one change, such as an added result case. Include the cost of conversion, allocation and copying. Keep the direct representation when wrapping would only move unpacking to the next call.
