---
name: write-spec
description: Use when drafting or revising a task Spec, or when a discussion needs to be written up for someone else to implement and verify.
metadata:
  version: "1.0.5"
---

# Write a task Spec

Write the task agreement the Builder will implement and the Evaluator will check. Use the Spec as their entry point to all the task's Plan materials. A request just to compare approaches stays in discussion. A request to implement a settled Spec goes straight to Execute.

## Reach agreement

Start with the user's request. Establish what should change, what should stay the same, and how to judge the result. If a Spec, discussion notes or other planning materials already exist, use their confirmed decisions and corrections. Choose a method for the question at hand:

- If the user needs to understand a concept first, use [teach](../teach/SKILL.md). If the options would produce different outcomes, use the [discuss branch](../thinking-method/references/discuss.md) of [thinking-method](../thinking-method/SKILL.md) to work through those differences with the user.
- If a decision depends on external facts, use [research](../research/SKILL.md) to check the evidence. If the cause of a fault affects the choice of fix, use [diagnose](../diagnose/SKILL.md) to investigate it.
- Use [domain-driven-design](../domain-driven-design/SKILL.md) to clarify domain terms and business rules, and [system-architecture](../system-architecture/SKILL.md) to settle system boundaries and responsibilities.
- Use [code-design](../code-design/SKILL.md) to work out interfaces and code structure, and [type-driven-design](../type-driven-design/SKILL.md) to distinguish the states and constraints a type represents.
- When a choice depends on observing the alternatives in use, compare them with [prototype](../prototype/SKILL.md). To organize implementation units and their dependencies, read [plan-task](../plan-task/SKILL.md).

Record each agreed decision and its conditions in the relevant design section, implementation unit or acceptance check. Write down decisions reached in conversation too. Distinguish adopted decisions from alternatives and state the conditions under which observations hold. A simple task can fit in one Spec. If a design or implementation plan already covers a decision in full, link to it from the relevant section.

## Draft the Spec

Before drafting, read this package's [Spec template](./spec_template.md). Follow its language instructions, section order, fields and omission rules. For a new Spec use the name the user specifies, then the project's naming convention, otherwise `spec.md`. Revise an existing Spec at its original path, preserving its filename and case.

In the `Implementation Plan`, one named unit is enough for a single change. Give the Builder a starting point, name the result and its recipient, and cite the corresponding named user journey in `User Journeys` or a specific check in `Verification`. Keep unit IDs when revising the plan.

## Check the handoff

Compare the draft with the original materials for missing decisions, corrections or conditions. Then start from the Spec as a new reader: can the Builder find the agreed constraints for each unit, and can the Evaluator distinguish the intended result from a plausible mistake? For example, hiding archived notes from the default view and deleting them can look identical there. The archive must still open the original note if preservation was agreed.

Check the headings in the completed Spec. The title and body use the requested language. Every level 2 and level 3 heading uses English, including the names you supply after `UJ` and unit IDs such as `U01`.

If a choice that affects delivery remains open, save the agreed parts as `Draft` and identify the decision and the behavior or check it changes. Return that choice to the planner or user. Save `Ready` when the agreement is clear and passes the handoff check. A revision that still meets those conditions stays `Ready`.

Give the user the saved path and status. For a ready handoff, identify the unit the Builder can start with. Implementation requires authorization from the request.

## Revise the agreement

Keep the settled Spec fixed during Execute and Verify. If an implementation differs from it, the Evaluator records the discrepancy and verdict in the verification record; the Builder repairs the implementation and records progress and fixes in the execution record.

When updating the same Spec, compare each new decision with what was previously agreed on that point. Resolving an open question updates the body and its acceptance criteria only, even when the document becomes `Ready`. A proposal in an earlier draft counts as a previous agreement only if it was adopted.

Only a change to a settled decision warrants a `Revision History` entry. Update the affected sections, record the decision being replaced and its replacement, and keep earlier entries in order. Check the revised handoff against the new terms.
