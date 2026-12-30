# Prove it works

The evidence needed for completion follows the claim being made. Identify the artifact and the behavior promised, then seek an observation that could expose a plausible failure of that promise.

Test behavior where the consumer can observe the promised result. A different implementation that keeps the same promise should still pass the test.

For a file transfer, a local success message tells you what the sender reported. To check that the recipient got the complete file, open it at the destination and compare its contents with the original. For a guide, a formatting check tells you whether the document follows the configured style. To check usability, observe a reader finding and carrying out the instruction.

Keep the candidate, input, relevant conditions, observed result, and interpretation connected. Formatting, compilation, exercised behavior, and external effects establish different properties. State the conclusion at the scope the observation supports.

Use evidence produced by the task's assigned verification roles. Completion rests on the actual observations and artifacts in that evidence. Reuse valid observations for unchanged behavior with their producer, candidate, and conditions identified.

A failure can originate in the artifact or the observation method. Investigate the actual discrepancy before changing either. A repeatable command or script is useful when it makes the relevant comparison cheaper or easier to inspect; see [Build the tool first](./build-the-tool-first.md). When one existing signal fits both success and failure, use [Select a verification method](skill://verification-engineering/references/method-selection.md#match-the-observation-to-the-claim) to find an observation that distinguishes them; to judge which errors still slip through, read [Design scenarios](skill://verification-engineering/references/scenarios.md#decide-when-to-stop). For whether another observation can change the decision, see [Evidence before deciding](../references/uncertainty.md).
