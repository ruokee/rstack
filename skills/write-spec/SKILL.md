---
name: write-spec
description: Use when drafting or revising a task Spec, or when a discussion needs to be written up for someone else to implement and verify.
metadata:
  version: "1.0.7"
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

Record each agreed decision and its conditions in the relevant design section, implementation unit or acceptance check. Write down decisions reached in conversation too. Distinguish adopted decisions from alternatives and state the conditions under which observations hold. A simple task can fit in one Spec. Link to existing designs and plans where they help readers locate source material.

## Draft the Spec

Before drafting, read this package's [Spec template](./spec_template.md). Follow its language instructions, section order, fields and omission rules. For a new Spec use the name the user specifies, then the project's naming convention, otherwise `spec.md`. Revise an existing Spec at its original path, preserving its filename and case.

Give each `Implementation Plan` unit one result that can be handed off. In the unit body, explain in plain language what the Builder starts from, what to do, what behavior to preserve, and what state to hand off and to whom. Use links to locate material. Name an interface, setting, version, or other identifier when it affects what the Builder does.

A simple change can fit in one paragraph. Within the same unit, give each phase, independent action, or branch its own paragraph or list item. Put each prerequisite or gate next to the action it governs. Specify an order only where one action depends on another. Keep existing unit IDs when revising the plan.

## Check the handoff

Compare the draft with the original materials for missing decisions, corrections or conditions. Read each implementation unit with links and the other sections covered. Check that the Builder can find the first action, the conditions on each action and the handoff state in the body. For multi-step work, check that each phase, independent action, or branch has its own paragraph or list item.

Check that the Evaluator can distinguish the intended result from a plausible mistake. For example, hiding archived notes from the default view and deleting them can look identical there. The archive must still open the original note if preservation was agreed.

Check the headings in the completed Spec. The title and body use the requested language. Every level 2 and level 3 heading uses English, including the names you supply after `UJ` and unit IDs such as `U01`.

If a choice that affects delivery remains open, save the agreed parts as `Draft` and identify the decision and the behavior or check it changes. Return that choice to the planner or user. Save `Ready` when the agreement is clear and passes the handoff check. A revision that still meets those conditions stays `Ready`.

Give the user the saved path and status. For a ready handoff, identify the unit the Builder can start with. Implementation requires authorization from the request.

## Revise the agreement

Keep the settled Spec fixed during Execute and Verify. If the implementation differs from it, the Evaluator records the discrepancy and verification result. The Builder repairs the implementation and records progress and fixes in the execution record. Return to Plan when the agreement itself needs to change.

When updating the same Spec, compare each new decision with what was previously agreed on that point. Resolving an open question updates the body and its acceptance criteria only, even when the document becomes `Ready`. A proposal in an earlier draft counts as a previous agreement only if it was adopted.

Only a change to a settled decision warrants a `Revision History` entry. Update the affected sections, record the decision being replaced and its replacement, and keep earlier entries in order. Check the revised handoff against the new terms.
