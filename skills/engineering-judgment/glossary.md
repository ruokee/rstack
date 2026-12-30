# Glossary

## Engineering judgment

- **Engineering Judgment (工程判断)**: Choosing what to do, when to act, and how far to go given the goal, constraints, evidence, and available resources.
- **Decision Analysis (决策分析)**: A structured way to compare alternatives by their consequences under different conditions, using the decision maker's objectives and criteria.
- **Value Engineering (价值工程)**: A discipline that examines the functions a design must perform and seeks ways to deliver them at lower life-cycle cost while meeting performance and quality requirements.
- **Function Analysis (功能分析)**: Describing what a mechanism must accomplish separately from how it works. Continuing the export after disconnection is a function; queuing the job is one way to provide it. See [Find alternatives](./references/alternatives.md).
- **Counterfactual Analysis (反事实分析)**: Reasoning about what would happen if a condition changed. This Skill considers removing a capability, then supplying it another way, to test the need for the capability and for the particular mechanism separately.

## Comparing alternatives

- **Business as Usual, BAU (继续现状)**: What is likely to happen under current arrangements, including continuing manual work, expected failures, and maintenance obligations. This baseline remains useful even when current practice breaks a commitment.
- **Do Minimum (最小达标方案)**: In this Skill, an option that does just enough to meet all agreed requirements. If a launcher rejects zero after startup and the contract requires rejection before startup, moving the existing check earlier may suffice.
- **Mandatory Criteria (硬性判据)**: Conditions every eligible alternative must meet. For example, the launcher must reject zero before starting any process.
- **Enhancing Criteria (改善性判据)**: Measures for ranking eligible options, such as how quickly each starts once all meet the startup deadline.
- **Incremental Analysis (增量分析)**: Comparing the additional costs and benefits of choosing one viable alternative over another. If an entry check already rejects zero, what further misuse would a dedicated type prevent?
- **Gold Plating (镀金)**: Adding features or specifications beyond what the goal requires when the extra benefit fails to justify the cost.

## Grounds for a decision

- **Necessary (必要)**: In this Skill, a capability is necessary for a goal if every option without it would break a commitment.
- **Beneficial (有益)**: In this Skill, a measure is beneficial if it improves a specific outcome relative to an alternative, such as saving one manual check.
- **Worth Doing (值得)**: In this Skill, a measure is worth doing now when its benefits justify the costs to those who bear them, compared with waiting or choosing another option.

## Guarantees

- **Precondition (前置条件)**: A condition the caller must establish before an operation begins, such as supplying a positive integer.
- **Postcondition (后置条件)**: What the implementation guarantees on completion when the preconditions hold. Under a different contract that covers zero, the guarantee for zero might be a specified exception with zero processes started. See [Contract scope](./references/contract.md).
- **Invariant (不变量)**: A property that must hold in every state covered by the agreement. For example, after each commit a seat has at most one ticket holder.
- **End-to-End Argument (端到端论证)**: An argument for placing a function at the endpoints when only they know enough about the application to implement it completely and correctly. Lower layers can still reduce errors or rework. See [Establishing guarantees](./references/guarantees.md).

## Change

- **Reason to Change (变化原因)**: The rule or responsibility that drives a change. A change in billing policy may require quotes and settlements to change together. See [Change and sharing](./references/change.md).
- **Information Hiding (信息隐藏)**: Keeping a design decision that may change inside a module so consumers can rely on a stable interface. See [Hide details](./principles/information-hiding.md).
- **Connascence (协同依赖)**: A dependency in which software elements must agree on something for the system to work. Positional arguments require agreement on order and keyword arguments on names. Catching swapped values also depends on whether a check can distinguish their roles.
- **Where Complexity Goes (复杂度的去向)**: This Skill distinguishes elimination, where work disappears; centralization, where several sites share a decision; transfer, where someone else takes it on; and hiding, where callers can ignore an internal choice. One change can have several effects.

## Investment

- **Interest on Technical Debt (技术债利息)**: The extra effort a design shortcoming repeatedly imposes on later work, such as updating two implementations by hand every time a rule changes.
- **Cost of Carry (持有成本)**: The extra burden of keeping a design in place. Introducing a plugin protocol early makes maintainers consider compatibility on each change while they wait for the first plugin. See [Investment and timing](./references/economics.md).
- **Opportunity Cost (机会成本)**: The value of the best alternative use forgone when resources go to a particular choice.
- **Sunk Cost (沉没成本)**: A past expense that cannot be recovered. The choice to continue or exit depends on the costs and benefits that can still change.

## Uncertainty

- **Sensitivity Analysis (敏感性分析)**: Examining how changes in key assumptions affect outcomes or the ranking of alternatives.
- **Switching Value (改判临界值)**: The numerical threshold at which the preferred option loses its advantage. How many extra minutes of coordination per change would erase the savings from sharing code? Users starting to publish plugins independently is a qualitative reason to reconsider.
- **Decision Robustness (决策稳健性)**: The extent to which a choice still meets its objectives across plausible assumptions or scenarios. This Skill also checks whether the recommendation changes across them.
- **Value of Information, VoI (信息价值)**: In this Skill, the expected improvement in the outcome of a decision from having additional information before choosing. Compare that gain with the costs of gathering the information and waiting for it. See [Evidence before deciding](./references/uncertainty.md).
