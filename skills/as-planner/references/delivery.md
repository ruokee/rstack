# Arrange implementation

From the current state to the goal, you can reason along one public operation: when will the user see the change, and what input does the next person need? The question is also useful in design discussion. If two ways of implementing would give users different results, take the difference back to [Refine the design](./design.md). When both paths keep the promise, write down the acceptance conditions and the scenarios that distinguish a correct result from a plausible wrong one; leave the implementation choice to the Builder and the verification method to the Evaluator.

## Choose the first step

Start with the affected public operation, its entry point, the version in use, and the decisions already made. If an existing setting delivers the requested behavior, explain how to use it. When the work needs a plan, use [plan-task](skill://plan-task) to arrange the steps and their prerequisites.

When a migration has consumers in flight, settle the promise during the switch first. For example, only after the component is copied can the old entry point refer to the new location; opening the new home page must also lead along its relative references to the files the component uses. Read [blast-radius](skill://blast-radius) to find the callers that still enter through the old location during the switch, and give the Builder the results those callers must keep getting. State when work can stop in an intermediate state and which actions must wait for actual consumers to switch. Let the Builder choose the copying tool.

## Define work units

Start with the whole task as one unit. Read [the breakdown method](skill://plan-task/references/breakdown.md) when different recipients, independently acceptable deliverables, or switch points that need risk isolation appear. State what is being handed over, who uses it, how to recognize that it works, and which wrong result the acceptance scenario must rule out. If the project limits each work unit to at most one delivery goal, several units can still contribute to the same goal. Design, implementation plan, and work arrangement are separate decisions and can stay in one file.

To judge whether two units can run in parallel, read [the parallel method](skill://plan-task/references/fan-out.md). Put each wait at the first action that actually consumes the prerequisite result. For example, while the target repository accepts the component, another person can prepare replacement copy for the old page under the existing convention; publishing the new link must wait until the target entry point is reachable. If the two people would each decide the final entry name, agree on the name first, or give all actions involving the name to one person. If the project requires stacked merge requests for dependent changes, follow the project convention for the integration branch and the base of later units. Building the branch, independently verifying the candidate, acceptance, and the final merge each have their own prerequisites.

## Choose acceptance observations

Find the wrong result that could pass as success before deciding what to observe. For example, a test that looks only at the default list passes for both "hide archived items" and "delete the record." Opening the original archived record distinguishes them. If the requirement is to write the final state first and then release the slot, the observation belongs at the moment the slot is returned; a screenshot after the task ends cannot tell the order. For each check, state the initial condition, the operation, the observation point, and the expectation, and name the requirement, confirmed baseline, or public agreement the expectation comes from.

For an engineering change, follow each affected operation from a working example. Identify the version and make each input available before the step that needs it. Choose cases by the promise at risk:

- **State changes.** For each entry point, describe the initial state after setup, the preview if offered, the actual change, and what must stay fixed. If some items are protected, pair one with a comparable item the operation should change. Both should match before protection applies. Derive each expected result from that operation's contract, even when several operations share an implementation.
- **Settings.** In each affected mode, distinguish the default from an explicit override. Hold the other settings fixed. If two limits interact, let each bind first in a separate case. Use the agreed units and identify which items are kept or omitted. For each hard limit, include an input just beyond it with the other arguments valid and state the required response.

For example, a queue's default batch grows to six while bulk mode still takes twenty. Start each case with the same twenty-one numbered jobs. The default returns jobs 1–6, an explicit batch of two returns 1–2, and bulk returns 1–20. Six jobs would hide a regression that applied the new default to both modes.

Identify gaps in the available evidence. A migration might need an independent list of the old records. A timing requirement might need the state at the instant of handoff. Give the Evaluator the criteria, distinguishing scenarios, and any known gaps. The Evaluator chooses the [verification method](skill://create-verification/references/method-selection.md).

## Deliver to the agreed endpoint

When comparing directions, hand over the recommendation, its reasons, and the conditions under which it holds. When arranging implementation, walk from the original input: can the identifier obtained in the first unit be used in the next action? Is the final list used for the check independent of the candidate? These findings can go into a `Draft` with [write-spec](skill://write-spec) at any point. Next to each open question, state who decides and which operations it affects. Next to each independent unit, mark the starting conditions it already has.

A formal handoff starts at the Spec. Use [write-spec](skill://write-spec) to compare it with the original materials and corrections and decide whether it is `Ready`. Link existing designs from the units or acceptance criteria that depend on them. Give the user the location, status, and work that can start.

Hand the Builder the goal, agreed decisions, starting inputs, and acceptance criteria. For each unit, identify who will receive the result.
