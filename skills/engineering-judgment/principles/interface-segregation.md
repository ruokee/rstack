# Interface segregation

Interface segregation asks you to describe the capabilities a consumer actually needs. A reader of records should be able to depend on reading without also receiving transaction administration or deletion responsibilities. Separate interfaces when consumers and obligations differ.

Choose the smallest coherent capability rather than an interface per method. Some operations must stay together because they share a session, an invariant, or a lifetime. Too many isolated interfaces hide that relationship and burden assembly. A callable can represent one operation; a trait or protocol can represent related capabilities; concrete parameters remain appropriate for stable internal collaboration.

Check the real consumers, their obligations, and their lifetimes. When one consumer only reads, a broad interface forces it to handle unrelated failures and gives every change to the other capabilities a reason to touch it. When consumers share a session or transaction boundary, splitting the capability can make each caller coordinate the parts in the same order, which adds the coordination without removing knowledge.

For how responsibilities are chosen and implemented, see [Single responsibility](./single-responsibility.md) and [Interface segregation](skill://code-design/design-principles/solid.md#interface-segregation). For deciding which choices stay behind the interface, see [Leave breathe](./leave-breathe.md).
