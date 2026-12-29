# Preserve judgments

Decide when each fact can be judged and what could prevent you from obtaining it. This matters when an operation produces several observations or when a later failure can hide an earlier one. For a single comparison, keeping the input, expected value, and actual value together may be enough.

## Connect observations to the right operation

Use identities that survive the boundaries you cross. A customer can make two purchases, and a purchase can take several attempts. To check whether a retry charged twice, keep both attempt identities, the purchase they belong to, and the actual charges. Grouping by customer merges unrelated purchases. Grouping only by attempt hides duplication across retries.

Identify the source that knows when an observation is complete. A request returning ends one interaction. It may start a background job. For “exactly one receipt”, a second receipt establishes a violation immediately. To judge success you also need the end of the period in which duplicates count and a source that would capture them. Confirm the collector was active and kept the relevant events. If that period is undefined, state the observed interval and resolve the requirement before claiming finality.

## Judge at the earliest sound point

Save each independent judgment as soon as its required evidence is complete, before the next operation that can fail. Leave relationships open until both sides are available. If a prerequisite failed, skip only the actions that depend on it. Trying to use a missing value can turn the original failure into an error in the checker.

Suppose an invoice must show the agreed total and reach the customer's mailbox. The invoice already shows the wrong total. Record that finding before opening the mailbox. If access then expires, delivery remains unresolved. Any later problem deleting the temporary mailbox belongs in the cleanup record. The amount remains wrong.

Keep raw observations apart from interpretations when another reader may need to reassess them. If later evidence changes an interpretation, identify the earlier result it replaces and why. Reuse observations only for questions that their version, timing, and conditions still answer.

## Explain an incomplete run

Choose names compatible with the project. Keep these distinctions visible:

- **Satisfied:** the relevant facts meet the criterion.
- **Violated:** a reliable observation contradicts the criterion.
- **Blocked:** a required condition prevented judgment. Name the missing condition and the part it affects.
- **Method defect:** the observer or decision rule itself is unreliable. Identify which judgments relied on it and [calibrate the repair](./method-validation.md).

List unselected, skipped, and interrupted work as such. A selection that matches nothing carries no positive result. An expected refusal can satisfy a criterion. A timeout can violate a response deadline when the clock, observation point, and deadline are part of the agreement. Losing access to an unrelated instrument leaves a different question open.

## Combine results deliberately

Choose the summary from the decision it supports. A confirmed violation can settle a release decision even when more checks are blocked. A discovery that the instrument was on the wrong target invalidates results that used it. State which facts remain reliable. Preserve the first decisive observation and independent later findings, including incomplete cleanup.

When a tool emits several forms of the same result, compute the judgment once. Check that the report, stored record, and process status agree under mixed outcomes. Try a violation followed by loss of access, then loss of access alone. Exercise the actual cancellation or cleanup path if it can replace a result. Numeric exit codes encode decisions. Their numeric order has no inherent meaning.
