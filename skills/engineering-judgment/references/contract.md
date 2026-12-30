# Contract scope

Use this method when deciding what one side may rely on from another, when a validation or rejection is proposed, or when an existing behavior may become a commitment. Start from a real call. Read the applicable protocol, supported uses, and prior decisions. Write down what the caller must establish and what the implementation must guarantee in return.

A **precondition** is a condition the caller must satisfy at the call. The implementation may rely on it. When an invariant makes the precondition hold, trace who establishes the invariant and which operations maintain it. A **postcondition** states what holds when the operation finishes, given its preconditions: the promised result and state changes on normal return, and the agreed outcome on the specified failure. Explicitly agreed rejection, normalization, or ignoring puts that response inside the contract. Supported input variants, timeouts, cancellation, and partial effects need their own statements.

Keep four bases separate when they appear on the same call:

- What the contract openly promises.
- What the implementation happens to do today.
- What real callers already depend on, which forms an implicit interface.
- What a proposed change wants to promise next.

A type, one example, or the absence of a check does not show that an input is out of contract. Trace actual callers and tests. When sources conflict, take a case on which the interpretations produce different results to the person authorized to decide. Fixing a decision at one layer can also remove a choice from layers above or below; name who loses that choice and whether the promise requires it.

Consider `launch(workers: int | None = None)` again. Suppose callers are expected to pass a positive integer or `None`. A supported empty task can make `len(items)` produce zero. Whether to skip that task or treat it as one worker belongs to the party that understands the task. Do not clamp zero to one in the launcher. If the contract instead requires `ConfigurationError` for zero before starting any process, zero has become a promised rejection with a required type and timing. Check every supported entry path. If an existing constructor already provides both guarantees, use it. If a lower layer rejects after starting a helper process, move the check ahead of the side effect or create a construction path that carries the guarantee. A direct constructor and a record restored from history are separate paths to test.

For assertions, distinguish two cases that overconstrain implementations:

- **Underdetermined specification.** `workers=None` may legally choose any positive count. Assert that the count is positive, not the number chosen today.
- **Out-of-contract case.** A `DEBUG` switch may promise only "omit to disable, `DEBUG=1` to enable". The false result for `DEBUG=apple` is incidental. Do not make it a documented or regression expectation.

Confirm that a case is out of contract before classifying it that way. For such a case, keep the ordinary path and let the operation produce its natural result or error. An exploratory probe may record what happens today without creating an obligation.

**Single delegation: an implementation returns same-score items in insertion order. Should a test fix that order?** Check the interface description, real pagination calls, and stored data. If paging must be stable, first state what determines the order of tied items, even if the algorithm changes later. If the contract promises only that each item appears once and scores descend, assert those properties. When a client depends on the current order, explain the missed or duplicated items that changing it would cause before choosing between adding a promise and migrating the client.

Before changing existing behavior, find why it was kept and who still relies on it. An implicit interface can carry a real compatibility obligation even without documentation. When two requirements conflict, present the deciding call and its consequences rather than picking silently. Assertions follow the confirmed postconditions; out-of-contract observations stay separate.

Stop when the next action or assertion depends only on the stated postconditions and the relevant paths have been checked. If two interpretations still produce different user results, the remaining question belongs to the authorized decision-maker. For principles behind these judgments, see [Contract scope](../principles/contract-scope.md), [Boundary discipline](../principles/boundary-discipline.md), [Leave breathe](../principles/leave-breathe.md), and [Type-system discipline](../principles/type-system-discipline.md). For enforcing properties along paths, see [Establishing guarantees](./guarantees.md). For language mechanisms that carry a guarantee, see [Carry a guarantee through a call](skill://code-design/type-design/guarantees.md).
