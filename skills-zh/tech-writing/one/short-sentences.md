# 短句

软件工程师通常尽量减少代码行数，原因如下：

- 较短的代码通常更容易让别人阅读。
- 较短的代码通常比更长的代码更容易维护。
- 多出来的代码行会引入额外的故障点。

事实上，同样的规律也适用于技术写作：

- 较短的文档比更长的文档读起来更快。
- 较短的文档通常比更长的文档更容易维护。
- 多出来的文档内容会引入额外的故障点。

找出最简洁的文档实现方式需要花时间，但最终是值得的。短句比长句更有力，也通常更容易理解。

## 每句只表达一个意思

让每个句子只聚焦一个意思、想法或概念。正如程序中的每条语句只执行一项任务，句子也应该只表达一个意思。例如，下面这个很长的句子包含多个想法：

> The late 1950s was a key era for programming languages because IBM introduced Fortran in 1957 and John McCarthy introduced Lisp the following year, which gave programmers both an iterative way of solving problems and a recursive way.

把这个长句拆成一连串只含一个意思的句子，得到：

> The late 1950s was a key era for programming languages. IBM introduced Fortran in 1957. John McCarthy invented Lisp the following year. Consequently, by the late 1950s, programmers could solve problems iteratively or recursively.

### 拆分长句

下面的句子包含几个想法。改写可以用几个较短的句子保留相同的内容。

> In bash, use the if, then, and fi statements to implement a simple conditional branching block in which the if statement evaluates an expression, the then statement introduces a block of statements to run when the if expression is true, and the fi statement marks the end of the conditional branching block.

#### 可能的改写

In bash, use an `if`, `then`, and `fi` statement to implement a simple conditional branching block. The `if` statement evaluates an expression. The `then` statement introduces a block of statements to run when the `if` expression is true. The `fi` statement marks the end of the conditional branching block.

（改写后的段落仍然不算清楚，但比原句好读得多。）

## 把一些长句改写成列表

许多冗长的技术句子里面，都藏着一份渴望挣脱束缚的清单。例如，看看下面这句话：

> To alter the usual flow of a loop, you may use either a **break** statement (which hops you out of the current loop) or a **continue** statement (which skips past the remainder of the current iteration of the current loop).

当你在长句中看到连词 **or** 时，可以考虑把这个句子改写成项目符号列表。当长句中嵌着一组条目或任务时，可以考虑把它改写成项目符号列表或编号列表。例如，上面的例子包含连词 **or**，所以我们把这个长句改写成下面的项目符号列表：

To alter the usual flow of a loop, call one of the following statements:

- `break`, which hops you out of the current loop.
- `continue`, which skips past the remainder of the current iteration of the current loop.

### 把句子改写成列表

下面的句子可以通过把部分信息转成列表来缩短：

1. To get started with the Frambus app, you must first find the app at a suitable store, pay for it using a valid credit or debit card, download it, configure it by assigning a value for the `Foo` variable in the `/etc/Frambus` file, and then run it by saying the magic word twice.
2. KornShell was invented by David Korn in 1983, then a computer scientist at Bell Labs, as a superset of features, enhancements, and improvements over the Bourne Shell (which it was backwards compatible with), which was invented by Stephen Bourne in 1977 who was also a computer scientist at Bell Labs.

#### 可能的答案

##### 句子 1

Take the following steps to get started with the Frambus app:

1. Find the app at a suitable store.
2. Pay for the app using a valid credit or debit card.
3. Download the app.
4. Configure the app by assigning a value for the Foo variable in the /etc/Frambus file.
5. Run the app by saying the magic word twice.

##### 句子 2

The following two Bell Labs computer scientists invented popular shells:

- Stephen Bourne invented the Bourne Shell in 1977.
- David Korn invented the KornShell in 1983.

The KornShell is a backwards-compatible superset of the Bourne Shell, containing many improvements over the older shell.

## 删除或减少多余的词

许多句子含有废话，就像文字垃圾食品，占用篇幅却不给读者营养。例如，看看你能否找出下面这句话中不必要的词：

> An input value greater than 100 causes the triggering of logging.

用短得多的动词 **triggers** 替换 **causes the triggering of**，句子就变短了：

> An input value greater than 100 triggers logging.

多加练习，你就能发现多余的词，并在删除或精简它们时感到莫大的快乐。例如，看看下面这句话：

> This design document provides a detailed description of Project Frambus.

