# Existing types

Start with a failing use or a recurring change that forces several callers to recover the same fact. Keep a working input for comparison. Trace both through creation, conversion, storage, restoration and consumption. At each decision, compare what the producer knew with what the consumer can tell.

## Locate the first divergence

For example, one view calls a zero-row import a failure while a summary counts it as a success. Compare both with a successful nonempty import and a rejected source. Read the actual [batch import example](./worked-example.md) for the full mapping.

- If the result already distinguishes success, fix a view that branches on row count. Check other readers of that decision.
- If a reason exists before serialization and disappears on reload, correct the conversion. Check a record written by the old version as well as a new round trip.
- If several consumers infer outcomes from independent fields, try constructing conflicting values. If the contract rules them out, attach the rows or reason to the corresponding variant.
- If the distinction holds at runtime, find the exact point where the checker loses it. Narrow a union or preserve a generic relationship in a signature before replacing a sound model. Dynamic keys can be part of the contract.

Use [diagnose](skill://diagnose) when explanations compete. To explain why an earlier design was chosen, use records and [historical reasoning](skill://thinking-method/references/why.md). Separate that history from the consumers and formats that still depend on it today.

## Follow a repeated workaround

Pick one `unwrap`, cast, assertion or repeated presence check. Imagine removing it. Which valid input would now fail, or which fact would the checker lose? Follow that fact back to the first operation that knew it. Compare two consumers of the same value.

- Both unpack fields after checking a tag. If the producer already returned a variant, locate the conversion that split it apart. If the producer permits mismatched fields, try the [job state example](./job-state.md).
- Both recheck a number after parsing. If a helper immediately unwraps a checked value, pass the precise type through that helper. If the check concerns current inventory, a previous read may be stale. See [guarantees](./guarantees.md).
- Several calls probe for a method before using it. Find the capability they share and decide whether all accepted inputs should provide it. For a genuinely optional capability, keep the decision at the place that selects behavior.
- A comment says “call this only after preparation.” Try skipping preparation and reusing the value after failure. Separate a missing phase constraint from a missing recovery operation.

Stop at the smallest repair that explains all affected uses. For example, if only a historical reader erases the result tag, repair the reader. Grouping fields or introducing a new class everywhere would leave that loss in place.

## Map old values to the target

Apply [type design](./overview.md) to every affected use before dividing the work. Name the target calls, legal combinations, identity and equality rules, owners, construction and mutation paths. Keep external schemas, query projections and internal values separate where their promises differ.

For each old case show the new value or operation, which information survives, and which writer owns it. Account for splits, merges, dropped fields and old data. Distinguish a representation change from fixing an interpretation or changing policy.

If a rejection now requires a reason, use a reason recorded for that exact import and source. If it is missing, expose the gap through the agreed error or resolution process. A placeholder would invent history. If the diagnosis alone answers the request, report the cause and affected uses.

For a cutover, use [existing code](../existing-code.md) to group the writers, readers and conversions that must move together. Check the first old record read by the new code and the last new record read by an old consumer where coexistence is required.
