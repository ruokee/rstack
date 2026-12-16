# Plan the work

Turn the agreed outcome into work someone can start and finish. A plan can stand alone or supply the implementation units in a Spec. Use the project's plan format and location. For a small change, one paragraph can be enough.

## Find what can start

Start with the available inputs and decisions. For a change to an existing system, trace the affected operation through the entry point and version people use. If two approaches would give users different outcomes, take the difference back to [the design](../references/design.md). For a feasibility investigation, plan up to the observation that lets the recipient choose a route.

For each missing input, find the first action that would give a wrong result without it. Put the wait there. Starting a change, checking it, and releasing it may require different things. For example, while a component moves, a writer can prepare the old page's replacement text. Publishing the link waits until the new entry point and its relative links work.

For a migration, identify the consumers that still use the old path. Use [blast-radius](skill://blast-radius) when their reach is uncertain. Specify which behavior they need during the transition, where it is safe to pause, and which actions require evidence that those consumers have switched.

## Define work units

Try one unit first. Give each unit one result the next person can use. Several units may contribute to one delivery goal.

- Read [Break down the work](./breakdown.md) to judge a boundary, for example when a different recipient can use an intermediate result or the work needs a safe stopping point.
- Read [Check independence](./fan-out.md) to decide which units can proceed independently or mark them in the plan.

Write down the inputs, actions, result, and recipient of each unit. Put each agreed completion condition next to the action it governs. Include integration, cutover, and cleanup where the outcome requires them. For stacked merge requests, follow the project's branch and base conventions. Building, independent verification, acceptance, and merging each have their own prerequisites.

Walk the plan from the first input to the final use. For example, registration returns a device ID that the next unit needs to suspend the device. Does registration hand over that ID or just a display name? Can the recipient tell what to do next and when the whole task is complete?

## Revise a plan

Keep the original unit names and IDs. Update the overview and the affected units to reflect the same current state. Distinguish the original starting point from work still to do. Keep accepted results with their evidence. Recheck results that depended on the old conditions.

For each affected unit, state the revised action, what can proceed now, and which fact releases each wait.

When a boundary changes, [check the new handoff](./breakdown.md). If a shared input changes, reassess [which units can proceed independently](./fan-out.md) and narrow or withdraw obsolete parallel annotations. If the promised outcome is at risk, [revisit the agreement](../references/revision.md).

## Hand over the plan

Check the plan against the original request and the agreed changes. Give the Builder the goal, decisions, starting inputs, and acceptance criteria. If the user needs a [Spec](../write-spec/spec.md), carry the plan into it with the same dependencies and handoffs. Follow the user's separate instructions for tickets, assignments, and releases.
