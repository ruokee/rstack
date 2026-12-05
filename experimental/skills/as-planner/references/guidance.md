# Plan guidance material

A release guide may have two kinds of readers: the on-call colleague needs to know when the switch can happen, and the maintainer needs to know what material the next release requires. Discussing this guide can mean refining its structure, or checking whether the process itself is missing a handoff.

Start from the reader's next action: when they open the material, what do they have, what must they do after reading, and how do they know they did it right? Existing documentation, implementation, and session records can fill in facts. Where preference is involved, use [discuss](skill://thinking-method/references/discuss.md) to compare the consequences of different choices. To connect several activities, use [use-rstack](skill://use-rstack) to find an existing workflow; organize the words for the reader with [wellsaid](skill://wellsaid).

## Start from usage

Choose by the result the user wants. For human readers, see [technical documentation](#write-technical-documentation) or [teaching](#plan-teaching). For Agent readers, see [draft guidance](#write-agent-guidance), [capture a reusable process](#write-a-reusable-playbook), or [investigate existing guidance](#diagnose-guidance-problems). For lessons from sessions or a comparison of versions, see [the improvement loop](#improvement-loop).

## Write technical documentation

Use [technical-writing](skill://technical-writing) to decide the form from the reader's use. A tutorial takes someone through practice, a how-to guide helps someone finish a task, reference lets someone look up a default or an error meaning, and explanation describes a mechanism. A proposal's readers need to compare constraints, options, and recommendations. A README or design document can serve several uses at once. When decisions in it go to an implementer, use [write-spec](skill://write-spec) to state behavior and acceptance, then link back from the Spec to the full design rationale.

Walk the path a reader will take through the existing documentation. For example, the person approving a migration opens the exit plan and first needs to see which readers the switch affects and which old entry points stay. The maintainer who later performs the same migration is the one who needs the concrete steps. Choose the material to work on from this request: writing, local editing, translation, or review.

Every fact that shapes a reader's action or judgment needs a source: preconditions, names, parameters, types, defaults, units, inputs and outputs, limits, errors, and side effects. Distinguish implementation behavior, proposal, explanation, and recommendation, and keep the object, version, state, and conditions. When sources conflict or depend on an external version, use [research](skill://research) to check primary material. Put facts not yet settled beside the content they affect, with the actual impact and the source needed, rather than replacing them with vague wording.

A review can deliver specific questions, affected readers, and suggested edits; a local edit can fix that reading path directly. Use [wellsaid](skill://wellsaid) to put facts where they help. "In version 2.1, the last seven days are kept by default" helps a reader decide better than "note that versions differ".

Hand the writer the task readers must finish, the document form to use, the sources to verify, and the observable result. If the document describes a real deployment, check command accuracy against versions and interfaces first, and perform the actual deployment under the authorization at hand.

## Plan teaching

Start from the learner's question with [teach](skill://teach). To explain a mechanism, use [how](skill://thinking-method/references/how.md) from [thinking-method](skill://thinking-method) to follow the actual operation. To explain why a design was chosen at the time, use [why](skill://thinking-method/references/why.md) to reconstruct the constraints and tradeoffs of that time. Read [research](skill://research) when sources need checking. Organize the explanation with [wellsaid](skill://wellsaid), and keep an example next to the conditions where it applies.

Use the learner's current question to set the depth. If they read "can preview" as "already written", walk one record through preview and after confirmation. They can explain the difference in their own words, or perform the operation themselves. Let their feedback decide whether to change the example, add background, or set an exercise.

A single answer can stay in the session. If the material is meant for later readers, turn the example into a handout or tutorial within the authorization already given, and note the reader's starting point and the operation they must be able to complete afterwards. To continue teaching across sessions, leave the points already understood and the questions still open.

## Write agent guidance

Before choosing a format, state what the Agent should do differently and when. Confirm whether the user wants a recommendation, a usable draft, or a handoff, and who takes over next.

- For a discussion, give a recommendation, the conditions under which it holds, and the decisions still open. Stop at discussion.
- When asked for a draft or revision, read [agent-instructions](skill://agent-instructions) and choose the branch for the format. To create or revise a Skill, use its [Skill branch](skill://agent-instructions/references/skill.md). Deliver a draft the next reader can walk through. For a revision, preserve the existing conditions that still apply.
- For an agreed specification someone else will implement, hand over the intended behavior, when it applies, and acceptance examples that distinguish it from a plausible mistake. Name the next owner.

## Write a reusable playbook

To arrange this release, use [plan-task](skill://plan-task) and hand over the plan for this release. To turn a practice into a process for future releases, read [agent-instructions](skill://agent-instructions) and its [Playbook branch](skill://agent-instructions/references/playbook.md). Hand over the reusable rules or the agreed design, including the owner and any human approvals and stop conditions that must stay in force. Keep this release's values in its own plan.

## Diagnose guidance problems

Choose by what the user wants to receive:

- To explain why an Agent missed a step or deviated on one task, read [agent-instructions](skill://agent-instructions) and its [Doctor branch](skill://agent-instructions/references/doctor.md). Deliver an explanation grounded in what happened.
- To decide what to keep, merge, or remove in existing guidance, read [agent-instructions](skill://agent-instructions) and its [Audit branch](skill://agent-instructions/references/audit.md). Deliver a maintenance recommendation with its evidence.
- To deliver revised guidance, follow [Write agent guidance](#write-agent-guidance) and select the branch for the format. Deliver the revised text with the conditions that still apply.

When the issue is with tool or environment behavior, use [diagnose](skill://diagnose) to trace that operation.

## Improvement loop

- To extract reusable lessons from work sessions, use [reflect](skill://reflect). Hand over the evidence-backed suggestions, where each applies, and where it belongs. If the request ends at review, wait for the user to choose before applying a suggestion.
- To judge a selected change against an existing version, use [improve](skill://improve). Hand over the baseline, the comparison evidence, and the decision to keep, withdraw, or defer the change. Keep decisions outside the current authorization with the user.

When review leads to an authorized change, carry the evidence, applicable conditions, and behavior to preserve into the relevant method. Return to discussion if the goal or the choice of change is still open.

## Attribute the problem first

For an exception, regression, unexpected result, or conflicting observation, attribute first, then decide what to change. [diagnose](skill://diagnose) handles a specific problem: gather evidence, compare explanations, and run discriminating checks. [improve](skill://improve) handles an object with a clear goal, comparing before and after to judge whether a candidate is better. Both may start with "this is wrong": attribution answers why this result appeared, improvement answers whether the new version is better.

First tie the observation to a promise. Take the same history record with an explicit `null` and compare baseline and candidate: the original agreement required keeping old results, but the baseline skipped it and the candidate returns it to the querying caller, which is an implementation deviation. When the cause is still unclear, use diagnose to pick evidence that separates causes; for an intermittent case, start from records left at the time.

Then check whether the agreement itself conflicts. In one acceptance round, both baseline and candidate return 200 and JSON `null` on disconnect, while the Spec requires both preserving the protocol and returning an empty body. That needs the agreement changed; sending it back to the implementer will not solve it. Diagnose's evidence helps assign ownership, but changing the agreement still belongs to planning or a product decision.

One acceptance may need an implementation fix, an agreement change, and an added observation at the same time. A failure the user reports is the starting point. When tests are all green but the actual result departs from the agreement, compare the case's input and the observation moment; if the test missed the difference, read [choose acceptance observations](./delivery.md#choose-acceptance-observations) and add the criterion. What the next owner receives is the specific finding, the record that supports it, and the work that can continue.

## Permission to act

Reading a method does not authorize the next action. Draft when the user asks for a draft. Deliver the requested text at that point. Editing a live instruction, running the workflow, or installing or enabling a Skill follows the project rules and the authorization for this task. Work already delegated continues under that authorization.

When planning training or a guide, [discussion tradeoffs](./discovery.md#ask-the-user-to-choose) helps clarify complex needs, and [state semantics](./design.md#state-semantics) helps explain the order of operations. Both sections describe the case where an experimental package is installed. Ordinary discussion and a transition table can also serve directly as teaching material.
