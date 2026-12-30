# Single responsibility

Single responsibility groups behavior by the reason it changes. When different requirements control different rules, combining them makes a change to one requirement force edits for another. Split behavior along those reasons; cohesion matters more than the number of operations in a module or class.

Ask which rule changed in recent work and how far its consequences spread. For example, invoice calculation, document layout, and storage format can change independently. Each can have its own contract while one use-case operation coordinates them. Splitting every arithmetic step into an object would scatter the calculation's responsibility instead.

The number of methods or fields does not decide the boundary. A module that coordinates several steps can still have one coherent responsibility, and two small modules can divide one rule that must change together. Check what must stay consistent and who owns each decision; splitting also adds coordination and indirection.

For deriving shared boundaries from changes that must happen together and changes that must stay independent, see [Change and sharing](../references/change.md). For how responsibilities are assigned and implemented in code, see [Single responsibility](skill://code-design/design-principles/solid.md#single-responsibility).
