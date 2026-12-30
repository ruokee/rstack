# rstack

English | [中文](./README.zh.md)

rstack is a collection of Agent Skills. I use them for real engineering work.

The Skills in rstack are general-purpose. They can also serve as a basis for creating and maintaining project-specific and personal preferences and workflows.

## Scope

Each addition records its source, purpose, and reason for inclusion. Upstream Skills can be adopted as they are. A custom version can evolve when experience reveals a concrete need.

Skill categories, invocation choices, and personal or project adaptation are developed alongside the selected Skills.

## Skills

For the recommended setup, install all Skills from one directory: `./skills/` for English or `./skills-zh/` for Chinese. Leave automatic invocation enabled for each Skill.

Some Skills link to a `glossary.md` alongside `SKILL.md`. Use it to look up English and Chinese terms or to tell related concepts apart.

A Skill may also ship `keywords.yaml` next to `SKILL.md` for hosts that suggest Skills by keyword. For example, `keywords: [Shotgun Surgery, 霰弹式修改]` makes both phrases available in either language package. Pick distinctive phrases from real requests. List spelling variants separately. The host decides how to match and present them. Normal discovery still uses the name and description.

### General

- [thinking-method](./skills/thinking-method/SKILL.md): Choose or combine eight methods for the question at hand: how, why, analogy, discussion, modeling, first-principle reasoning, hypothesis, and metacognition. Make important assumptions explicit in the current activity's document, then use them for planning, reflection, diagnosis, or hypothetical reasoning.
- [research](./skills/research/SKILL.md): Gather and assess evidence to answer research questions with traceable findings. Follow claims to primary sources and distinguish facts, inferences, and unresolved disagreements. For durable delivery, preserve source material and open questions so another session can continue the work.
- [teach](./skills/teach/SKILL.md): Explain concepts, mechanisms, and methods. Build on what the learner already knows, adapt explanations to feedback, and offer practice when requested. Default to teaching in the conversation; prepare durable learning materials for an explicit need.
- [diagnose](./skills/diagnose/SKILL.md): Investigate problems and anomalies through evidence, competing explanations, and discriminating checks. Handle repeatable, intermittent, historical, and workflow problems, state the strength of causal conclusions, and carry findings into an authorized repair. Read software-specific methods when the problem requires them.
- [engineering-judgment](./skills/engineering-judgment/SKILL.md): Decide whether an engineering measure is warranted, how far to take it, or when to adopt, defer, or reverse it. Look up named principles and judgment methods for alternatives, contracts, guarantees, sharing, timing, and evidence.

### Workflows

- [as-planner](./skills/as-planner/SKILL.md): Clarify requirements, compare approaches, design a solution, set delivery goals, and assign work. You can also ask just for a task plan, a split or dependency judgment, or a new or revised Spec.
- [as-builder](./skills/as-builder/SKILL.md): In Execute, implement the agreed change, check for omissions, and repair defects.
- [as-evaluator](./skills/as-evaluator/SKILL.md): In Verify, independently check the candidate against the agreed criteria, report findings, and recheck repairs.
- [improve](./skills/improve/SKILL.md): Improve existing work through evidence-based iterations against an agreed goal. Establish a baseline, comparison method, and properties to preserve, then compare candidates and decide whether to keep, revert, or leave each result inconclusive. Apply the process to code, documents, or agent-facing guidance.
- [reflect](./skills/reflect/SKILL.md): Review work sessions for reusable lessons and concrete improvements. Examine the record through judgment, tooling, and divergent lenses, then check findings against the evidence, their scope, and existing guidance. Apply the changes the user selects.

### Design

- [system-architecture](./skills/system-architecture/SKILL.md): Analyze, design, evaluate, select, and evolve systems built from software, people, processes, facilities, or external organizations. Trace responsibilities, handoffs, resources, state, and failure through concrete scenarios. Use the general core with software references for data, distributed guarantees, migration, technology choices, and AI systems.
- [domain-driven-design](./skills/domain-driven-design/SKILL.md): Explore domain knowledge, build a ubiquitous language, choose bounded contexts and strategic priorities, express invariants and domain operations, and evolve models as understanding changes. Use focused references for identity, aggregates, lifecycle, events, implementation, and validation.
- [code-design](./skills/code-design/SKILL.md): Derive interfaces, modules and resource ownership from rules callers keep repeating. Use [type design](./skills/code-design/type-design/overview.md) to express valid uses and [data modeling](./skills/code-design/approaches/data-modeling.md) to choose facts and layout. Includes Python and Rust examples and guidance on diagnosing and migrating existing code.
- [prototype](./skills/prototype/SKILL.md): Answer design choices and feasibility questions through low-cost, disposable prototypes. Compare meaningful alternatives under comparable conditions, observe the actual interface or runtime, and hand off evidence, tradeoffs, a recommendation, and a runnable artifact.

### Verification and review

- [blast-radius](./skills/blast-radius/SKILL.md): Trace proposed or implemented software changes to affected consumers, historical data, and runtime behavior. Identify decisive premises, gather proportionate evidence, preserve excluded paths, and choose concrete checks and rollback conditions.
- [code-quality](./skills/code-quality/SKILL.md): Analyze code, tests, and code designs, and select or configure formatting, lint, custom rules, and type checking. Independently judge correctness, structure, tests, and change safety against contracts and counterevidence. Report locations, effects, and repair directions.
- [verification-engineering](./skills/verification-engineering/SKILL.md): Decide what evidence is enough. Design scenarios that expose likely mistakes, build verification maps for real user actions, calibrate methods, and prune redundant checks.

### Writing

