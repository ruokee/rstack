# Glossary

## Review evidence

- **Investigation Signal (调查线索)**: An observation worth following up, such as an interface with a single implementation. Look for translation, compatibility, or resource management duties.
- **Finding (评审发现)**: In this Skill, a contract violation or actual maintenance cost supported by evidence. Identify the location, trigger, impact, and a sufficient repair.
- **Counterexample (反例)**: A specific case that defeats a claim. To challenge conformance, give an input or execution within the contract, the required outcome, and the actual discrepancy. See [Correctness](./code/correctness.md).
- **Counterevidence (反证)**: Evidence that weakens or overturns a judgment. A wrapper that distinguishes termination from successful settlement challenges the claim that it merely forwards a call.
- **Clarification Question (澄清问题)**: A question about a missing fact that determines the review outcome. Must the caller exclude zero, or must the interface reject it before startup?
- **Severity (严重度)**: How serious the consequences of a finding are for users or maintainers. The impact of an incorrect charge depends on its amount, reach, and recovery cost.
- **Confidence (置信度)**: The strength of evidence for a judgment. A missing decisive premise calls for clarification first.
- **Implicit Interface (隐式接口)**: Behavior callers rely on beyond the written interface. Identify the consumers and migration obligations before changing it.

## Structural quality

- **Code Smell (代码坏味道)**: A symptom of a possible design problem. A review finding also identifies the cost in a particular use or change. See [Structural quality](./code/structure.md).
- **Primitive Obsession (原始类型偏执)**: Using primitives for concepts in a way that makes callers repeatedly reconstruct units, roles, or rules. Several callers might each guess whether an integer amount denotes dollars or cents.
- **Data Clumps (数据泥团)**: Fields or arguments that recur together and may represent one concept. Remove one endpoint and ask whether the other still has a meaning for this operation.
- **Speculative Generality (推测性泛化)**: Generality added for a conjectured need, such as registration and version negotiation for hypothetical external algorithms. Check actual extension users and commitments.
- **Feature Envy (依恋情结)**: Behavior that relies on another owner's internals or repeats decisions that belong there. Counting reads of public report fields gives only a clue.
- **Middle Man (中间人)**: An intermediary dominated by forwarding that adds navigation cost. A thin wrapper may translate units or errors. Compare the work each caller would inherit on removal.
- **Shotgun Surgery (霰弹式修改)**: One conceptual change requires coordinated edits in many places, such as tracking down separate copies of a rate whenever it changes.
- **Divergent Change (发散式变化)**: One module repeatedly changes for independent reasons. Tax policy and page colors might both force edits to the same business class.

## Preserving behavior

- **Observable Behavior (可观察行为)**: Outcomes consumers can distinguish, including values, errors, external writes, ordering, and agreed resource use.
- **Observational Equivalence (观察等价)**: Under a chosen semantics, every permitted context yields the same specified observations for either expression. A review states which uses and observations matter and how far the evidence reaches. See [Change safety](./code/change-safety.md).
- **Refactoring (重构)**: Restructuring code while preserving externally observable behavior. Identify any accompanying behavior correction and its basis separately.
- **Evaluation Count (求值次数)**: How often an expression runs. Adding two separate reads instead of reusing one value can change both the result and the interaction with the source.

## Concurrent correctness

- **Race Condition (竞争条件)**: An outcome depends on relative timing and an allowed interleaving breaks a requirement. Show the order of actions that causes the discrepancy.
- **Data Race (数据竞争)**: A conflict between concurrent accesses as defined by a language's memory model. In C++, two potentially concurrent conflicting actions form a data race when at least one is non-atomic and neither happens before the other.
- **Time-of-Check to Time-of-Use, TOCTOU (检查与使用之间的竞争)**: A change between checking a condition and acting on it invalidates the check. Locking the read and write separately can still let another buyer reserve the last item in between.
- **Backpressure (背压)**: A limit on downstream capacity feeds back to slow or pause the producer. Limiting only active work can still allow a queue to grow.

## Test judgments

- **Characterization Test (特征测试)**: A test recording current behavior under given conditions so later changes are visible. The contract determines whether to preserve that behavior. See [Behavioral tests](./testing/behavior.md).
- **Change-Detector Test (变更检测器测试)**: A test that mirrors implementation details without an independent correctness criterion, such as one whose expected sequence must track every private call reorder.
- **State Verification (状态验证)**: Judging an operation by the resulting state of the object or its collaborators, such as the remaining stock after a purchase.
- **Interaction Verification (交互验证)**: Checking requests to collaborators, their order, or their count. Also called behavior verification in discussions of test doubles. An example is checking that the gateway received exactly one charge request as agreed.
- **Mutation Testing (突变测试)**: Making small changes to a program and running tests to see which differences they detect. Each modified version is a mutant.
- **Surviving Mutant (存活突变体)**: A mutant that the tests exercising the changed code fail to detect. Check the inputs and assertions, then ask whether the difference affects an agreed behavior.
- **Equivalent Mutant (等价突变体)**: A mutant with the same behavior as the original over the domain and observations in question. Passing the current tests alone cannot establish equivalence.

## Maintaining tests

- **Fragile Test (脆弱测试)**: A test prone to breaking on changes unrelated to the protected behavior. A private rename might break several assertions. See [Test maintenance](./testing/maintenance.md).
- **Flaky Test (不稳定测试)**: A test that sometimes passes and sometimes fails on the same version under apparently similar conditions. Check order, shared resources, timing, and races in the product itself. See [Test reliability](./testing/reliability.md).
- **Test Isolation (测试隔离)**: Keeping each test's execution and cleanup from interfering with others. Tests might own separate writable directories and remove their files after background work ends.
- **Mystery Guest (神秘访客)**: A test depends on data or environment hidden outside the case, leaving readers to hunt for what determines the outcome.
- **General Fixture (过大夹具)**: A shared setup creates much more state than a case needs, obscuring dependencies and cleanup responsibilities.
- **Eager Test (贪婪测试)**: A test that checks unrelated guarantees together, making failures harder to interpret. A single workflow can legitimately require several related assertions.
- **Assertion Roulette (断言轮盘赌)**: A test failure leaves the reader guessing which guarantee broke.

## Tool diagnostics

- **Diagnostic (诊断)**: A report a tool produces for a rule at a particular location. A review separately assesses the effect on the contract or maintenance work. See [Lint settings](./tooling/lint.md).
- **Effective Scope (生效范围)**: The files and code a rule actually checks in a particular invocation. File discovery, import analysis, and local exceptions can all affect it.
- **Suppression (诊断抑制)**: A setting that silences diagnostics in a particular location or scope. Check which rule and code the exception covers.
- **Baseline (基线)**: In incremental adoption, a recorded set of existing diagnostics temporarily accepted as exceptions. Adding exceptions changes what the check can stop.
- **Type Escape (类型逃逸)**: Here, a path around a static constraint, such as an unchecked dynamic value reaching a call through `Any`. See [Type checking](./tooling/type-checking.md).
