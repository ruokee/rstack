# Liskov substitution

Liskov substitution requires an implementation to honor the contract consumers were given. It must accept the promised input domain, preserve invariants and permitted histories, and deliver the promised results and failure behavior. A subtype must not strengthen preconditions or weaken postconditions.

For example, a read-only collection cannot satisfy a mutating interface by offering a mutation method that always fails. A writer that permits partial writes is valid under a partial-write contract and invalid under a contract promising complete output on success. A replacement implementation must also preserve timing, resource ownership, error meaning, and aliasing behavior where consumers rely on them.

Type compatibility checks only the properties represented in the type system. Timing, resource ownership, error meaning, and aliasing behavior need explicit contracts and appropriate checks. Reusing implementation and promising substitutability are separate decisions; see [Composition over inheritance](./composition-over-inheritance.md).

Before promising interchangeability, compare the implementations on failure modes, partial output, ordering, retained state, and resource release. If the shared contract cannot express a difference consumers depend on, narrow the promise or split the abstraction. Not every implementation needs to share one interface.

For deciding what consumers can rely on, see [Contract scope](./contract-scope.md) and [Contract scope](../references/contract.md). For implementation guidance, see [Liskov substitution](skill://code-design/design-principles/solid.md#liskov-substitution).
