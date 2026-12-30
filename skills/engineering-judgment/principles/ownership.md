# Explicit ownership

State and resources have a period of valid use and an obligation to release or finish. Assign an owner that controls final release and has the facts and authority to meet that obligation. Transfer responsibility only to a party that can obtain the needed facts, control the effect, and complete the work under failure.

For example, a report save operation can own opening, writing, and closing a file, while a borrowed-writer operation supports an existing stream. The owner releases the file; the borrower uses it within the agreed lifetime. A pool grants a lease and takes the resource back when the lease ends. Ownership and usability are distinct: a failed write leaves a borrowed stream with its owner, and whether another operation can succeed depends on the underlying failure. A connection returned after an error may need rollback, reset, or discard.

Separate writing from completion. Flushing output, committing a transaction, acknowledging a message, and awaiting a task are different observable outcomes. Callers need to know which completion they depend on. A buffered writer may attempt another write during drop and ignore the error; explicit flush exposes failure on the success path. Automatic cleanup such as Rust `Drop` or Python context exits performs its defined action and may have no result channel.

Handle partial acquisition and cleanup failure. Acquire dependencies before their dependents and release dependents first. Register cleanup as each acquisition succeeds. Decide whether concurrent failures propagate, chain, aggregate, or report separately. Shared ownership with reference counting tracks owners but does not synchronize access or break cycles. Async cleanup may require an explicit awaited close or scope.

For who relies on a resource and how long, see [Leave breathe](./leave-breathe.md). For paths and timing, see [Establishing guarantees](../references/guarantees.md). For language mechanisms and lifecycle patterns, see [Resource lifecycle](skill://code-design/approaches/resource-lifecycle.md).
