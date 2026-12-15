# Custom Instructions

**Custom Instructions** give an Agent the standing conventions it needs when making a decision. They can take the form of a system prompt, a user- or project-level `AGENTS.md`, a `CLAUDE.md`, or a `REVIEW.md` for code review. Start by identifying the decision a convention should guide and the person responsible for keeping it current. Then choose a location the Agent will read in time.

## Choosing Standing Conventions

A convention earns a place in Custom Instructions when it changes how the Agent handles a recurring decision. Start with a correction someone actually had to make. Where did the Agent go wrong? What would have helped it choose correctly the next time? Facts that are hard to discover from the code or an existing index are especially valuable. For example, a production service may still run an older version of the source. The project instructions can explain that relationship and point the Agent to the deployed version when it investigates production behavior.

Distinguish an observed practice from a requirement for every task of that kind. One example can establish what happened in that case. Before making it a standing requirement, find the project convention or maintainer decision that establishes its scope. For example, one end-to-end test may exercise an installed CLI. Requiring every end-to-end test to use the installed CLI takes evidence that the convention applies to the other tests too.

Separate recurring conventions from decisions about the current task. Standing instructions can say how the project normally works and whose approval an action requires. Keep the scope of a particular deliverable and any temporary authorization in the request itself. For example, "The project owner approves each release" is a standing convention. "I approve this version for release" is a decision about one release.

Decide whether the Agent needs to exercise judgment or a tool should enforce the requirement. Project instructions are a good place for defaults with exceptions, project-specific tradeoffs, and guidance on what to do after a check fails. For requirements that apply every time and can be checked mechanically, use a formatter, CI, or the Harness's permission settings. Writing `MUST` states how strict a requirement is. Blocking a tool call takes an enforcement mechanism.

## Choosing Where Instructions Belong

Have the people who know a convention maintain it, and make it available to the Agents it applies to. Two questions help determine where it belongs. Would it still apply if someone else worked on the same project? Would the same person need it on a different project?

- **User.** Put preferences a person carries across projects in their settings or user-level instructions. Their preferred language for replies is one example.
- **Workspace.** Maintain workflows and entry points shared by several repositories at the workspace level. Check that the Harness discovers the instructions from the directories where people usually start it. For example, each workspace can point to its own Playbook index in its `AGENTS.md`, so each maintains the path it knows.
- **Shared project instructions.** Distribute team conventions with the repository. Put an exception for a package or subdirectory in instructions scoped to that area. State which default it changes and under what conditions.
- **Personal settings for one project.** Keep one person's local paths, tool locations, or habits for a particular repository in a project-local configuration the Harness supports for personal use. For example, [Claude Code](https://code.claude.com/docs/en/memory) supports `CLAUDE.local.md` in a project, and OMP supports `.omp/AGENTS.md`. Check separately whether Git distributes the file and whether the Harness reads it.

Keep model-specific reminders separate from requirements that apply to every model. A shared writing convention belongs in the shared instructions. If one model regularly skips a designated writing Skill, a setting or extension that selects by model can remind just that model to read it. When switching models or handing work to a subagent, check which instructions reach the model that actually does the work.

## Writing the Project Entry Point

