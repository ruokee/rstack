# Glossary

- **Agent Instructions (智能体指引)**: Content written for an Agent to read and follow. It shapes how the Agent interprets a task, makes decisions, or acts.
- **Context (上下文)**: The information the Agent can already see when it makes a decision, including the current request, instructions it has loaded, conversation history, and tool results.
- **Harness**: Everything around the model that turns it into an agent, including loop, tools, system prompt, context-window management, permissions, and hooks.
- **Trigger (触发)**: A condition that tells the Agent when it should load a set of instructions on its own.
- **Pointer (指针)**: A reference in the current context that tells the Agent where to find material it has yet to load and when to read it.
- **Structure (结构)**: The way a set of instructions organizes its content: how sections fit together within a file, what each file covers, and how the files refer to one another.
- **Steering (指导)**: Using instructions to influence how an Agent decides or acts in a given situation. An instruction might bring an overlooked approach to mind or guide the Agent back toward its goal.
- **Leading Word (引导词)**: A word or phrase that calls up a concept the model learned during pretraining so the Agent can use it to reason and act. For example, "vertical slice" guides the Agent to split work so that each piece delivers a complete user scenario on its own. Reusing the term wherever the concept applies brings the same reasoning to mind.
- **Pruning (修剪)**: Removing redundant content from instructions while preserving their effect on the Agent's behavior.
- **Audit (审计)**:
- **Bootstrap (自举)**: Starting with limited capabilities and using what each step makes possible to take the next, as when an existing compiler builds its own next version. In this Skill, it means applying the method a set of instructions teaches to the instructions themselves, or using it to review actual work produced by following them.
- **Skill (技能)**: A package of instructions that an Agent reads on demand to learn how to handle a particular kind of task. Its entry point is `SKILL.md`, and it may also include reference material, scripts, or other resources.
- **Custom Instructions (自定义指引)**: System prompts and user- or project-level `AGENTS.md` files. This also includes files such as `CLAUDE.md` and `REVIEW.md`.
- **Prompt (提示词)**: Text sent to an Agent to make a request or set out a task. A Prompt can be written for one task or saved as a template and filled in when used.
- **Hint (提示)**: A reminder that tells the Agent what to notice or what it might do next in the current situation. A host, custom Hook, extension, or project linter can provide a Hint. For example, when a linter reports a violation, its diagnostic message can suggest which project API to use instead.
- **Hook (钩子)**: A mechanism that lets a host run a predefined action when a specified event occurs. For example, after a tool call finishes, a Hook can check its result and give the Agent a Hint.
- **Tool Description (工具描述)**: The information a host supplies alongside a tool to tell the Agent what the tool does, when to use it, and which arguments to pass.
- **Playbook (行动指南)**: A guide to a repeatable workflow. It explains how activities fit together, when to take different branches, and how to tell when the work is complete.
