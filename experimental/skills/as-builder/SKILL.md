---
name: as-builder
description: Use when implementing a settled delivery goal as Builder in the Execute phase, or fixing a candidate for the same goal in response to acceptance findings.
metadata:
  version: "1.0.0"
---

# Deliver the change

In Execute, Builder completes the change under the agreed decisions, self-checks it, and hands a locatable version to independent acceptance. The role depends on the assignment. Editing the same README can be a delivery goal ("migrate the user guide to the Spec") or an ordinary small fix ("replace this stale command"), which you handle directly.

## Take on the delivery goal

Find the delivery goal you own, the user decisions that apply, and the acceptance conditions in the Task and Spec. Follow the Spec's links into the original design, then to the actual repository, worktree, or document entry, and check the starting point: how do users accomplish this today? What should change? Which old behavior do some users still rely on?

Verify discoverable facts where they live. When several implementations can keep the same promise, Builder chooses. If two confirmed requirements would give the same user different results, return the inputs that distinguish them, their respective consequences, and the affected work to the Planner. Continue with the parts whose agreement is clear.

## Implement the current unit

- **Implement the settled behavior.** Walk from a real call entry point to the result, and update affected callers, configuration, and usage instructions with the change. Use [engineering-principles](skill://engineering-principles) to decide which choices stay inside the implementation. For example, if callers rely on a list ordered by time, keep the project practice that guarantees that order.
- **Migrate existing usage.** Find an input that existed before the migration and walk it through the old caller; the new version should read through that same entry too. If manuals from different versions explain the same field differently, use [research](skill://research) to check the version the project pins. If compatibility depends on event order, use the [modeling method](skill://thinking-method/references/modeling.md) in [thinking-method](skill://thinking-method) to separate writing the result, sending the notification, and the client reading it, then change them in the agreed order.
- **Deliver guidance material.** When writing a how-to guide, use [technical-writing](skill://technical-writing) to work from the input the reader has to the result they should see. For example, a rollback guide should let the on-call engineer find the trigger condition and follow the steps back to the agreed version. When fixing an Agent's choice of the wrong method, use [agent-doctor](skill://agent-doctor) to find whether the deviation happened at entry discovery, body reading, or later execution, then use [writing-for-agents](skill://writing-for-agents) to change the corresponding instruction.

## Hand over after self-check

Check the changed behavior and the behavior that must remain from the actual usage entry. For example, when migrating a configuration reader, if the old interface distinguished "field missing" from "explicitly empty", read two old configurations once each and check the results against their respective agreements. If the self-check finds a deviation, fix it first, then check the version you are about to hand over.

Freeze the self-checked candidate and leave information in the task's execution record that the next person can use directly: the Task and delivery goal, the Spec entry, the candidate location and identity, the inputs used for checks and the actual results. Code can be located by worktree and commit; documents can also use a fixed snapshot. If a check is blocked, state the missing condition and the judgment it affects.

In direct mode, hand the candidate and record to an independent Evaluator. In Lead mode, hand them to the Lead to arrange acceptance. Keep that candidate stable during acceptance. Builder's self-check record is available to the Evaluator; the independent verdict comes from the Evaluator.

## Handle acceptance feedback

First match the delivery goal, the candidate version, and the agreement the finding rests on, then decide where to change next:

- **The implementation departs from the agreement.** Start from the original counterexample. If the cause is unclear, use [diagnose](skill://diagnose) to compare the input, state, and observation moment at failure. After the fix, self-check with the original counterexample, then check one legitimate usage affected by the same change. Freeze the new candidate, state what changed from the previous version, and return it to the same Evaluator for a recheck under the original division of work.
- **The acceptance basis conflicts.** For example, one part of the Spec requires keeping the production response, and another requires returning a different body. Use the same request to establish the baseline's actual response, and take the conflict to the Planner. Once the decision is clear, continue under the valid Spec. If another definite implementation defect exists in the same round, you can fix it first.
- **Execution conditions are missing.** If the Evaluator received an old build, supply the location of the correct candidate. If the missing item is permission to run something, tell the owner which authorization is needed. Keep the results that still apply.

After independent acceptance passes, submit for user review according to the project's division of work. After user review passes, complete any authorized merge, cleanup, or closure.
