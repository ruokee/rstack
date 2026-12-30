# Law of Demeter

The Law of Demeter, also called the Principle of Least Knowledge, limits how much a unit knows about another unit's internal structure. Its object-oriented formulation favors interaction with the receiver, arguments, created objects, and direct components. Use it to examine structural coupling, not to count dots.

Find the borrowed knowledge. Suppose shipping code follows an order to its customer, then to the customer's current address. The caller knows the object graph and has chosen which address represents the shipment. An operation that returns the order's agreed shipping destination can own that decision. If changing an internal relationship forces unrelated callers to change, ask which meaningful operation should hide the relationship.

Distinguish public structure. Transparent records, document trees, and wire formats intentionally expose structure. Traversing them is appropriate when that structure belongs to the consumer's contract. It still creates schema coupling; translate once when many consumers should be insulated from a changeable external representation. Fluent APIs, iterator pipelines, and builders can express a designed sequence through stable operations. Check what each step returns and whether it exposes internals.

Prefer a question or action in the caller's terms, such as determining a shipping destination or reserving inventory. Keep traversal and any associated rule with its proper owner. Adding forwarding methods for every field merely redistributes navigation. For deep mocks, examine whether the production caller knows too much or the check is coupled to internals.

See [Deep modules](./deep-modules.md) for hiding decisions and [Change and sharing](../references/change.md) for choosing coupling deliberately. For object collaboration and traversal exceptions, read [Law of Demeter](skill://code-design/design-principles/law-of-demeter.md).
