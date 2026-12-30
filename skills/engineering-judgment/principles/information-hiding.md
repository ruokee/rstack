# Hide details

Hide details asks which design decision can change independently and keeps it behind an owner, so consumers need not know it. David Parnas's criterion is to hide decisions likely to change: a storage representation, an algorithm, a protocol translation, or a coordination step. Consumers then depend on the meaningful operation instead.

Information leaks when consumers must coordinate around the hidden decision anyway. Reading private storage fields, repeating the same error mapping, or reproducing internal initialization order means the decision is still shared knowledge. When it changes, those consumers still change with it. A wrapper that only renames an operation hides nothing.

Hiding depends on the intended contract. A protocol library may deliberately expose wire concepts. A data record may deliberately expose its fields. Transparent structures belong to the consumer's contract, and hiding them would remove needed control.

This principle selects what decision to hide. [Deep modules](./deep-modules.md) measures how much capability an interface delivers relative to what callers must know. [Change locality](./change-locality.md) bounds where a change must be edited. [Leave breathe](./leave-breathe.md) decides whether a choice should stay with the implementation or the operator. For implementation guidance, see [Deep modules](skill://code-design/design-principles/deep-modules.md); for choosing a sharing boundary, see [Change and sharing](../references/change.md).
