# Adjust an existing plan

Continue from the current Task, a user correction, a valid Spec, or phase materials. Distinguish the recommendation made at the time, the agreements already confirmed, and the work already done. Follow the new fact to the decisions it affects, then trace which units or acceptance conditions depend on them; results that still hold can carry forward.

## Continue from a pause

If the pause happened during a comparison, find the fact or user choice it was waiting for; if a unit was delivered, find that candidate, its frozen version, and its verification or acceptance record. Across activities or sessions, read [use-rstack](skill://use-rstack) to recover existing decisions, reusable evidence, remaining work, and valid authorization. For example, an old session stopped while waiting for the target entry point to be published, and the address is available today: the check is whether that entry point refers to the agreed component. If it passes, continue from the switch condition. When old evidence belongs to another version, keep the version range of its conclusion; find out the difference before deciding which item to redo.

## The user corrects or changes the agreement

Distinguish three kinds of change first. If the original words already required keeping the component's bundled Skill but the material said "opt out of all Skill distribution," that is a misstatement: return to the original decision and fix the handoff. If an item stayed marked pending during discussion and the user now chooses to skip duplicate rows, add it to the body, the preview, and the write criteria. If the user had agreed to stop the whole batch and now changes to skipping, replace the earlier agreement. Read [write-spec](skill://write-spec) and handle revision history according to whether a settled item was actually replaced. Keep unit IDs, materials, and verification conclusions or acceptance decisions that still hold; when an earlier result depended on the old rule, name the parts that need rechecking.

## Prerequisite input changes

The plan assumed the old version produced month-nested paths, but the actual output has only leaf directories. First check the fixed version the plan targets and the actual entry point, and find the first action that reads the wrong path. When the cause is unclear, read [diagnose](skill://diagnose). Confirm the path convention from the implementation or existing output and correct the fact directly. If the migration result the user originally requested is still reachable, use [plan-task](skill://plan-task) to revise the affected units' inputs, waits, acceptance conditions, and scenarios. Keep the full result originally promised. If two confirmed requirements can no longer both hold under the new baseline, list the specific conflict and ask the decision-maker for the trade-off. Independent units keep their original arrangement.

## The candidate misses expectations

Compare the candidate with the original requirement, valid agreement, baseline, and the same input; check the version, operation, and moment of each observation. Take "records remain after cancellation" as an example; one verification round can produce several findings:

- The business side has not decided whether cancellation keeps a draft. Go to [Clarify the planning question](./discovery.md) and show the decision-maker how keeping versus discarding affects restoring an edit.
- The business has decided to keep the draft, but who generates the recoverable version is still unclear. Go to [Refine the design](./design.md) to settle state ownership, the moment it becomes visible, and the reader's entry point.
- The decision is to keep the old version, but the Spec describes the old behavior incorrectly. The Planner checks the baseline and updates the affected clauses under [write-spec](skill://write-spec). If a new finding forces a trade-off between two confirmed promises, give that choice to the user first.
- The Spec is clear and its inputs are reachable, but the candidate lists canceled content as an official record. The Evaluator states the actual observation and the violated clause; the Builder fixes the implementation. If existing tests passed this candidate, return to [acceptance observations](./delivery.md#choose-acceptance-observations) to check which input or observation point missed the error.
- Verification read a draft from a debug table and concluded from it that the official list was published. Check the real consumer entry point first. If the acceptance condition named the wrong object, the Planner corrects the condition or scenario. If the verification method observed the wrong object, the Evaluator uses [create-verification](skill://create-verification) to choose a method that observes the real entry point. Then evaluate the candidate under the original agreement.

One verification round can uncover both a regression and a mistake in the Spec. Record the evidence and owner of each finding separately. Tell the Builder and Evaluator which agreement still holds, what changed, and which work can resume.
