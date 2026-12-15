# Clarify the planning question

Put the request into one real operation. "Archiving is better" might mean the default list holds too many old records, or that the user wants to find the original after archiving. Existing records can reconstruct what happened, and the user can give a recent example. The two complaints call for different improvements.

## The user brings an approach

"Switch to a different queue" may be a firm technical constraint, or a way to stop exports from holding the request thread. Read [first principles](skill://thinking-method/references/first-principle.md) in [thinking-method](skill://thinking-method) to separate the confirmed goal, the constraints that must hold, and the approach still to be argued. First check whether the existing background export already meets the goal. If a gap remains, put the current method and the user's proposal through the same export and say what each would change. When the user requires the queue change, keep later comparisons inside that constraint. When the existing entry point already reaches the user's goal, hand over the entry point and its conditions of use so the user can decide whether a change is still needed.

To work out how the queue behaves now, use [how](skill://thinking-method/references/how.md) to follow one actual export: where does the request return, who receives the background job, where is the result written, and where does the user retrieve it? Locate the observed wait on a specific step, then judge what a different queue would change.

## Ask the user to choose

The same contact batch has three records, one with a duplicate email address. Skipping the conflict adds two records; stopping the whole batch adds none. Use the [discuss branch](skill://thinking-method/references/discuss.md) of thinking-method to put that difference in front of the business decision-maker, and say which option you recommend and why. The current implementation can confirm today's rule. The choice from the discussion affects the preview, the write, and the acceptance conditions, and can be organized into a `Draft` with [write-spec](skill://write-spec) at any point. Next to each open item, state which result it changes.

[teach](skill://teach) can help participants understand a trade-off. For example, have the user walk through a preview and confirmation over the three records, then discuss what should be kept.

If [grilling](skill://grilling) is installed, use it when several rounds of [discuss](skill://thinking-method/references/discuss.md) still have not reached agreement, or use it directly to sort out interdependent choices in a complex task. Bring the existing agreement and the examples still in dispute. In each round, discuss first the questions that affect later judgments, and write the rules the user settles back into the draft.

## Look up verifiable facts

"Which entry point still uses the old format?" Follow the project's existing feature index or public operation to the actual read and write locations, and check the version in effect. If [feature-map](skill://feature-map) is installed, organize the mapping you found into a feature map so later readers can reach the implementation entry from the same user action. Use [blast-radius](skill://blast-radius) to trace which callers a change would reach, and bring the still-reachable old paths and their evidence back to [Refine the design](./design.md) to discuss the compatibility scope.

"From which version does the vendor support this format?" When the answer depends on versions or conditions from an external source, or on conflicts between sources, read [research](skill://research). Check the primary source and the version the project actually uses, and state the scope within which the fact holds. Connect the conclusion directly to the choice, for example "the current version can read it directly, while offline readers from before the upgrade still need compatibility." When a key fact is missing, say where to get it and which choice will change with the answer. Work that both cases need can proceed first.

## Explain the symptom

A user reports fewer entries after an import. Use [diagnose](skill://diagnose) to follow this input through writing, storage, and query: what does it mean if the record is still stored but filtered from the default view, and what does it mean if the record was never written? Once you locate the cause, bring the facts and their conditions into the plan. You may find the program follows a current rule, or you may hit a real product question: which entries does the user want to see from now on?

## Test an assumption

"A background queue will make the first screen appear in time" depends on what premise? Use the [hypothesis branch](skill://thinking-method/references/hypothesis.md) of thinking-method to write down which observation would change the choice. Existing run records can supply evidence; [prototype](skill://prototype) can compare the interaction or duration of different designs on the same operation. When planning the experiment, state what to observe and which decision each of the two outcomes supports. After the observation, bring the conditions and conclusion back to the original question.

## Break a circular discussion

When several comparisons still return to the same place, read the [metacognition branch](skill://thinking-method/references/metacognition.md) of thinking-method. Take the most recent unresolved choice: do the two sides understand the same word differently, or do they each describe the behavior of a different version? For the first, use a [design case](./design.md) to clarify the business rule; for the second, check the version and run records. When a trade-off is involved, give the two consequences and your recommendation to the person who can decide.
