---
name: write-spec
description: Use when drafting or revising a task Spec, or when a discussion needs to be written up for someone else to implement and verify.
metadata:
  version: "1.0.8"
---

# Write a task Spec

Write the task agreement the Builder will implement and the Evaluator will check. Use the Spec as their entry point to all the task's Plan materials. A request just to compare approaches stays in discussion. A request to implement a settled Spec goes straight to Execute.

## Reach agreement

Start with the user's request. Establish what should change, what should stay the same, and how to judge the result. Carry forward confirmed decisions and corrections from the existing Spec, discussion, and planning materials. Choose a method for gaps that affect delivery:

- If the options would produce different outcomes, use the [discussion method in thinking-method](skill://thinking-method/references/discuss.md) to compare them with the user on the same input.
- If a decision depends on external facts, use [research](skill://research) to check the evidence.
- If the cause of a fault affects the choice of fix, use [diagnose](skill://diagnose) to investigate it.
- To clarify domain terms or business rules, use [domain-driven-design](skill://domain-driven-design).
- To settle system boundaries and responsibilities, use [system-architecture](skill://system-architecture).
- To work out interfaces and code structure, use [code-design](skill://code-design).
- To distinguish the states and constraints a type must express, use [type-driven-design](skill://type-driven-design).
- When a choice depends on observing the alternatives in use, compare them with [prototype](skill://prototype).
- To split work into units, check dependencies, or find an acceptance case that distinguishes the intended behavior from a plausible mistake, use [plan-task](skill://plan-task).

Record each agreed decision and its conditions in the relevant design section, implementation unit or acceptance check. Write down decisions reached in conversation too. Distinguish adopted decisions from alternatives and state the conditions under which observations hold. A simple task can fit in one Spec. Link to existing designs and plans where they help readers locate source material.

## Draft the Spec

Read this package's [Spec template](./spec_template.md) before drafting. For a revision, consult it when editing implementation units, adding sections, or changing the format. Follow its rules for language, section order, fields, and omissions.

For a new Spec use the name the user specifies, then the project's naming convention, otherwise `spec.md`. Revise an existing Spec at its original path, preserving its filename and case.

## Check the handoff

Compare the draft with the original materials for missing decisions, corrections or conditions. Cover the links and other sections and read each implementation unit on its own. Can the Builder tell where to start, when each action can proceed, and what to hand over to whom?

Check that the Evaluator can distinguish the intended result from a plausible mistake. For example, hiding archived notes from the default view and deleting them can look identical there. The archive must still open the original note if preservation was agreed.

If a choice that affects delivery remains open, save the agreed parts as `Draft` and identify the decision and the behavior or check it changes. Return that choice to the planner or user. Save `Ready` when the agreement is clear and passes the handoff check. A revision that still meets those conditions stays `Ready`.

Give the user the saved path and status. For a ready handoff, identify the unit the Builder can start with. Implementation requires authorization from the request.

## Revise the agreement

Keep the settled Spec fixed during Execute and Verify. If the implementation differs from it, the Evaluator records the discrepancy and verification result. The Builder repairs the implementation and records progress and fixes in the execution record. Return to Plan when the agreement itself needs to change.

When updating the same Spec, compare each new decision with what was previously agreed on that point. Resolving an open question updates the body and its acceptance criteria only, even when the document becomes `Ready`. A proposal in an earlier draft counts as a previous agreement only if it was adopted.

Only a change to a settled decision warrants a `Revision History` entry. Update the affected sections, record the decision being replaced and its replacement, and keep earlier entries in order. Check the revised handoff against the new terms.