短语 **provides a detailed description of** 可以精简为动词 **describes**（或动词 **details**），因此句子可以改成：

> This design document describes Project Frambus.

下面的表格给出了几个常见啰唆短语的替换建议：

| 啰唆 | 简洁 |
| --- | --- |
| at this point in time | now |
| determine the location of | find |
| is able to | can |

### 删除多余的词

下面的句子含有多余的词：

1. In spite of the fact that Arnold writes buggy code, he writes error-free documentation.
2. Changing the sentence from passive voice to active voice enhances the clarification of the key points.
3. Determine whether Rikona is able to write code in COBOL.
4. Frambus causes the production of bugs, which will be chronicled in logs by the LogGenerator method.

#### 可能的答案

下面是一些可能的改法：

1. Although Arnold writes buggy code, he writes error-free documentation. **另一种答案：** Arnold writes buggy code. However, he writes error-free documentation.
2. Changing the sentence from passive voice to active voice clarifies the key points.
3. Determine whether Rikona can code in COBOL.
4. Frambus produces bugs, which the LogGenerator method logs.

## 减少从句（可选内容）

**分句**是句子中一个独立的逻辑片段，包含施动者和动作。每个句子都包含以下成分：

- 一个主句
- 零个或多个从句

从句修饰主句中的意思。顾名思义，从句没有主句重要。例如，看看下面这句话：

> Python is an interpreted programming language, which was invented in 1991.
>
> - 主句：Python is an interpreted programming language
> - 从句：which was invented in 1991

通常可以通过引导词识别从句。下面的列表（远非全部）列出了一些常见的从句引导词：

- which
- that
- because
- whose
- until
- unless
- since

有些从句前面有逗号，有些没有。例如，下面句子中高亮显示的从句以单词 **because** 开头，里面没有逗号：

> I prefer to code in C++ **because I like strong data typing**.

编辑时，仔细检查从句。记住“`one sentence = one idea`（一句一个意思）”这条[单一职责原则](https://en.wikipedia.org/wiki/Single-responsibility_principle)。句中的从句是在_延伸_这一个意思，还是_岔开_到另一个意思？如果是后者，可以考虑把有问题的从句拆成独立的句子。

### 判断从句的作用

下面每个句子都至少包含一个从句。评估会说明该从句是延伸了主句的意思，还是岔开到了另一个意思。

1. Python is an interpreted language, which means that the language can execute source code directly.
2. Bash is a modern shell scripting language that takes many of its features from KornShell 88, which was developed at Bell Labs.
3. Lisp is a programming language that relies on Polish prefix notation, which is one of the systems invented by the Polish logician Jan Łukasiewicz.
4. I don't want to say that Fortran is old, but only radiocarbon dating can determine its true age.

#### 评估

1. Python is an interpreted language, which means that the language can execute source code directly. **这句话中的从句延伸了主句的意思，因此原句可以保留。**
2. Bash is a modern shell scripting language that takes many of its features from KornShell 88, which was developed at Bell Labs. **第一个从句延伸了主句的意思，但第二个从句转向了另一个方向。把这个句子拆成两句。**
3. Lisp is a programming language that relies on Polish prefix notation, which is one of the systems invented by the Polish logician Jan Łukasiewicz. **第一个从句显然对句子至关重要，但第二个从句把读者带得离主句太远了。把这个句子拆成两句。**
4. I don't want to say that Fortran is old, but only radiocarbon dating can determine its true age. **这个从句对句子至关重要，因此原句可以保留。**

## 区分 that 和 which

**That** 和 **which** 都引导从句。它们有什么区别？在某些国家，这两个词几乎可以互换。不过，来自美国的警觉读者难免会生气地宣布，你又一次把这两个词搞混了。

在美国，把 **which** 留给非必要的从句，用 **that** 引导句子离不开的、必不可少的从句。例如，下面这句话的关键信息是 Python 是一门解释型语言；去掉 _Guido van Rossum invented_，句子仍然成立：

> Python is an interpreted language, **which** Guido van Rossum invented.

相比之下，下面这句话不能缺少 _don't involve linear algebra_：

> Fortran is perfect for mathematical calculations **that** don't involve linear algebra.

如果你大声读出一个句子，在从句之前听得出停顿，就用 **which**。如果听不出停顿，就用 **that**。回头读读前面两个例句，第一句里你听到停顿了吗？

在 **which** 前加逗号；在 **that** 前不要加逗号。
