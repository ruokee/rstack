# Contract scope

Before adding or removing a check, use design by contract to assign responsibility. Ask what the caller must establish and what the implementation must guarantee in return. A value can be easy to supply and still fall outside the contract.

## Identify the contract

Start with a real call. Check the applicable protocol, supported uses and prior decisions.

- A **precondition** is a condition the caller must satisfy at the time of the call. The implementation can rely on it. If an invariant ensures the precondition holds, trace who establishes that invariant and which operations maintain it.
- A **postcondition** states what must hold when the operation finishes, given that its preconditions held. For a normal return, check the promised result and state changes. For an exception, check the agreed exceptional postcondition.

An explicit requirement to reject, normalize or ignore an input puts that response inside the contract. Preserve compatibility with supported input variants and agreed handling of timeouts, cancellation and other failures.

A type, an example or the absence of a check alone cannot establish that a case falls outside the contract. If the distinction matters, trace actual callers and existing tests. When evidence conflicts, take the deciding case to the owner before changing behavior.

## Decide whether to validate

Suppose a launcher takes `workers: int | None = None`. By agreement, a positive integer requests that exact count and `None` requests automatic selection. The mapping from values to allocation policies is a partial function: its domain covers only some values the type can represent.

Keep the simple parameter and pass it through. Passing zero violates the precondition. If a supported caller computes zero, fix the calculation. Do not introduce a positive-integer wrapper, clamp the count to one or add a dedicated rejection for that mistake.

Now require the launcher to raise `ConfigurationError` for zero **before starting any process**. Bringing zero into the contract weakens the caller's precondition. The implementation must guarantee both the exception type and its timing. Check whether the runtime already provides both guarantees. If so, use it. Otherwise establish the missing guarantee at the [responsible boundary](./boundary-discipline.md).

When choosing a new contract, weigh the cost of a mistake and how easily callers can meet the precondition against the cost of writing, running and maintaining the check. Rarity alone settles neither the obligation nor the risk.

## Assert only what the contract guarantees

Distinguish two ways a test can overconstrain the implementation:

- **Underdetermined specification.** The same valid call admits multiple correct results. Suppose the runtime may choose any positive count for `workers=None`. Test that the count is positive. Do not pin the particular count chosen today.
- **Out-of-contract case.** Suppose a development switch supports just two uses: omit `DEBUG` to disable tracing or set `DEBUG=1` to enable it. `os.getenv("DEBUG") == "1"` can be the entire implementation. Test those two uses. The false result for `DEBUG=apple` is incidental. Keep it out of documentation and regression assertions.

Classify a use as out of contract only after confirming it falls outside the scope of the interface's guarantees. Do not label it language-level undefined behavior.

For out-of-contract cases, keep the ordinary path and let the operation produce its natural result or propagate an error. Do not add a special check, rejection, diagnostic, fallback, retry or migration. An exploratory probe can record what happens today.

Before simplifying existing code, check whether callers already rely on incidental behavior. Such dependencies form an implicit interface. Remove confirmed unnecessary handling within scope, including tests and documentation that merely mirror the branch. Replacing a fallback with a dedicated rejection would still make the operation responsible for that case. For comparing agreed guarantees, real use, and proposed new commitments at the same call, see [Contract scope](../references/contract.md).
