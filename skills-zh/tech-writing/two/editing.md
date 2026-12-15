# 自我编辑

初稿很少能直接发布。把空白页变成初稿往往是最难的一步；打磨初稿需要时间，通常还不止一遍。

下面的方法能帮助草稿传达读者需要的信息。可以只用其中一种，也可以全部用上，再建立适合这份文档的审阅流程。

## 采用风格指南

公司、组织以及大型开源项目通常会为文档采用现成的风格指南，或自行编写一套。在 [Google Developers](https://developers.google.com/) 站点上，许多文档项目都遵循 [Google 开发者文档风格指南](https://developers.google.com/style)。如果你以前从未使用过风格指南，初看这份指南可能会觉得有点望而生畏，因为它对语法、标点、格式以及记录计算机界面等主题给出了详细指导。你可以先从[风格指南要点](https://developers.google.com/style/highlights)入手。

> **注意：** 对于较小的项目，例如团队文档或小型开源项目，可能只需要这些要点就够了。

要点中列出的一些准则在"技术写作一"中已有介绍。你可能对以下方法还有印象：

- 使用[主动语态](../one/active-voice.md)，让读者清楚是谁在执行动作。
- 把按顺序执行的步骤排成[编号列表](../one/lists-and-tables.md)。
- 其他大多数列表使用项目符号列表。

要点还介绍了许多编写技术文档时有用的其他方法，例如：

- [使用第二人称](https://developers.google.com/style/person)写作，用 "you" 指代读者，而不是 "we"。
- 把[条件放在指令之前](https://developers.google.com/style/sentence-structure)，而不是之后。
- 把[与代码有关的文字排成代码字体](https://developers.google.com/style/code-in-text)。

## 从读者角度思考

你的读者是谁？退后一步，试着从他们的视角读一遍草稿。确保文档目的清晰，并为读者可能不熟悉的术语或概念给出定义。

为读者勾勒一个用户画像会很有帮助。画像可以包含以下任意属性：

- 角色，例如_系统工程师_或_QA 测试员_。
- 最终目标，例如_恢复数据库_。
- 关于画像及其知识、经验的一组假设。例如，你可以假设该画像：
    - 熟悉 Python。
    - 运行 Linux 操作系统。
    - 能够按命令行说明操作。

然后可以带着这个画像审阅草稿。把你所做的假设告诉读者通常会特别有用。还可以提供资源链接，方便读者在需要复习某个主题时进一步学习。

注意，过度依赖一个（或两个）画像，可能会让文档的针对性过窄，对大多数读者失去用处。

检查自己对读者角色和已有知识的假设时，参见[明确读者](../one/audience.md#明确读者)。

## 大声朗读

写作风格会因场合不同而疏远读者、吸引读者，甚至让读者感到乏味。文档应采用什么风格，在一定程度上取决于读者。例如，一个以招募志愿者为目标的新开源项目，其贡献指南可以采用更轻松、更口语化的风格；而商业企业应用的开发者指南则可以采用更正式的风格。

要检查文字是否口语化，可以大声读出来。留意别扭的措辞、过长的句子，以及其他读起来不自然的地方。也可以考虑用[屏幕阅读器](https://en.wikipedia.org/wiki/Screen_reader)把内容朗读出来。

如需了解如何调整写作风格以适应读者，参见[风格与作者语气](https://developers.google.com/style/tone)。

## 稍后再回看

写完初稿（或第二稿、第三稿）后，先把它放在一边。过一小时（或两三小时）再回来，试着用全新的眼光读一遍。你几乎总能发现可以改进的地方。

## 变换环境

有些作者喜欢把文档打印出来，拿着红铅笔审阅纸质稿。审阅自己的作品时换个环境，有助于发现可以改进的地方。这个经典技巧的现代版做法是：把草稿复制到另一个文档中，然后更改字体、字号和颜色。

## 找一位同行编辑

工程师需要同行评审代码，作者同样需要编辑为文档提供反馈。请人审阅你的文档，并给出具体、有建设性的意见。同行编辑不必是你文档技术主题的领域专家，但需要熟悉你所遵循的风格指南。

## 修改草稿

下面这段英文是反面示例。

> Determine whether or not you can simplify your document through the use of terminology that is equivalent but relatively shorter in length and therefore more easily comprehensible by your audience. It's important to make sure your document is edited before it is seen by your audience, which might include people that are less or more familiar with the matter covered by your document. The first thing you need is a rough draft. Some things that can help make your document easier to read are making sure you have links to background information, and also checking for active voice instead of passive voice. If you have long sentences you can consider shortening them or implementing the use of a list to make the information easier to scan.

### 可能的修改

为帮助读者理解文档，可以应用以下基本编辑原则：

- 使用主动语态，避免被动语态。
- 考虑使用意思相同但更简单的词。
- 加入指向背景信息的链接。
- 把长句拆成短句或列表。
