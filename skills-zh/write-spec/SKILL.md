---
name: write-spec
description: 起草或修订任务 Spec，或需要把讨论结果写下来交给他人实施和验收时使用。
metadata:
  version: "1.0.5"
---

# 编写任务 Spec

写明 Builder 据以实施、Evaluator 据以验收的任务约定。Spec 是他们查阅本任务全部 Plan 材料的统一入口。只要求比较方案时，继续讨论。要求按定稿实施时，直接进入 Execute。

## 达成共识

从用户的请求出发，明确要改变什么、哪些行为应当保留，以及怎样验收。已有 Spec、讨论记录或其他规划材料时，沿用已确认的决定和更正。根据写这份 Spec 时遇到的问题选用方法：

- 用户需要先理解某个概念时，用 [teach](../teach/SKILL.md) 解释。几种选择会产生不同结果时，用 [thinking-method](../thinking-method/SKILL.md) 的 [discuss 分支](../thinking-method/references/discuss.md) 和用户讨论具体差异。
- 决定依赖外部事实时，用 [research](../research/SKILL.md) 核实依据；故障原因会影响方案时，用 [diagnose](../diagnose/SKILL.md) 查明原因。
- 用 [domain-driven-design](../domain-driven-design/SKILL.md) 澄清领域术语和业务规则，用 [system-architecture](../system-architecture/SKILL.md) 确定系统边界和职责。
- 用 [code-design](../code-design/SKILL.md) 推敲接口和代码结构，用 [type-driven-design](../type-driven-design/SKILL.md) 区分类型表达的状态和约束。
- 需要观察实际效果才能选择方案时，用 [prototype](../prototype/SKILL.md) 比较。编排实施单元及其依赖时，读取 [plan-task](../plan-task/SKILL.md)。

把谈妥的决定和适用条件写在对应的设计、实施单元或验收项里。只在会话中谈过的决定也要写下来。区分已采纳的决定和备选方案，写清观察结果成立的条件。简单任务可以用一份 Spec 写全；已有完整的设计稿或实施方案时，从相应章节链接到原文。

## 起草 Spec

起草前先读取本包的 [Spec 模板](./spec_template.md)，按模板的语言、章节顺序、字段和省略规则填写。新建时优先使用用户指定的文件名，其次采用项目约定；两者都未指定时，使用 `spec.md`。修订已有 Spec 时，沿用原路径、文件名及大小写。

在 `Implementation Plan` 中，单一改动用一个具名单元即可。写明 Builder 从哪里开始、交付什么结果、由谁接手，并引用 `User Journeys` 中对应的具名旅程或 `Verification` 中的具体验证项。修订计划时沿用已有单元标识。

## 交接前自检

先用原材料核对草稿是否遗漏决定、更正或适用条件。再从 Spec 出发，以接手者的身份查找：Builder 能否找到各单元的实施约束？Evaluator 能否区分预期结果和一种看似合理的错误结果？例如，从默认视图隐藏归档笔记和删除笔记，在该视图里看起来相同。若约定保留笔记，归档中应仍能打开原记录。

检查成稿中的标题。一级标题和正文使用用户要求的语言。每个二级、三级标题都用英文，包括 `UJ` 和 `U01` 等单元标识后面填写的名称。

仍有影响交付的取舍时，把已定部分保存为 `Draft`，写明待决事项及其影响的行为或验收项，交回规划者或用户决定。约定明确且通过交接自检时，保存为 `Ready`。修订后仍满足这些条件的 Spec 保持 `Ready`。

交付时给出保存路径和状态。可以交接时，指出 Builder 从哪个单元开始。实施依本次请求的授权。

## 修订约定

Execute 和 Verify 期间保持 Spec 定稿。实现偏离约定时，Evaluator 将差异和判定写入验证记录，Builder 修复实现，将进度及修复写入执行记录。

修订同一份 Spec 时，逐项核对作出新决定之前该事项是否已有定论。首次解决待决问题，只更新正文和对应的验收项，即使文档因此转为 `Ready` 也一样。早期草稿中的提议只有在当时已被采纳时才算原约定。

只有改变已定事项才新增 `Revision History` 条目。更新受影响的章节，记下被替换的约定和新决定，按顺序保留原有条目。按新约定复查交接内容。
