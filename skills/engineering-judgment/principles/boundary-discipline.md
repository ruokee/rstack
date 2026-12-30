# Boundary discipline

A boundary is the point where an operation accepts a representation governed by another contract, such as configuration text, a request, or a stored record. If the need for a check is unclear, start with [Contract scope](./contract-scope.md). For each necessary check, identify the property it establishes and the operation responsible for it.

For a configuration timeout, parsing can establish its unit and nonnegative range. The calculation that consumes it can then rely on those properties while they remain valid. The same configuration may name a file. That file's availability can change after parsing, so opening it still requires handling the actual I/O result.

Separate conversion from decisions over the accepted model. Keep calculations independent of framework access where their meaning allows it. Coordination owns the surrounding I/O and propagates real failures. When rejection is part of the contract, report the error where there is enough context to explain it. A forwarding layer can pass through an existing diagnosis when it meets the caller's needs.

Repeated checking of an unchanged, established property adds maintenance without strengthening the contract. Recheck or synchronize when the property can change: a shared balance, mutable alias, historical record, or alternate construction path may need a different guarantee. Apply the same reasoning to internally produced data.

Expose the model consumers need. Keep transport and framework details with their adapters unless the public contract deliberately includes them. See [Type-system discipline](./type-system-discipline.md) for construction guarantees and [Isolate before sharing](./isolate-before-sharing.md) for mutable-state ownership. For comparing which path, fact, and moment can enforce a needed property, see [Establishing guarantees](../references/guarantees.md).
