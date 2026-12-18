# Write a task Spec

Use the Spec as the entry point to the agreement the Builder will implement and the Evaluator will check. Gather the decisions, conditions, and corrections from the request, discussion, and existing materials. A simple task can fit in one Spec. Link to supporting material from the section that relies on it.

If a requirement, design choice, or acceptance criterion remains open, record the question in `Open Questions` and identify the behavior or check it affects. For a writing assignment, hand that question back to the decision-maker. When the user also wants help settling it, [clarify the requirement](../references/discovery.md) or [work through the design](../references/design.md) with them.

## Draft the Spec

Read the [Spec template](./spec_template.md) before drafting. For a revision, consult it when editing implementation units, adding sections, or changing the format. Follow its rules for language, section order, fields, and omissions.

For a new Spec use the name the user specifies, then the project's naming convention, otherwise `spec.md`. Fill `Project` with the project name given in the request or task materials. If they omit it, write `Not specified`.

Reuse the existing implementation plan where it still applies. When the Spec needs a new or revised plan, [arrange the units and their dependencies](../plan-task/plan.md) based on the agreed requirements.

Keep the agreed division of work when filling in the template. If the Builder runs a check and hands over its results, put that action in the Builder's unit. In `Verification`, state the inputs and what the results must show. Receiving the evidence does not assign the Evaluator a second run. The Evaluator chooses how to verify the result independently.

## Revise the Spec

Edit the original file in place, preserving its name, case, and unit IDs. Trace each correction or new decision to the sections it affects, including the examples, implementation units, and acceptance criteria. Leave unrelated text intact.

Correcting a misstatement or settling an open question updates the relevant text. A proposal in a draft counts as an agreement only if it was adopted. Append a `Revision History` entry only when a decision replaces a settled agreement. Keep earlier entries in order.

Keep the settled Spec fixed during Execute and Verify. Return to Plan if the agreement itself needs to change.

## Check the handoff

Check the draft against the sources in both directions. Does it include every relevant decision, correction, and condition? Which part of the request or task materials supports each requirement and assignment in the draft?

Cover the links and other sections and read each implementation unit on its own. Can the Builder tell where to start, when each action can proceed, and what to hand over to whom?

Imagine a candidate that breaks a specific promise. Could it pass every acceptance scenario in the draft? Check which input, observation point, or expected result would expose the mistake. For example, hiding an archived note and deleting it look identical in the default view. If the agreement calls for keeping the note, check whether the original opens from the archive.

If a gap remains and the assignment includes planning, [choose a scenario that exposes the mistake](../references/delivery.md#choose-acceptance-observations). If the assignment is only to write up existing decisions, preserve the agreement and point out the gap and its consequences. The Evaluator chooses how to gather evidence.

Save the agreed parts as `Draft` while a decision affecting delivery remains open. Mark the Spec `Ready` when the agreement is clear and the handoff passes these checks. Apply the same standard after a revision.

Give the user the saved path and status. For a `Draft`, point out what still needs a decision. For a `Ready` Spec, identify the unit the Builder can start with. Implementation requires authorization from the request.
