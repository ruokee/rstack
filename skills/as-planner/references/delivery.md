# Define the delivery goal

Describe the result a recipient can use, what must keep working, and where the assignment ends. For a migration, the goal might be making a new route available, switching a caller, or retiring the old route. Each needs different evidence.

If two ways of implementing the change give users different results, [settle the design](./design.md) first. When several implementations keep the same promise, state the observable result and leave the choice to the Builder.

## Choose acceptance observations

When the handoff needs acceptance criteria, find the wrong result that could pass as success. If the requirement is to write the final state before releasing a slot, observe the state when the slot is returned. A screenshot after the task ends cannot tell the order. For each case, state the initial condition, operation, observation point, and expectation. Derive the expectation from the requirement, confirmed baseline, or public contract.

If two implementations would pass the same example yet give users different results, use [scenario design](skill://verification-engineering/references/scenarios.md) in `verification-engineering` to find the input or observation time that separates them. Put that distinction in the acceptance condition. Leave the choice of tools to the Evaluator.

For an engineering change, follow each affected operation from a working example. Identify the version and make each input available before the step that needs it. Choose cases by the promise at risk:

- **State changes.** For each entry point, describe the initial state after setup, the preview if offered, the actual change, and what must stay fixed. If some items are protected, pair one with a comparable item the operation should change. Both should match before protection applies. Derive each expected result from that operation's contract, even when several operations share an implementation.
- **Settings.** In each affected mode, distinguish the default from an explicit override. Hold the other settings fixed. If two limits interact, let each bind first in a separate case. Use the agreed units and identify which items are kept or omitted. For each hard limit, include an input just beyond it with the other arguments valid and state the required response.

For example, a queue's default batch grows to six while bulk mode still takes twenty. Start each case with the same twenty-one numbered jobs. The default returns jobs 1–6, an explicit batch of two returns 1–2, and bulk returns 1–20. Six jobs would hide a regression that applied the new default to both modes.

Identify gaps in the available evidence. A migration might need an independent list of the old records. A timing requirement might need the state at the instant of handoff. Give the Evaluator the criteria, distinguishing scenarios, and any known gaps. The Evaluator chooses the verification method.

When the work needs a [task plan](../plan-task/plan.md), put each agreed condition beside the action it governs. For a formal handoff, [write the Spec](../write-spec/spec.md) from those decisions.
