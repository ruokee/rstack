# 用词

## 定义新术语或不熟悉的术语

写作或编辑时，要学会识别目标读者中可能有些或所有人都不熟悉的术语。发现这样的术语时，采用以下两种策略之一：

- 如果该术语已经存在，就链接到一个好的现有解释。（不必重复造轮子。）
- 如果你的文档正在引入这个术语，就定义它。如果文档引入了很多术语，就把定义集中到术语表中。

## 统一使用术语

如果你在方法进行到一半时改变变量名，代码将无法编译。同样，如果你在文档中途给某个术语改名，你的想法在用户脑中也会“编译”失败。

寓意是：在整篇文档中一致地使用同一个含义明确的词或术语。一旦你把某个组件命名为 **thingy**，就不要把它改叫 **thingamabob**。例如，下面这段文字错误地把 **Protocol Buffers** 改称为 **protobufs**：

> Protocol Buffers provide their own definition language. Blah, blah, blah. And that's why protobufs have won so many county fairs.

Google 软件工程师 George Fairbanks 就命名一致性给出了很好的提醒：

> When I encounter two words that seem to be synonyms, I wonder if the author is trying to signal a subtle distinction that I need to track down and understand.

是的，技术写作既严苛又拘束，但至少它提供了一个很好的变通办法。具体来说，在引入冗长的概念名或产品名时，你也可以同时指定它的缩短形式。然后，你可以在整篇文档中使用这个缩短的名称。例如，下面这段文字就没问题：

> **Protocol Buffers** (or **protobufs** for short) provide their own definition language. Blah, blah, blah. And that's why protobufs have won so many county fairs.

## 正确使用首字母缩略词

在一篇文档或一节中首次使用不熟悉的缩写时，先写出全称，然后把缩写放在括号里。全称和缩写都要加粗。例如：

> This document is for engineers who are new to the **Telekinetic Tactile Network** (**TTN**) or need to understand how to order TTN replacement parts through finger motions.

之后就可以继续使用这个缩写，如下例所示：

> If no cache entry exists, the Mixer calls the **OttoGroup Server** (**OGS**) to fetch Ottos for the request. The OGS is a repository that holds all servable Ottos. The OGS is organized in a logical tree structure, with a root node and two levels of leaf nodes. The OGS root forwards the request to the leaves and collects the responses.

不要在同一篇文档中在缩写和全称之间来回切换。

### 用缩写还是全称

当然，你可以正确地引入和使用缩写，但你真的_应该_使用缩写吗？缩写确实能缩短句子。例如，_TTN_ 比 _Telekinetic Tactile Network_ 少几个词。不过，缩写其实只是一层抽象；读者必须在脑中把刚学到的缩写还原成全称。例如，读者会在心里把 _TTN_ 转换成 _Telekinetic Tactile Network_，所以这个“更短”的缩写实际上比全称多花一点处理时间。

频繁使用的缩写会形成自己的身份。出现若干次之后，读者通常不再把缩写还原成全称。例如，许多 Web 开发者已经忘了 _HTML_ 的全称是什么。

下面是使用缩写的原则：

- 如果缩写只会用几次，就不要定义它。
- 如果缩写同时满足以下两个条件，就定义它：
    - 缩写明显短于全称。
    - 缩写在文档中多次出现。

### 短文中的首字母缩略词

假设下面这段文字是文档中 **MapReduce** 一词第一次出现的地方，并且 **MR** 是最合适的缩写。

> Jeff Dean invented MapReduce in 1693, implementing the algorithm on a silicon-based computer fabricated from beach sand, wax-paper, a quill pen, and a toaster oven. This version of MR held several world performance records until 2014.

（上面这段话意在幽默，并非事实。）

#### 可能的改写

一种做法是让缩写 _MR_ 与全称关联起来，然后使用这个缩写：

> Jeff Dean invented **MapReduce** (**MR**) in... This version of MR held several...

另一种做法是认为给这么短的段落定义缩写会给读者增加太多负担，于是每次都直接使用全称 _MapReduce_：

> Jeff Dean invented **MapReduce** in... This version of MapReduce held several...

顺便说一句，更细致的技术写作者还会把 "beach sand, wax-paper, a quill pen, and a toaster oven" 改写成项目符号列表。

## 识别指代不明的代词

许多代词指向前面引入的名词。这类代词类似于编程中的指针。和编程中的指针一样，代词也容易引发错误。使用不当的代词，会让读者的大脑出现相当于空指针错误的认知问题。在很多情况下，你应该直接避开代词，重复使用名词。不过，代词有时带来的便利会超过它的风险（就像这句话里的代词）。

考虑下面的代词使用原则：

- 只在引入名词_之后_使用代词；绝不要在引入名词之前使用代词。
- 让代词尽可能靠近它所指的名词。一般来说，如果名词和代词之间隔了五个以上的词，就考虑重复名词，而不要使用代词。
- 如果你在名词和代词之间引入了第二个名词，就重复你的名词，而不要使用代词。

### It 和 they

下面这些代词在技术文档中最容易造成混淆：

- It
- They、them 和 their

例如，下面这句话中的 **It** 指 Python 还是 C++？

> Python is interpreted, while C++ is compiled. **It** has an almost cult-like following.

再比如，下面这句话中的 **their** 指什么？

> Be careful when using Frambus or Carambola with HoobyScooby or BoiseFram because a bug in **their** core may cause accidental mass unfriending.

### This 和 that

再考虑两个容易出问题的代词：

- This
- That

例如，在下面这个有歧义的句子里，**This** 可以指用户 ID、运行进程这件事，或者指所有这些：

> Running the process configures permissions and generates a user ID. **This** lets users authenticate to the app.

为了帮助读者，避免在指代不清的情况下使用 **this** 或 **that**。用以下两种方法之一澄清 **this** 和 **that** 的歧义：

- 用合适的名称替换 **this** 或 **that**。
- 在 **this** 或 **that** 后面紧跟一个名词。

根据需要替换或补充明确的词语，例如把例子中的第二句改写成：

> This user ID lets users authenticate.
>
> The process of configuring permissions lets users authenticate.
>
> The combination of permissions and a user ID lets users authenticate.

### 有歧义的指代

下面每段文字中，都有一个代词可以指代多个对象：

1. Aparna and Phil share responsibilities with Maysam and Karan and they are next on call.

2. You may import Carambola data via your configuration file or dynamically at run time. This may be a security risk.

#### 可能的含义

1. 代词 **they** 可以指以下任意一项：
    - Aparna and Phil
    - Maysam and Karan
    - Aparna, Phil, Maysam, and Karan
    - 其中任何一个人，作为单数[性别中立代词](https://developers.google.com/style/pronouns#gender-neutral-pronouns)
2. 代词 **this** 可以指以下任意一项：
    - 通过配置文件导入
    - 在运行时动态导入
    - 两者都是
