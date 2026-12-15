# Prompt

A **Prompt** is text sent to an Agent to request or steer work in a particular run. It can be a task written now, a correction, a task for a separate receiver, or a template for repeated work.

The Prompt carries this run's goal, material, authority, and stopping point. Refer to existing [Custom Instructions](./custom-instructions.md) for standing conventions or a [Skill](./skill.md) for a method the receiver can use.

## Write the Task

Start from the result the receiver must produce and who uses it. Say what the receiver will have when it starts and what it returns. A short task may need only a result and one path. State the acceptance conditions and leave the method to a receiver that can judge it. When the task fixes steps, order, or review, write those out.

Give the material at a location the receiver can open: a path from its working directory, a shared path, or pasted content. Add the reason for a constraint that is not obvious. State the deliverable, where it goes, and the evidence that shows it is complete. Name the action that follows a separate decision and where this task stops. For example, "Update the Node versions in `docs/install.md` from `release/versions.json`, keep the other sections, and return the changed lines with the source file. Stop after this edit."

State which actions this task authorizes and who can grant the rest. Tool availability and hard limits come from the Harness. A prompt can direct the use of an available tool. It cannot add one or guarantee an absolute prohibition.

## Correct Work in Progress

A correction changes a decision in a run that already has context. Start from what the receiver has done, which results still hold, and what should change. Keep valid facts, decisions, and authorization. Name the requirement this correction replaces or withdraws. The receiver then follows the new one.

The correction can also add or withdraw authorization for the current work. State the new permission or limit directly. Whether to switch sessions depends on which context helps the next step. Keep the run when its material and progress remain useful. Start a new session when the old context keeps pulling the work toward the wrong reading.

Give the corrected fact or decision while it can still change the work. For example, "Section 3 treats the release date as confirmed. Keep the other two sections, mark the date as pending, and name the confirmation still missing. Stop after this section."

## Hand a Task to Another Agent

Check what the receiving Agent actually inherits. A subagent might receive a copy of the conversation; a fresh session might see only the new message and its own project. Write the missing context into the handoff.

Ask what it needs before the first action: the result and its user, the state of the work, the inputs it can open, the decisions already made, its authority, and how it returns the result. Include the answers that change the next action.

Carry forward the state of the work: what is finished, what remains open, and which decisions are settled. Point to evidence the receiver can open in its own checkout. When it needs to judge independently, give it the candidate and the criteria. Hold back your conclusion.

The channel decides how the result returns. A subagent commonly summarizes into your session. A peer session replies with a message. The next person may need more background. Name the return format or address when the receiver cannot infer it. Check that the receiver has the tools the work needs. For example, "`shared/notes.md` is the record confirmed last round. `shared/draft.md` is the draft to review. Check every item in `shared/checklist.md`, write the findings to `out/review.md`, and return the file path. Whether to revise the draft remains my decision."

## Reuse a Task as a Template

A reusable Prompt keeps the requirements shared by these requests and leaves places for the values that vary. Give each input a name that tells the user what to supply. Keep requirements specific to this template with the template. Refer to a standing convention when it applies independently of the template.

Choose placeholders by comparing real requests. If a different value changes the work itself, describe the decision it changes. For example, a caption editor might receive a different transcript and speaker list each week. The speaker list is authoritative on every run:

```text
In <transcript>, check each speaker label against <speaker list>.
Return the timestamp and proposed correction for each mismatch. Leave the transcript intact.
```

Try the filled-in message with inputs that should lead to different outcomes. One transcript might contain two mismatches; another might have none. Compare the reply and any changed files with the original materials. A useful template handles both cases while keeping the editor's authority the same.
