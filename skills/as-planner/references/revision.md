# Revisit the agreement

Continue from the current Task, a user correction, a valid Spec, or phase materials. Distinguish the recommendation made at the time, the agreements already confirmed, and the work already done. Follow the new fact to the decisions it affects, then trace which units or acceptance conditions depend on them; results that still hold can carry forward.

## Continue from a pause

When resuming work across activities or sessions, recover the decisions, reusable evidence, remaining work, and current authorization from the task record. If a comparison paused, identify the fact or user decision it depended on. If a unit was delivered, locate its frozen candidate and verification or acceptance record.

Check which conditions have changed before repeating work. Keep earlier evidence tied to the version it covers. For example, if a new entry point is now available, check that it points to the agreed component and resume at the switching decision.

## The user corrects or changes the agreement

Compare the correction with the decision in force. If the user always wanted to keep a component's bundled Skill, correct a handoff that says to opt out of all Skill distribution. When the user decides to skip duplicate rows, trace the decision through the preview, the write, and the acceptance criteria.

If work or dependencies change, [revise the affected units](../plan-task/plan.md#revise-a-plan). If the agreement lives in a Spec, [revise it in place](../write-spec/spec.md#revise-the-spec).

## Prerequisite input changes

The plan assumed the old version produced month-nested paths, but the actual output has only leaf directories. First check the fixed version the plan targets and the actual entry point, and find the first action that reads the wrong path. When the cause is unclear, read [diagnose](skill://diagnose). Confirm the path convention from the implementation or existing output and correct the fact directly.

Preserve the agreed deliverables, acceptance criteria, and release conditions. If the original migration goal is still reachable, update the affected scenarios, inputs, and dependencies. If two confirmed requirements conflict under the new baseline, show the decision-maker the trade-off on the same input. Keep independent work moving.

## The candidate misses expectations

Compare the candidate with the original requirement, valid agreement, baseline, and the same input; check the version, operation, and moment of each observation. Take "records remain after cancellation" as an example; one verification round can produce several findings:

- The business side has not decided whether cancellation keeps a draft. Go to [Clarify the planning question](./discovery.md) and show the decision-maker how keeping versus discarding affects restoring an edit.
- The business has decided to keep the draft, but who generates the recoverable version is still unclear. Go to [Refine the design](./design.md) to settle state ownership, the moment it becomes visible, and the reader's entry point.
- The Spec misstates the behavior the user decided to keep. Check the baseline and [correct the affected clauses](../write-spec/spec.md#revise-the-spec).
- The Spec is clear and its inputs are reachable, but the candidate lists canceled content as an official record. The Evaluator states the actual observation and the violated clause; the Builder fixes the implementation. If existing tests passed this candidate, return to [acceptance observations](./delivery.md#choose-acceptance-observations) to check which input or observation point missed the error.
- Verification read a draft from a debug table and concluded from it that the official list was published. Check the real consumer entry point first. If the acceptance condition named the wrong object, the Planner corrects the condition or scenario. If the verification method observed the wrong object, the Evaluator uses [create-verification](skill://create-verification) to choose a method that observes the real entry point. Then evaluate the candidate under the original agreement.

One verification round can uncover both a regression and a mistake in the Spec. Record the evidence and owner of each finding separately. Tell the Builder and Evaluator which agreement still holds, what changed, and which work can resume.