- [wellsaid](./skills/wellsaid/SKILL.md): Write clear, natural text for replies, documents, code comments, and collaboration messages. Remove stock phrasing, filler, and defensive language. Preserve facts, meaning, and the author's voice while adapting the text to its readers and purpose.
- [tech-writing](./skills/tech-writing/SKILL.md): Write and revise technical documentation and error messages. Organize a guide around the reader's task or explain what went wrong and how to fix it.
- [agent-instructions](./skills/agent-instructions/SKILL.md): Write and audit instructions an Agent can find and follow. Choose where guidance belongs, define triggers, design playbooks, and diagnose why an Agent missed a step.

### Experimental skills

Install an experimental Skill only when a task calls for it. English versions are in `./experimental/skills/`, and Chinese versions are in `./experimental/skills-zh/`.

- [clean-comments](./experimental/skills/clean-comments/SKILL.md): On explicit request, remove redundant or obsolete comments from selected code. Keep useful explanations and bring uncertain constraints to the user for a decision.
- [feature-map](./experimental/skills/feature-map/SKILL.md): Build and maintain a project index from user-visible features to their entry points and implementation. Use the map to locate existing behavior during planning, implementation, and verification.
- [grilling](./experimental/skills/grilling/SKILL.md): Use it to turn a rough idea or an existing plan into a specification you can act on. It checks available evidence, asks focused questions in rounds, and records decisions and open questions.
- [msgspec](./experimental/skills/msgspec/SKILL.md): Define structs and configure their fields and options. Validate data against types and constraints, convert inputs to a target type, and encode or decode data. Covers tagged unions and custom hooks.
- [python-engineering](./experimental/skills/python-engineering/SKILL.md): Use it to review a Python project's dependency management, type checking, or testing practices. It also helps compare approaches when setting project conventions.
- [statechart](./experimental/skills/statechart/SKILL.md): Model stateful behavior, express safety and progress properties, draw reader-facing statecharts, and connect checks to implementation. Use a lightweight walkthrough or the complete TLA+/TLC example according to the question. Invoked on an explicit user request.
- [use-rstack](./experimental/skills/use-rstack/SKILL.md): Use this optional index to choose a Skill or playbook, connect activities, or resume work.

### Archive

[engineering-principles 1.0.7](./archive/skills/engineering-principles/) is the last standalone edition of the engineering principles package. The principles now live in [engineering-judgment](./skills/engineering-judgment/SKILL.md), including the KISS, YAGNI, DRY, and Rule of Three entries that used to live in `code-design`. The archived copy keeps the text, links, and package layout of that release.

[code-design](./skills/code-design/SKILL.md) includes type design. The last standalone edition is [type-driven-design 1.0.5](./archive/skills/type-driven-design/).

Use [verification-engineering](./skills/verification-engineering/SKILL.md) to design and maintain verification methods. The archive preserves [create-verification 1.0.0](./archive/skills/create-verification/).

[as-planner](./skills/as-planner/SKILL.md) includes task planning and Spec writing. The last standalone editions are [plan-task 1.0.2](./archive/skills/plan-task/) and [write-spec 1.0.10](./archive/skills/write-spec/). To use an archived edition, install its entire directory. For standalone `write-spec` to create or revise an implementation plan, install `plan-task` alongside it.

The [archive](./archive/skills/) also contains `agent-doctor`, `create-playbook`, `writing-for-agents`, and `technical-writing`.

## Usage

By default, the Agent selects Skills directly from their descriptions and follows the project's guidance to find applicable playbooks.

If you set specialist Skills to manual invocation, you can install [use-rstack](./experimental/skills/use-rstack/SKILL.md) separately and leave automatic invocation enabled for this index. The Agent can then use it to select and load specialist Skills by name. This setup requires a host that lets the Agent read manual Skills by name.

A link such as `skill://tech-writing/one/paragraphs.md` points to `one/paragraphs.md` in the installed `tech-writing` package. If your host uses a different addressing scheme, look up the Skill by name and open the file within it.

### Playbooks

A playbook is a reusable Markdown workflow that describes activities, dependencies, choices, feedback, and completion conditions. [Use a playbook](./experimental/skills/use-rstack/SKILL.md#use-a-playbook) explains how the optional index finds and applies one.

Store project or workspace playbooks in `.agents/playbooks/` under the corresponding root and personal playbooks in `~/.agents/playbooks/`. You can also specify a playbook directly or link to it from existing guidance.

To create or maintain a playbook, read the [playbook guide](./skills/agent-instructions/references/playbook.md) in `agent-instructions`. Link to `<name>.md` for a single file or `<name>/playbook.md` for a directory.

## Development

Use Node.js 22.12 or later and the pnpm version declared in [package.json](./package.json).

Initialize:

```bash
pnpm install --frozen-lockfile
pnpm hooks:install
```

- `pnpm check` checks formal Skill packages and file formatting. It verifies that `skills/` and `skills-zh/` contain matching packages, that each directory name matches the `name` in `SKILL.md`, that both language versions match, that package-relative links and `skill://` targets resolve (including optional experimental packages), and that both READMEs list every formal package. It also checks that optional `keywords.yaml` files declare `keywords` as a list of nonblank strings.
- `pnpm docs:format` formats Markdown.
- `pnpm docs:lint` checks Markdown formatting.
- The pre-commit hook automatically formats staged files.

Repository instructions for Agents are in [AGENTS.md](./AGENTS.md).

## License

Original rstack content is available under the [MIT License](./LICENSE).

See [Third-party notices](./THIRD-PARTY-NOTICES.md) for the licenses and copyright notices that apply to third-party material.

When distributing a Skill separately, include the applicable copyright notices and full license texts with the files you distribute.

## Acknowledgments

rstack's Skills draw on material from [pstack](https://github.com/cursor/plugins/tree/main/pstack) and [matt's skills](https://github.com/mattpocock/skills).
