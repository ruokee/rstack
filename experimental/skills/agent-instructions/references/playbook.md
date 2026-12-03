# Playbook

A **Playbook** guides a repeatable kind of work. It explains how activities fit together, when to take different branches, and how to tell when the work is complete. Start by identifying the situation the reader will be in and the result they need to deliver. Then spell out the decisions that change what they do along the way. The next Agent should be able to use the Playbook for its own task without reconstructing the author's conversation.

## Define the Purpose

First distinguish a request for a result from a request for a reusable way of working. When the user asks you to follow an existing workflow, read it and deliver the result for this task. When the user wants to pass a practice on, decide what belongs in a Playbook. For example, “Follow these PRs until they're ready to merge” calls for the status of those PRs at that point. “Write up how we usually follow PRs for the next person” calls for a workflow.

When documenting an existing practice, work back from the original request and the actual delivery to identify which decisions are worth repeating. One successful run can offer clues. Before turning a choice into a standing requirement, ask what problem it solved and whether the same reasoning holds for another request of that kind. For example, one code simplification task called for a merge request to address the findings. The useful rule might be that one person owns each round and the next round starts once the agreed result arrives. If the next user asks only for review comments, receiving well-supported comments can complete that round.

When designing a new workflow, work back from the outcome to the activities it requires. Ask what the recipient will do with the result, what inputs they need, who provides them, and how they will know they can proceed. Record the assumptions behind arrangements that still need testing. For example, [pstack's `figure-it-out`](https://github.com/cursor/plugins/blob/5bf2b1544db739998121a306340631963c2ff3de/pstack/skills/figure-it-out/SKILL.md) starts with the task's completion criteria, scope, and risks, designs phases for that task, then carries them out. To reuse one of those phases, describe the kinds of future tasks it fits.

## Connect the Activities

When one activity must precede another, explain why the order matters. Try reversing them: would one lack material or approval, or would it change something the other is using? The answer identifies the dependency to record. When both activities have their inputs and neither interferes with the other, leave the order to the person doing the work.

**Distinguish the condition for starting from the source of the input.** The first question is “Can we start now?” The second is “Which material do we use once we start?” Sometimes one deliverable answers both questions. Sometimes the answers are independent. Suppose a client must accept proof A, its change list, and the corresponding line numbers before proof B goes to the next reviewer. Proof B may already be ready to send. If the line numbers for A are missing, wait. Once the client accepts the complete delivery for A, send the existing proof B. Writing “Prepare B from the final version of A” would invent an extra task.

Put a specialist method beside the activity that needs it. Explain when to use it, what problem it solves there, and what result lets the work continue. Point to the relevant Skill for the method itself and to project material for commands, configuration, and project-specific criteria. The method can then change at its source while the Playbook still tells readers what to do next. For example, [rstack's `create-playbook`](https://github.com/ruokee/rstack/blob/main/skills/create-playbook/SKILL.md) points to a specialist Skill when establishing or changing a verification method. Running an existing check follows its own instructions.

Hand work to the person or Agent who can make the next decision. Identify what they need to take over, then choose how much detail to include. Someone verifying a change may need the exact candidate, its version, and the criteria for checking it. Someone deciding whether to start another round may need only the agreed result of the current round. If the recipient must accept the handoff, state what response counts as acceptance.

## Choose a Branch

Write branches around conditions that change the next action. If the request already determines a choice, make it at the entry point. If the evidence emerges during the work, put the decision where the reader will encounter that evidence. Follow each branch through to its own deliverable so the reader knows when to return the result.

The same object can call for different branches depending on the outcome the user wants. [pstack's Babysit](https://github.com/cursor/plugins/blob/5bf2b1544db739998121a306340631963c2ff3de/pstack/skills/poteto-mode/playbooks/babysit.md) distinguishes several similar PR requests. “What's its status?” calls for one check and a report. “Handle the review comments” limits the scope to those comments. “Follow it until it's ready to merge” calls for continued work until the PR reaches that state. A PR link identifies the object. The requested outcome determines how much work to do.

**Finishing one activity satisfies only part of what the next one requires.** Check whether the user asked to continue, whether the next activity has its inputs, and whether the actions are authorized. When Babysit reaches “ready to merge,” the PR has reached a technical state. Merging it belongs to [Shipping](https://github.com/cursor/plugins/blob/5bf2b1544db739998121a306340631963c2ff3de/pstack/skills/poteto-mode/playbooks/shipping.md), which starts with an explicit request to merge. This lets the Agent finish following the PR and leaves the decision to merge with the person authorized to make it.

When something fails or new information arrives, identify which judgment needs revisiting. Trace the new fact to the input, evidence, or decision it affects, then return to that activity. Keep results that still hold. For example, after a rebase in Shipping, an earlier verification result depends on whether the patch it covered has changed. Recheck a changed patch. If the patch is unchanged, keep the earlier code verification result and check CI and merge readiness for the current revision.

## Decide When to Stop

For a loop, distinguish **what each round delivers, when another round can start, and when the whole task ends**. Each condition governs a different decision. Finding a problem may be enough to deliver a review comment. If the round calls for a verified fix, carry it through to that result. Once the person coordinating the work receives the complete result, they can decide whether another round is needed.

Reaching a round limit, exhausting the agreed scope, and hitting a blocker call for different reports. At the limit, say which rounds finished. When the scope is exhausted, show what was covered. When work pauses for lack of evidence or permission, leave the results so far, the gap, and the point to resume from. For example, if the user says “Stop after three rounds,” the work can be handed back after round three. Whether the repository holds a fourth worthwhile issue is a separate question.

Put instructions for resuming in the Playbook and the facts needed for this particular resumption in the task record. The Playbook can say to record the candidate at the pause, which decisions still hold, and what the next step is waiting for. The task record holds the current branch name, progress in this round, and open questions. A new session can then recover the method from the Playbook and the state of the work from the record.

## Choose an Entry Point

Choose an entry point based on how the next reader will encounter the work. For a single relevant workflow, a direct link from instructions the reader already sees is enough. If several workflows are easy to confuse, list their conditions side by side in an index so the Agent can choose before opening one. For example, [pstack's `poteto-mode`](https://github.com/cursor/plugins/blob/5bf2b1544db739998121a306340631963c2ff3de/pstack/skills/poteto-mode/SKILL.md#playbooks) points “follow until ready to merge” to Babysit and “merge it” to Shipping. The index helps the reader choose. Each Playbook explains what to do once chosen.

Choose where the body lives according to who maintains it and how readers can reach it. [rstack's `use-rstack`](https://github.com/ruokee/rstack/blob/main/skills/use-rstack/SKILL.md#use-a-playbook) starts with locations supplied by the user and existing Pointers. It distinguishes personal workflows, workspace workflows, and public workflows distributed with a Skill. Under that convention, a simple workflow can live in `<name>.md`; one with separate branches or supporting material can use `<name>/playbook.md` as its entry. Other environments can use their own discovery conventions. Judge the entry by whether the intended Agent can find and read the right Playbook when it needs it.

## Maintain an Existing Workflow

Start maintenance with a specific decision that went wrong. Check whether the reader found the Playbook and read the relevant passage, then identify the wording they acted on. If a new round started while work on the previous one was still underway, look for the difference between “Continue once you've decided how to handle the finding” and “Continue once you've received the agreed deliverable for this round.” Those instructions allow different start times. Revise the passage that governs that decision.

When the original specifies a command or path, did the user specifically ask for the result it provides, or was it one way to gather the evidence on that occasion?

Apply feedback where the affected instruction belongs. Revise the Playbook for changes to activity order, branches, handoffs, or stopping conditions. Revise the relevant Skill when a specialist method changes. Update project material when a command or configuration changes. Record a one-time change to a deliverable in the current task. When adapting a public Playbook, recording the upstream source and version can help maintainers judge which later changes to adopt.

To check a Playbook, give someone a task through its real entry point and observe the conditions under which they take a branch, wait, continue, or stop. Then change one condition that should change the decision and see whether their actions follow. For example, replace “Follow it until it's ready to merge” with “What's its status?” Both runs may produce an accurate status report. What distinguishes them is whether the reader reports after one check or keeps following the PR. **Whether the reader could find the Playbook, whether they read it, and whether they made the right decision are three separate observations.**
