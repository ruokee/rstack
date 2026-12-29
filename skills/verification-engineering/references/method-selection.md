# Select a verification method

Ask where the first decisive difference will be visible. Choose the least expensive method that can see it under the conditions that matter. If a decision depends on several facts, identify a source for each.

## Match the observation to the claim

**Inspect a property.** For a rule about existing material, inspect the effective object. To check that every published chapter has a title, enumerate chapters from the publishing manifest and inspect the rendered headings. Looking only at files that already contain headings would omit the very failure in question.

**Exercise a behavior.** Use the operation the consumer relies on. A rule about a calculation may be visible through a library function. A claim about receiving a statement requires checking delivery. For a device, give the operator a known starting mode, an action, an observable response, and a way to restore the mode. For software see [live operation](./live-operation.md).

**Reconcile data.** Establish the population independently of the output being checked. Match identities and multiplicities before comparing values. Two files of equal length can differ by one missing record and one duplicate. Preserve the unmatched keys and original values. For a transformation, derive examples from the agreed rule. Use an independent calculation or a relation that should hold across inputs when a direct reference is expensive.

**Compare conditions.** Choose what varies and what must stay comparable. For a latency claim, define the caller's start and end events, workload, warm-up, unit, and population. Include timeouts in the account of requests. Compare variation within each condition before attributing a difference to the change. Set thresholds from the decision the measurement supports.

**Observe a person or agent using instructions.** Give the intended reader the starting materials, permissions, and a task in their own terms. Let them find the instructions. Separate finding them, following them, and achieving the intended effect. A correct explanation of a recovery guide and a successful recovery answer different questions. For variable judgments, give reviewers contrasting examples and resolve disagreements on the criterion. Keep each attempt, its conditions, actions, and resulting state distinct. Calibrate automated ratings against grounded human decisions.

**Reason from a rule.** An argument can cover a family of cases if its assumptions hold. Show how actual inputs and transitions fit the argument and where it stops. When the user requests a specialized technique, choose it by the question:

- For property testing with Hypothesis, define the input domain and an independently justified property. Check whether generated values reach the boundary. Keep the smallest meaningful counterexample for replay.
- For TLA+ with TLC, specify the transitions, property, model parameters, and any bounds. Distinguish a sampled trace from completed exploration of that model. Only when the user explicitly requests state modeling, interleaving checks, or model maintenance, use the experimental [statechart](skill://statechart) Skill if available. Relate a counterexample to real operations before judging the implementation.
- For a formal proof, state the proposition and assumptions, check the argument or proof artifact, and identify the correspondence between the proved statement and the object in use.

## Build only what is missing

Follow the current check from preparation to judgment. Find the first step at which two relevant outcomes become indistinguishable.

- Missing **conditions** may call for a fixture, an isolated dependency, a replay, or an operator with the right access.
- Missing **actions** may call for a command sequence, a driver, or a manual walkthrough. Automate repeated coordination when doing it by hand changes the result or costs too much.
- Missing **observations** may call for a query, an event trace, or a second reader at the point of use. Check whether collection changes the timing.
- Missing **judgment** may call for an assertion, a declarative rule, a comparator, or an assessment rubric. Keep the expected result independent of the operation being checked.
- Missing **access to an existing method** may call for a worked invocation, a [verification map](./verification-map.md), or a project-specific Skill. When packaging a Skill, use the [Skill guide](skill://agent-instructions/references/skill.md) in `agent-instructions` to define when agents should select it and how they reach the runnable check. A CI job or scheduled probe changes when a check runs. Its criterion still comes from the underlying method.

A query with instructions for interpreting its rows can finish a one-time investigation. For repeated work, keep reusable inputs, a stable entry point, and a place for each run's evidence. Decide separately who operates the method, how long it should live, and when to run it. Before investing in new machinery, compare [maintenance options](./maintenance.md).
