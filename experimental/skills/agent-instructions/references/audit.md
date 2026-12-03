# Audit

An **Audit** helps a maintainer decide whether to keep instructions as written, merge them, revise them, or remove them. Start with the decision, then choose evidence that can answer it. To decide whether two rules can be merged, start with the files. To decide what would happen with one fewer reminder, look at what Agents do on tasks where the rule applies.

## Follow the Reader's Path

Take a request the instructions claim to support and follow it from the entry the reader sees through to the requested deliverable. At each decision, ask: How would the reader know what to read? Can they open it from the distributed package? Would following it produce what the user asked for? For a stale command, broken reference, or conflicting requirement, identify the passage, the source of truth, and a task it affects. When a sentence admits two readings, give a situation where the choice changes what the reader does.

Before merging similar rules, identify any requirement unique to each one. Compare the original passages: who must act, when the rule applies, what to do, and what to check before delivery. Choose one place to maintain the shared requirement, preserve each exception, and walk both original reading paths again. For example, a handbook may require editors to verify citations, while its proofreading guide also requires original page numbers for direct quotations. The guide can link to the general rule. Keep the page-number requirement where proofreaders decide how to cite a quotation.

**Merging two reminders into one and removing the last reminder are separate decisions.** For a merge, check that readers on either path can still reach the full requirement in time. For removal, check what the model does without the reminder. The underlying requirement stays in force in both cases. Its owner decides whether to retire the requirement itself.

## Interpret Usage Records

Measure coverage against the tasks where the instructions apply. Identify the material, the observation period, the eligible tasks, and the events the Harness records. A Skill description appearing in the catalog, an Agent selecting the Skill, and a reference page actually being read are distinct events. Count explicit invocation separately from unprompted selection. For instructions loaded by scope, check what was injected in that run. For a Hook, distinguish a matching event, execution, and the content returned to the Agent.

An event count tells you how often something happened. Coverage tells you how many eligible tasks used the material. Three reads during one task count as three reads and one task covered. When comparing periods, report the count and denominator together and check that the recording method stayed the same. If releases fell from eight to two and the release guide was read every time, what changed was the number of releases. If there were still eight releases and only two reads, find out where the other six got their instructions and how the releases turned out. Mark events outside the recorder's coverage as unknown. With no eligible tasks in a period, the coverage rate is not applicable.

To estimate context savings, identify the part the proposed change would actually save. For descriptions presented, bodies loaded, and resources read, record the size and number of occurrences separately. If the only change is to skip one reference page, the Skill body loaded in both cases is a shared cost. Report bytes when measured token counts are unavailable; use billing data to determine charges. Efficiency also depends on the outcome the maintainer cares about. For example, a [paired study of repository instructions](https://arxiv.org/html/2601.20404v2) found a lower median runtime for tasks with an `AGENTS.md` file. The authors did not test whether the resulting patches were functionally correct.

## Determine What the Instructions Change

To judge whether a passage earns its place, look for comparable tasks performed with and without it. A successful read establishes that the material was available. Harder tasks often call for more reading and are also more likely to fail. A direct comparison of all tasks with a read against all tasks without one can attribute the effect of task difficulty to the instructions.

Use existing comparisons first. If a new trial is needed, choose an input that actually calls for the rule. Hold the task, model, Harness, and other material fixed, changing only the item under review. To assess removal of the last reminder, verify that one group actually received one reminder and that the other received none, including equivalent wording elsewhere. To assess disabling a Hook, verify that it ran in one group and was disabled in the other. Classify samples with missing execution records as unknown. A new session can test a proposed change. Attributing a past write still takes evidence from that event.

Judge both groups against the same requirements before comparing cost. If two readers must review a document independently, two signatures establish that two names appear on it. Look for records showing what each reader used to reach a judgment. Count human rework as well: two final drafts may both pass because a maintainer completed a crucial step for one of them. That difference may be where the instructions helped. If both groups fail, check the prerequisites they share. Limit the conclusion to the tasks and models compared.

## Recommend What to Do

Identify the passage or entry at issue, the tasks affected, and the evidence for the recommendation. Choose the action that evidence supports:

- **Keep it.** The instructions still protect a necessary behavior. Judge a rarely used recovery procedure on actual recovery work.
- **Merge or prune.** Specify the full requirement to keep, the entries through which readers can reach it, and the behavior the shorter version must preserve.
- **Switch to manual invocation.** The user can recognize the occasion, and automatic selection causes repeated false matches or adds overhead. Give the name, command, or path that will still work in that Harness.
- **Correct or remove.** For outdated content, a broken Pointer, or instructions that lead the reader astray, identify the passage to correct and why. When the purpose has ended or moved elsewhere, check which entries still point to the material before recommending removal.
- **Keep it pending evidence.** Name the observation that could change the decision and what result would change your advice. For example, if the operator can find the recovery guide and complete the required checks without an automatic reminder on the next recovery, manual invocation becomes an option worth considering for that situation.

An Audit delivers a maintenance recommendation and its basis. Follow the user's authorization when editing instructions, disabling a step, or starting a new comparison.
