# Skill

A **Skill** packages a method for handling a class of tasks as a set of instructions that can be invoked on its own. The user can ask for a Skill by name, or the Agent can load it when it recognizes a task the Skill covers.

## Discovering Skills

The Agent uses the `name` and `description` listed by the Harness to decide which Skill fits the task. Once it selects a Skill, it reads the body of `SKILL.md` and loads other files from the package as needed.

The entry file, `SKILL.md`, starts with YAML frontmatter followed by a Markdown body. The required fields are `name`, which matches the Skill's directory name, and `description`, which states when to use the Skill. The optional `metadata` field holds string key-value pairs for details such as the version. For example, `feature-map/SKILL.md` might start like this:

```yaml
---
name: feature-map
description: Use when creating or updating a project feature map that connects user-visible behavior to implementation entry points.
metadata:
  version: "1.0"
---
```

Write the `description` around the condition that distinguishes similar requests. For `feature-map`, the distinction is whether the user wants to create or update the map, or just consult it. "Add the implementation entry point for the new feature to the map" calls for the Skill. "Find the entry point for export in the map" only calls for reading the map. To calibrate the description, try both requests without naming the Skill and observe what the Agent selects.

Choose the invocation mode according to who should decide when to use the Skill. For automatic selection, have the Harness list the Skill where the Agent can see it. To leave the decision to the user, set `disable-model-invocation: true` in the YAML frontmatter of `SKILL.md` in Harnesses that support it, such as [Claude Code](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill) and OMP. [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills#optional-metadata) keeps its invocation policy in `agents/openai.yaml` inside the Skill directory. Set `allow_implicit_invocation: false` under `policy` to turn off implicit invocation while keeping explicit invocation available. In either mode, write `description` in terms of when to use the Skill so the Agent can match a task or the user can choose it.

For manual invocation, write that condition in language suitable for the person choosing the Skill. Keep the invocation command and the `disable-model-invocation` flag in their respective interfaces. Do not repeat either one in `description`.

Automatic discovery and reading a Skill by name are separate capabilities. A Harness can hide a Skill from the default discovery list and still allow it to be read by name. When writing a Pointer to another Skill, use an entry point the target Harness supports.

## Writing the Body

The body of `SKILL.md` teaches the method the Agent needs after selecting the Skill. For a feature map, explain how to trace a user-visible operation to its implementation entry point and how to check that the two correspond. Organize the body using the Hierarchy, Splitting, Pointer, and Leading Word guidance in the [main guide](../SKILL.md).

Check whether the Agent selects the Skill and whether it can carry out the task after reading it. Give the Agent a request that calls for updating a feature map and observe whether it reaches the mapping instructions through the intended entry point. Then pick a feature from the updated map and check whether the listed entry point implements that operation. This helps distinguish a `description` that needs revising from a mapping method that needs correcting.

## Token Budget

Keep `name` and `description` concise. Aim for no more than 100 tokens combined, counted with the target model's tokenizer.

The Agent loads the entire body of `SKILL.md` when it selects the Skill. Aim for no more than 4,000 tokens and 500 lines. Line count is a rough guide to length; check the token count separately when long paragraphs have few line breaks. As the body approaches the budget, move details used by only one branch to a reference page. Keep the conditions for choosing the branch in the body.

## Directory Structure

The only required file in a Skill directory is `SKILL.md`. Organize other files by purpose. A feature mapping Skill might use this layout:

```text
feature-map/
├── SKILL.md                    # Skill entry point
├── references/map-format.md    # Format guide to consult as needed
├── scripts/check-links.py      # Script for checking links in the map
└── assets/map-template.md      # Template for generating a map
```

`references/`, `scripts/`, and `assets/` are optional directory conventions. Reference material can also live at the package root or in directories organized by topic, such as `guides/`. What matters is that the Agent can find the material from `SKILL.md` and use its actual path to read or run it when needed.

## File References

When referring to a file in the package from `SKILL.md`, use a [Pointer](../SKILL.md#pointer) to say when to read it and a Markdown link relative to `SKILL.md` to say where. For example, `When checking the map format, read the [format guide](./references/map-format.md).` Moving the installed Skill preserves that relative path.

Refer to another Skill by name. For a particular file, also give its path relative to the root of the target Skill. For example, "When checking the map format, read `references/map-format.md` in the `feature-map` Skill." The Agent can locate `feature-map` first and then find the file from its entry point. A path such as `../feature-map/` depends on the relative positions of the two Skill directories, which can change with the installation layout. List any Skill the task requires as a dependency. If it is missing, identify the step that needs it before work can proceed.

Environments that support Skill URIs can use `skill://feature-map/references/map-format.md` directly. OMP supports this form, and the [MCP Skills extension](https://skills.extensions.modelcontextprotocol.io/specification/beta/skills#resource-mapping) also uses `skill://` to address Skill resources served over MCP. Whether the URI opens directly depends on how the Harness resolves it. For instructions intended for multiple Harnesses, the Skill name and package-relative path still identify the material to find.

## Skill Groups

A **Skill Group** is a set of Skills organized around how they work together. Each Skill has its own `SKILL.md` and conditions for use. The same Skill can take part in different groups, and a task may need just one Skill from a group.

### Dividing Responsibilities

If the user sometimes needs just one method, consider making it a Skill in its own right. For example, a user might want verified research findings, or they might already have the material and just need an article. A research Skill teaches the Agent to gather and assess evidence; a writing Skill teaches it to organize the material for readers. A request for an article based on research gives the two Skills a reason to work together. If the distinction is between optional steps within one method, branches in a single Skill usually suffice.

### Choosing Entry Points

Choose entry points for a Skill Group based on how the user asks for the work. A writing Skill's own Trigger can handle "Turn these verified findings into an article." If the user often leaves it to the Agent to decide how to approach the whole job, a shared entry point can help it choose which Skills to use. For "Write a report from these materials," start with research if key claims still need sources; go straight to writing if the material is sufficient. Explain that choice at the shared entry point and keep each method in the Skill that teaches it.

### Connecting Activities

When Skills hand work off in stages, each stage should produce something the next can use directly. Research handed to a writing Skill should preserve the findings, the evidence behind them, and any points still in dispute. Otherwise, the writer has to check again which claims it can present as facts. If the workflow recurs, use a Playbook to specify when to hand off the work and which gaps warrant a return to research.

One Skill can also draw on another Skill's method at a particular step. The [author of Superpowers](https://blog.fsck.com/2025/10/09/superpowers/) describes an Agent using a test-driven development Skill while creating Skills: it asks subagents to carry out tasks under pressure and revises the instructions based on their performance. In a group like this, indicate when to use the testing Skill at the point where the method is needed. Keep the method itself in the Skill that teaches it.

To assess a Skill Group, examine the result the Skills produce together. A well-organized report might present a disputed claim as settled fact. Trace the claim back to the research that was handed over. If that material preserved the disagreement, review how the writing Skill used it. If only the conclusion survived the handoff, revise what gets passed to the next Skill.