A lightweight root `AGENTS.md` is a useful starting point. Include facts and conventions the Agent needs as soon as work begins. Keep details for particular tasks at their source of truth. [One OpenAI engineering team](https://openai.com/index/harness-engineering/) uses the root file as a table of contents and maintains the detailed material under `docs/`. The [AGENTS.md format](https://agents.md/) is plain Markdown with no required sections. Organize the file around the work people do in the project.

A [Pointer](../SKILL.md#pointer) in the root file should tell the Agent what to read and when. Link to an existing index when it helps the Agent choose among several sources. When a task needs one particular document, link directly to it. That leaves the details in one place for its maintainer to update. For example, if the project already has a release guide, write "When preparing a release, first read the version checks in the release guide" and link to that section. Copying the release commands into the root file would create another list to maintain.

Choose between stating a rule and linking to it based on where the Agent first needs the information. A one-sentence requirement that applies almost every time is often worth stating directly. If a condition determines which document to open, put it where the Agent can see it before opening the document. When an Agent can only read files in the repository, choose a source within its reach.

Keep the conditions and exceptions needed to follow a rule in `AGENTS.md`. Collect the background, assumptions, and tradeoffs needed only to maintain that file in a separate document. The project chooses its location. Prefer a single Pointer from `AGENTS.md` to its own maintenance rationale, using an ordinary link to the document. For example: "For reviews or revisions of this `AGENTS.md` only, start by reading the maintenance rationale."

Aim to keep the entry point lean, at whatever length the project needs. With [Pruning](../SKILL.md#pruning), the file usually gets shorter as references replace copies and maintainers remove instructions that are redundant, outdated, or no longer affect behavior. Project-specific prerequisites, entry points that are easy to get wrong, and exceptions that still apply are worth the space. Judge the result by whether the Agent can still find what it needs in time to make the right decision on the same tasks.

## Checking How Instructions Load

Determine which instructions reach the Agent before it makes a decision. Some load at session startup. The Harness may supply others when a path or model matches, or the Agent may read them on demand based on a description or Pointer. For a local rule, identify who decides when it applies. When the Harness selects the file, check which paths it matches. When the Agent decides after reading an always-loaded rule, state the conditions in the rule itself.

Whether splitting a file reduces always-loaded context depends on how the second file is read. When the Harness expands an import automatically, both files enter the context together. To load details only for particular tasks, leave a Pointer at the entry point that says when to read the other file.

When several rules apply, check how the Harness selects files, combines their contents, and handles conflicts. For example, [Codex](https://developers.openai.com/codex/guides/agents-md/) walks from the repository root to the current working directory and selects at most one file per directory. `AGENTS.override.md` takes precedence over `AGENTS.md` in the same directory. Codex then concatenates the files selected from different directories in order. State a local exception in terms of its condition and the behavior it changes. If two places simply disagree about the same convention, correct its source of truth and remove the other copy.

When customizing a system prompt, check which message role the Harness uses to deliver the instructions. A project rule loaded at startup can still reach the model as a user message. To supplement the default system prompt, choose an option that appends instructions. Before using a replacement option, check which part of the default instructions it replaces.

## Writing Review Instructions

Review instructions should explain which findings change the project's review decision. Spell out team-specific reasons to block a change, errors a reviewer is likely to miss, and checks that existing tools already perform. Keep conventions that apply to both development and review in the shared project instructions. For example, a project that collects approval status from a remote API might ask reviewers to distinguish a successful read with an empty result from a failed read that leaves the status unknown. That gives the reviewer a specific implementation error to look for: treating both outcomes as the same.

Before adopting `REVIEW.md`, check which review entry point the team uses and which revision of the rules it reads. Two PR review services can handle the same rule change differently:

- [Claude Code's hosted review service](https://code.claude.com/docs/en/code-review-customize) uses branch protection settings to determine whether to apply `REVIEW.md` and whether to read it from the base branch or the default branch. To have a new rule govern a review, first merge it into the branch the service will read. The local `/code-review` command reads `CLAUDE.md`. It does not read `REVIEW.md`.
- [Copilot PR review on GitHub.com](https://docs.github.com/en/copilot/reference/custom-instructions-support) also supports `REVIEW.md`. [The service reads custom instructions from the PR's head branch](https://github.blog/changelog/2026-07-17-copilot-code-review-customization-and-configurability-improvements/), so the team can try a revised review rule in the same PR.

A project can also direct reviewers to the same rules through a Pointer. This relies on the reviewer reading the project entry point first and being able to open the target file. For example, the [Cloudflare OS root instructions](https://github.com/cloudflare/cloudflare-os/blob/82a1af886263877affdf9e02645d728d9dd6622c/AGENTS.md) tell the Agent to read `REVIEW.md` when reviewing a PR. The [review instructions](https://github.com/cloudflare/cloudflare-os/blob/82a1af886263877affdf9e02645d728d9dd6622c/REVIEW.md) then direct it to read the package rules for the files in the diff.

## Checking the Effect on Real Tasks

First establish which version of the instructions the Agent doing the work saw before it made the decision. Look at the effective context, loading records, or review report the Harness provides. For rules that depend on a working directory, model, or entry point, check from the one the team actually uses. After editing the instructions, reload them or start a new session according to the Harness's refresh behavior.

Use real tasks to check whether the rule changes the intended action. Choose one task where it should apply and a similar task where the default should hold. Observe where the Agent looks, what it chooses, and what it delivers in each case. For a rule the Harness supplies conditionally, compare what loaded for each task. For an always-loaded rule, check whether the Agent changes its behavior only when the condition holds. If the Agent read the rule and still made the wrong choice, examine its wording, its scope, and any conflicting requirements.

## Maintaining Existing Instructions

When reviewing or revising instructions, read the existing maintenance rationale first. Then restate in your own words what the maintainer wants to achieve and what problem they are trying to solve. Consider the rule in the actual workflow: what do the tools already do, and which decision still falls to the Agent? If different interpretations lead to different actions, identify which one the available material supports and which tradeoff still needs the maintainer's judgment. One prompt for checking understanding is: "In your own words, what do you think my goal is, and what problem am I trying to solve?"

To judge a proposed change, take a concrete situation and compare what the Agent would do under the old and new rules. Use the maintenance rationale to decide which action better serves the goal. For commit checks, the two documents answer different questions:

- `AGENTS.md` says what to do: let the commit hook trigger routine quality checks. If a check fails, fix the problem, manually rerun only the failed checks, then commit as usual.
- The maintenance rationale explains why: the team wants every commit checked and wants a change that passes the first time to be checked just once. This relies on the usual commit workflow triggering the hook. Revisit that assumption when the team changes how it makes commits.

When editing existing instructions, state confirmed conventions in terms of what the Agent should do. When a maintainer clarifies a previously implicit goal or tradeoff, record that explanation in the maintenance rationale and use it to correct wording that missed the intent. Link directly to an existing decision record if there is one. Keep a change based only on inference as a recommendation: describe when the Agent would act differently under the two rules and what that difference means for the goal.

Revisit instructions when the underlying facts or the Agent's behavior change. When a test command, deployment relationship, or team convention changes, update its source of truth and check that entry points still in use lead to the new version. Before removing the last reminder, try the same task with and without it on the models that previously needed it. If one model still misses the step, narrow the reminder to that model. If all of them find what they need on their own, remove it.
