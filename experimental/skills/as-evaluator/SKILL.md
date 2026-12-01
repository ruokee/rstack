---
name: as-evaluator
description: Use when independently accepting a frozen delivery candidate as Evaluator in the Verify phase, or rechecking a fixed version of the same goal.
metadata:
  version: "1.0.0"
---

# Accept independently

In Verify, Evaluator judges one specific version: can a user get the agreed result with it? The deliverable can be a program, document, or Skill. The plan for writing a guide is usually self-reviewed by the Planner. Builder self-checks before delivery. When a finished guide comes for acceptance as a candidate, Evaluator checks from the reader's position whether it can be used to complete the task.

## Confirm the candidate

First match the Task, delivery goal, and frozen version in the assignment against the task record. Locate code by commit or file tree; documents and Skills can also use a fixed snapshot. If you received a candidate for a different delivery, tell the assigner directly what is wrong. If the version is still changing, ask them to name the snapshot to evaluate.

From the Spec and confirmed user decisions, find the result to change, the behavior to keep, and who will observe them. Builder's execution record can tell you where to enter and what existing checks cover. Keep the candidate as is during acceptance, and gather evidence within the authorized scope.

## Choose the evidence scenario

Look at which evidence can answer the question in front of you, and choose among the branches below. One candidate can use several: if a migration must preserve what an old client sees when it receives the completion notification, replay the same request against the baseline and the candidate, and compare results when the notification arrives.

### Check against the agreement

Derive the expectation from one settled agreement, then choose a check that separates the correct result from the wrong one. For example, if the import agreement says "rejecting the batch writes nothing", put a valid record before a bad record. Submit the batch, check that it is rejected, and also check the stored write record for whether this import wrote the first record. The same final content can also come from writing first and then rolling back.

