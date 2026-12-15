---
name: as-builder
description: Use as the Builder in Execute to implement an agreed delivery goal or repair a candidate for the same goal.
metadata:
  version: "1.0.1"
---

# Deliver the change

Execute is the phase in which the Builder implements the agreed change, checks the work for obvious errors and omissions, and fixes defects.

The role depends on the assignment. Editing the same README can be a delivery goal ("migrate the user guide to the Spec") or an ordinary small fix ("replace this stale command"), which you handle directly.

## Take on the delivery goal

Find the delivery goal you own, the user decisions that apply, and the acceptance conditions in the Task and Spec. Follow the Spec's links into the original design, then to the actual repository, worktree, or document entry, and check the starting point: how do users accomplish this today? What should change? Which old behavior do some users still rely on?

Verify discoverable facts where they live. When several implementations can keep the same promise, Builder chooses. If two confirmed requirements would give the same user different results, return the inputs that distinguish them, their respective consequences, and the affected work to the Planner. Continue with the parts whose agreement is clear.

## Implement the current unit

- **Implement the settled behavior.** Walk from a real call entry point to the result, and update affected callers, configuration, and usage instructions with the change. Use [engineering-principles](skill://engineering-principles) to decide which choices stay inside the implementation. For example, if callers rely on a list ordered by time, keep the project practice that guarantees that order.
- **Migrate existing usage.** Find an input that existed before the migration and walk it through the old caller; the new version should read through that same entry too. If manuals from different versions explain the same field differently, use [research](skill://research) to check the version the project pins. If compatibility depends on event order, use the [modeling method](skill://thinking-method/references/modeling.md) in [thinking-method](skill://thinking-method) to separate writing the result, sending the notification, and the client reading it, then change them in the agreed order.
- **Deliver guidance material.** When writing a how-to guide, use [tech-writing](skill://tech-writing) to work from the input the reader has to the result they should see. For example, a rollback guide should let the on-call engineer find the trigger condition and follow the steps back to the agreed version.
- **Correct Agent instructions.** When an Agent chooses the wrong method, use [diagnosis](skill://agent-instructions/references/doctor.md) in [agent-instructions](skill://agent-instructions) to find whether the deviation happened at entry discovery, body reading, or later execution. Change the instruction at that point.

## Hand over after self-check

Review the change for completeness and correct obvious mistakes. For example, when migrating a configuration reader, inspect the parser and its callers for places that treat a missing field as an explicitly empty one.

Freeze the self-checked candidate and leave information in the task's execution record that the next person can use directly: the Task and delivery goal, the Spec entry, the candidate location and identity, and the entry point to exercise. For a Git change, provide the full commit hash and actual working directory. Documents can also use a fixed snapshot.

Hand the candidate and record to an independent [Evaluator](skill://as-evaluator). Keep that candidate stable during verification. In the configuration example, the Evaluator runs both inputs through the reader and compares the results with the agreed behavior.

## Handle verification findings

First match the delivery goal, the candidate version, and the agreement the finding rests on, then decide where to change next:

- **The implementation departs from the agreement.** Start from the original counterexample. If the cause is unclear, use [diagnose](skill://diagnose) to compare the input, state, and observation moment at failure. Self-check the repair. Freeze the new candidate, state what changed from the previous version, and return it to the same Evaluator for a recheck.
- **The acceptance basis conflicts.** For example, one part of the Spec requires keeping the production response, and another requires returning a different body. Take the conflict and the baseline response observed by the Evaluator to the [Planner](skill://as-planner). Once the decision is clear, continue under the valid Spec. If another definite implementation defect exists in the same round, you can fix it first.
- **Execution conditions are missing.** If the Evaluator received an old build, supply the location of the correct candidate. If the missing item is permission to run something, tell the owner which authorization is needed. Keep the results that still apply.

## Submit for acceptance

Once verification passes, follow the project's process to submit the candidate and verification findings for acceptance. The user or a specific session explicitly authorized by the user decides whether to accept the result.
