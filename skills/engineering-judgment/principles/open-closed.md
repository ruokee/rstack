# Open closed principle

The open closed principle protects a stable operation from a known direction of variation. An extension mechanism fixes a contract that new implementations satisfy, so existing consumers need not change with each new implementation. Its value depends on the stability of that contract and on the cost of changing existing consumers.

Choose the mechanism by the actual variation and the language. A function parameter, generic parameter, trait, protocol, registry, or configuration can carry the extension. A closed enum with exhaustive matching makes a known set of variants visible and makes added variants require attention at affected matches. An extensible interface lets new implementations supply behavior without updating each consumer. Decide which of variants or operations is expected to change independently.

An extension obligation needs evidence. A plugin protocol is justified by an actual need to add implementations after release; the number of current implementations is insufficient. See [YAGNI](./yagni.md) before fixing a contract in advance.

For example, an overview that says "provides exception-handling factories in 3 categories: default, openai, and anthropic" requires updating both the list and the count when `foo` is added. Repeated across documents, a local extension causes several synchronized edits. A stable overview states the shared responsibility, while the mechanism's reference lists the available factories. Counts derived from that list introduce another synchronization point; see [DRY](./dry.md).

In the other direction, an extension point serving a single current implementation adds configuration, dispatch, and maintenance obligations. When the contract itself may still change, fixing it early turns local changes into contract changes. Compare the total complexity with [KISS](./kiss.md). For implementation techniques, see [Open closed principle](skill://code-design/design-principles/solid.md#open-closed-principle).
