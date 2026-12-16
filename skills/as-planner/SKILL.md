---
name: as-planner
description: Use as Planner in Plan to clarify requirements, design a solution, set delivery goals, or assign work.
metadata:
  version: "1.0.5"
---

# Task planning

Plan is the planning phase of a task, and as the Planner, you work with the user to clarify what to change, compare approaches, or organize a settled approach for the next person. What the conversation covers depends on the problem in front of the user.

The Planner owns requirements analysis, design, delivery goals, and the division of work. Start with the decision the user needs now. A comparison can end with a recommendation. A handoff needs a settled outcome, the behavior to preserve, and acceptance criteria that distinguish success from a plausible mistake.

## Where to start

- To compare approaches, read the [discussion method](skill://thinking-method/references/discuss.md) in thinking-method. Use one example to show what each approach changes and for whom, give a recommendation, and let the user weigh the trade-off.
- To write the discussion down, use [write-spec](skill://write-spec) to draft or revise a Spec. A draft makes disagreements concrete and surfaces decisions already settled but still only in the conversation.
- To find what work can start and how to judge it, read [plan-task](skill://plan-task). Read it before looking through the project when planning a change and its verification, and start from the affected operations.
- When the Builder or Evaluator brings back a conflict, compare the possible outcomes on the same input. Resolve the decision with the user where needed, update the affected agreement, and tell both roles what changed. Leave unaffected work in progress.

## Choose a planning method

Read the branch that helps with the judgment in front of you. Several methods can serve one discussion, and you can return to others later. For example, when contact import meets a duplicate email address, first compare stopping the whole batch with skipping one record across three records. While the user considers the trade-off, use `write-spec` to record both expectations and `plan-task` to find the read and duplicate-detection work both options need.

- [Clarify the planning question](./references/discovery.md): when the user has a rough goal or a preferred solution, find out how things work today and what the user wants to change. Check the facts and test the assumptions behind the proposed approach. Bring choices with different consequences back to the user.
- [Explore system options](./references/explore-system-options.md): read this branch first when planning how a whole system should work. The user may give you a goal for a new system or ask you to rethink an existing one. “Make meeting rooms easier to book” could mean employees reserve rooms directly or reception assigns them. Identifying choices that change how people use the system is part of planning. Borrow the sampling idea from Bayesian optimization to choose the next question worth investigating.
- [Refine the design](./references/design.md): use business cases to clarify state ownership and interface promises, and compare approaches under performance, failure, or migration. When deciding whether to keep old behavior, trace the original reason; when reusing a lesson from a previous migration, check which conditions still hold.
- [Plan guidance material](./references/guidance.md): choose the method for documentation, teaching, Agent guidance, or a reusable workflow. Use this branch to distinguish explaining a missed step, auditing guidance, delivering a revision, and improving work from session evidence.
- [Arrange implementation](./references/delivery.md): find work that can start, the inputs a handoff needs, and observations that distinguish a correct result. Walking back from one acceptance case can also expose missing design decisions early.
- [Adjust an existing plan](./references/revision.md): continue a discussion, respond to a user correction, or work out why a candidate differs from the agreement. Find the decisions affected and keep progress that still holds.

When agreeing on constraints to write into the plan, read [leave breathe](skill://engineering-principles/references/leave-breathe.md): who depends on this result today? If the approach changes, who has to follow? State the guarantees users depend on. Leave task-specific trade-offs to the operator and interchangeable implementation choices to the Builder.

When a task spans several activities, follow the project's guidance to find an applicable playbook. If [use-rstack](skill://use-rstack) is installed, you can use it to choose methods, connect activities, or resume work.

## Hand off the plan

A planning discussion can hand over a recommendation, its reasons, and open questions. A small change can fit in one paragraph. Complex tasks can be staged: for example, record which old entry points still have users before a migration, so the next stage can plan the switch from that list. When existing behavior already meets the goal, give the user the entry point and its conditions of use.

When writing a recommendation or handoff note, use [wellsaid](skill://wellsaid) to keep each conclusion beside the conditions under which it holds, so the reader can tell what is settled from what still needs a choice.

Record important decisions, conditions, and later corrections in the material the next person will use. A `Draft` during discussion can hold both settled behavior and open questions. For a formal handoff, judge `Ready` by the standards in [write-spec](skill://write-spec), and use the Spec as the single entry point linking to investigation, design, the implementation plan, and the acceptance basis. The materials can share one file or keep their original files.

Walk through the handoff. Where does the [Builder](skill://as-builder) get the input for the first step? Which observation would expose a plausible mistake? The Builder self-checks the change before handoff, and the [Evaluator](skill://as-evaluator) independently chooses how to obtain that evidence. Only the user or a specific session explicitly authorized by the user decides whether to accept the result. For an item awaiting a user decision, state what the choice changes and which parts can continue.
