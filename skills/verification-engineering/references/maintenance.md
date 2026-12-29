# Maintain the checks

Start with the decision the collection is supposed to support today. Recover its obligations, the checks people actually use, their last trustworthy results, and the cost people incur to run or change them. The useful unit is a distinction a reader needs to make. Several scripts can make the same distinction. One script can protect several independent behaviors.

## Choose the scope

**A change or a reported problem.** Trace the affected requirement through inputs, operations, observations, rules, and callers. Look for other entries that use the same assumption. A moved command may need only a corrected instruction. A changed time zone can affect data preparation, comparisons, and saved examples. Keep results whose conditions still apply, with their original scope and source.

If the affected consumers, stored data, or deployment combinations are unclear, use [blast-radius](skill://blast-radius) to trace them. Use the paths and reasons for excluding others to decide which results need fresh observations.

**An audit without a known fault.** Establish the area being claimed. Inventory its public actions from the object and its documentation independently of the checks. Compare them with the [verification map](./verification-map.md) or existing instructions in both directions. Check missing actions, duplicate recipes, dead entries, and changes since the last review. Locate the actual entrance before calling something missing.

For a full application map audit, inspect each feature against current sources and exercise each live. Independent readers can trace features in parallel. Give a shared instance one operator who plans the order, restores state between interfering operations, and keeps evidence for each feature. Use separate sessions where the [launch model](./live-operation.md) requires them. Track the routes actually used. One exercise per feature and full entrance coverage are different commitments. Report unreachable routes with the attempted action and missing condition. For a sampled review, state the selection and its limits.

## Decide whether to add anything

Ask what the current checks would accept that should change the decision. Read the actual assertion, selected inputs, and observation time. A test name or a green job can hide a gap in any of them.

1. **Reuse** a check that already distinguishes the outcomes. Change inputs or invocation when the criterion still applies.
2. **Supply a missing condition or observation** for a one-time question. Keep the established execution and reporting path. A disposable probe that starts deciding success needs [calibration](./method-validation.md) too.
3. **Extend** the narrowest existing check when an important difference survives. For example, compare the stored recipient as well as the delivery count. Reuse the setup that already sends the message.
4. **Keep a new capability** when the error deserves ongoing protection or repeated setup, coordination, or diagnosis costs justify it. Identify the owner, supported conditions, and likely reason it will change. Remove run-specific paths and identities from reusable operations. Keep them in the evidence for the run.

A new release supplies another object to check. Give the method a new revision when the method changes. A frequently repeated probe is a reason to investigate why the existing entry is hard to reuse. Fixing discovery may save more work than adding another runner.

## Prune by what would be lost

For each candidate, mentally remove it. Which remaining check would catch the same mistake, with what inputs, under which conditions, and how soon? Compare diagnostic value and recurring cost. Where the answer matters, put the same counterexample through the retained path. Preserve required checks until the authority changes the requirement.

- **Implementation mirrors.** Look for private members, copied algorithms, mocks that echo the setup, and assertions about incidental call order. Replace unique protection with a check at the public boundary. If the contract is the interaction itself, observe it there. An internal loop count and the number of actual charges protect different things.
- **Churn.** Look for repeated repairs while the promised behavior stayed fixed. Three such edits can prompt a history review. Inspect what each edit followed. A changed requirement, a renamed private helper, and an unreliable clock call for different decisions.
- **Static guarantees.** Prefer an effective type or lint rule, including a custom rule, to a parallel test of the same restriction. If coverage is unclear, use the [lint](skill://code-quality/tooling/lint.md) or [type checking](skill://code-quality/tooling/type-checking.md) guidance in `code-quality` to establish which files and boundaries the actual invocation covers. A type restriction on compiled callers may leave values read from a file unchecked. Keep the distinct runtime check where needed.
- **Configuration and defaults.** Drop assertions that copy a setting from its declaration. If users rely on an outcome when a setting is omitted, exercise the omission through the supported interface. Try an explicit override when ignoring it would give the same default result.
- **Historical regressions.** Recover the behavior behind the old bug. Merge a useful counterexample into the current scenario for that behavior. Retire cases tied to obsolete requirements or equivalent to a retained case. A past incident alone is a poor reason to preserve a separate test forever.
- **Duplicates and ineffective checks.** Compare the errors exposed, even across layers. Remove empty assertions and cases that succeed even when the promised effect is absent. If one is the only check for an important claim, repair its observation first. A cheap focused check may locate a failure much earlier than a full journey.

## Close the maintenance decision

Separate obsolete instructions, a capability missing in the driver, a faulty criterion, a genuine violation, and a missing prerequisite. For each finding, say what evidence changed the judgment. Repair the method within scope. Preserve product failures for the product owner. Avoid updating a reference merely to match an unexplained output.

Run the changed path again, including the counterexample that motivated it. Check that retained paths still distinguish the promised outcomes. Update the current entry and remove superseded routes. Preserve earlier evidence with the method and conditions that produced it. Report actual coverage, corrections, and remaining obstacles. A review that finds the existing method sufficient can finish with that judgment and its basis.