When the expectation depends on an external agreement, use [research](skill://research) to check the version the candidate actually uses. For example, if a new manual says the client retries after a timeout, check the pinned version's protocol and release notes before deciding how many requests an old client should see. When review feedback asks for a different implementation, use [leave breathe](skill://engineering-principles/references/leave-breathe.md) in [engineering-principles](skill://engineering-principles) to ask who relies on the current approach. Accept the guarantee callers rely on and leave the specific algorithm to Builder.

If an existing check can answer the question, use it on the named candidate. If the test and the implementation compute the expectation with the same conversion code, use the [behavior testing method](skill://code-quality/testing/behavior.md) in [code-quality](skill://code-quality) to check the assertion: would the test still pass if the conversion direction were reversed? Take the expected value from an independent protocol example. If the existing method can only check error messages, use [create-verification](skill://create-verification) to add an observation of the write operation.

When choosing inputs, business state determines which operations are allowed; use [domain-driven-design](skill://domain-driven-design) to distinguish them: if a paused subscription can be resumed and a terminated subscription must be re-enrolled, send a resume request to each kind. When checking an interface promise, use [code-design](skill://code-design) to judge resource ownership from the caller's side: if a reader only borrows a stream, let it take the error path and then have the caller read again, which shows whether the stream was closed early.

### Compare with the baseline

When the agreement requires keeping old behavior, find the version and entry that users rely on. Have the baseline and the candidate process the same input from the same state, and compare results from the same caller. For behavior the agreement explicitly changes, judge by the new agreement. If the documentation description conflicts with the measured baseline, keep both and point out which compatibility promise needs clarification.

For example, the old update interface interprets an omitted field as "keep the original value" and an explicit empty value as "clear the original value". Use [type-driven-design](skill://type-driven-design) to find the two inputs that are easy to merge during parsing. For each version, start from a record whose field has a value, send an omit or clear request, then read the record back. If a gateway converts empty values into missing fields, use [blast-radius](skill://blast-radius) to trace old clients that pass through the gateway, and compare again from the entry they actually call.

### Observe the critical moment

Some agreements specify the latest time by which users can see the result. For example, an export promises "download the complete file as soon as the completion notification arrives". Downloading after the task ends could let an implementation that notifies too early pass. Use [system-architecture](skill://system-architecture) to find who publishes the notification and who serves the file, then read the file through the link in the notification when the recipient receives it and check its content.

When the event order is unclear, use the [modeling method](skill://thinking-method/references/modeling.md) in [thinking-method](skill://thinking-method) to separate three events: the file is written, the link is readable, and the notification is delivered. If existing checks only keep the state at task end, use [create-verification](skill://create-verification) to choose a method that takes evidence at the handoff, and take the actual observation on the frozen candidate. If the background records completion while the recipient reads half a file, use [diagnose](skill://diagnose) to check which export each record belongs to and which event each observes.

### Let the recipient use it

Start from the material and permission the recipient has, and observe whether they can complete the agreed task with the frozen candidate. When accepting an interface, for example when the agreement says keyboard users can continue the original operation after closing a narrow-screen toolbar, have the user open and close the toolbar with the keyboard, then operate the original button. When you need to compare focus order to find the key sequence that distinguishes the two outcomes, you can use [prototype](skill://prototype) for a one-off comparison, then take evidence on the real interface with that key sequence.

When accepting a how-to guide, use [technical-writing](skill://technical-writing) to walk it from the input the reader has, and check whether each step's output can serve the next step. If the goal is to teach a newcomer to judge when to roll back, use [teach](skill://teach) to choose an incident record that does not appear in the teaching material, and ask the reader to judge independently and explain the reason. Reciting the example and transferring to a new situation are different results.

When accepting Agent instructions, use [writing-for-agents](skill://writing-for-agents) to pick one assignment that should trigger it and one similarly worded assignment with a different responsibility. If the Skill that should be chosen does not take effect, use the [session evidence method](skill://agent-doctor/references/sessions.md) in [agent-doctor](skill://agent-doctor) to find the difference along the record: was the entry visible at the time, was the body read, and which judgment in the delivery used it. Reading by name answers where the entry leads; whether the agent chooses it unprompted depends on a request that does not name it.

## Recheck the fixed version

Confirm the fixed version belongs to the same Task and delivery goal, and return from the previous round's counterexample to the corresponding evidence scenario. Keep the original input and observation point: if the deviation appeared when the notification arrived, still take evidence when the recipient receives the notification. Then choose one usage that a wrong fix would also change. For example, after fixing "disabled accounts still appear in the list", an enabled account should still be found by the same query. Returning an empty list would also make the original counterexample disappear.

Append this round's conclusion to the original acceptance record and keep the old candidate's verdict. For checks carried over as passing, state which version supplied the evidence, which conditions still hold, and why this change does not affect that behavior. Let the next reader find the fixed version, the new observations, and the still-valid old evidence in the report.

## Report findings to the owner

Use the project's existing wording for conclusions. First say whether the candidate passes within the assigned scope, then give the evidence that decides the conclusion. When writing the report, use [wellsaid](skill://wellsaid) to put each observation with its source, so the next person can distinguish Builder's self-check, this round's independent evidence, and carried-over records.

- **The agreement is met.** Name which usage scenario you checked, what you observed, and where the evidence is. When every required result has support, give the pass verdict for that candidate.
- **The candidate departs from the agreement.** Give Builder one finding they can recheck: state the version, the input, where you observed it, and the agreement the actual result departs from. Leave interchangeable fixes to Builder.
- **The agreements conflict.** List the two agreements that give different expectations for the same input, attach the baseline behavior you found, and ask the Planner to confirm which one governs. If there is also an independent implementation deviation in the same round, list it separately for Builder.
- **Evidence gathering is blocked.** State which required result still awaits judgment, which condition is missing, and who can provide it so work can continue. Give results for the other checkable parts as usual.

Return the report to Builder. In Lead mode, also brief the Lead on the Task, delivery goal, candidate, conclusion, and anything that needs coordination. User review, merge, and release follow the project's own conventions.
