# 标点（可选）

本可选单元快速复习标点符号的用法。

## 逗号

编程语言对标的点有明确的规则。相比之下，英语中关于逗号的规则有些模糊。一个指导原则是：只要读者在句子中会自然停顿，就加一个逗号。对懂音乐的人来说，如果句号是全休止符（semibreve rest），那么逗号大概是二分休止符（minim rest）或四分休止符（crotchet rest）。换句话说，逗号对应的停顿比句号短。例如，如果你大声朗读下面这句话，可能会在 _just_ 一词前稍作停顿：

> C behaves as a mid-level language, just a couple of steps up in abstraction from assembly language.

有些情况_必须_使用逗号。例如，用逗号分隔下面这种嵌入式列表中的项目：

> Our company uses C++, Python, Java, and JavaScript.

你可能在想列表的最后一个逗号，也就是插在第 N-1 项和第 N 项之间的逗号。这个逗号称为**序列逗号**（serial comma）或**牛津逗号**（Oxford comma），颇有争议。我们建议加上这最后一个逗号，因为技术写作要求选择歧义最少的方案。不过，我们其实更倾向于把嵌入式列表改成项目符号列表，从而绕开这个争议。

在表达条件的句子中，把逗号放在条件与结果之间。例如，下面两句话的逗号位置都正确：

> If the program runs slowly, try the `--perf` flag.
>
> If the program runs slowly, then try the `--perf` flag.

也可以用一对逗号夹入一个简短的定义或题外话，如下例：

> Python, an easy-to-use language, has gained significant momentum in recent years.

最后，避免用逗号把两个独立的想法粘在一起。例如，下面句子中的逗号犯了名为**逗号拼接**（comma splice）的标点重罪：

不推荐

> Samantha is a wonderful coder, she writes abundant tests.

用句号而不是逗号分隔两个独立的想法。例如：

推荐

> Samantha is a wonderful coder. She writes abundant tests.

### 练习

在下面这段文字的适当位置添加逗号：

> Protocol Buffers sometimes known as protobufs are our team's main structured data format. Use Protocol Buffers to represent store and transfer structured data. Unlike XML Protocol Buffers are compiled. Consequently clients transmit Protocol Buffers efficiently which has led to rapid adoption.

提示：大声朗读这段文字，在每个听到短暂停顿的地方加上逗号。

#### 点击图标查看答案。

一种可能的解答如下：

> Protocol Buffers **,** sometimes known as protobufs **,** are our team's main structured data format. Use Protocol Buffers to represent **,** store **,** and transfer structured data. Unlike XML **,** Protocol Buffers are compiled. Consequently **,** clients transmit Protocol Buffers efficiently **,** which has led to rapid adoption.

## 分号

句号分隔不同的想法；分号连接高度相关的想法。例如，注意下面这句话中的分号如何连接第一个和第二个想法：

推荐

> Rerun Frambus after updating your configuration file; don't rerun Frambus after updating existing source code.

使用分号前，先问自己：如果把分号两边的想法互换位置，句子是否仍然讲得通？例如，把前面的例子反过来，仍然能得到一个_有效_的句子：

> Don't rerun Frambus after updating existing source code; rerun Frambus after updating your configuration file.

分号前后的想法各自都必须是语法完整的句子。例如，下面这句中的分号是_不正确的_，因为分号后面的内容缺少主语和谓语，不能独立成句：

不推荐

> Rerun Frambus after updating your configuration file; not after updating existing source code.

推荐

> Rerun Frambus after updating your configuration file, not after updating existing source code.

分隔嵌入式列表中的项目时，几乎总是应该用逗号，而不是分号。例如，下面这种使用分号的方式是_不正确的_：

不推荐

> Style guides are bigger than the moon; more essential than oxygen; and completely inscrutable.

如本课前面所述，技术写作通常更青睐项目符号列表，而不是嵌入式列表。不过，如果你确实更喜欢嵌入式列表，就用逗号而不是分号分隔项目，如下例：

推荐

> Style guides are bigger than the moon, more essential than oxygen, and completely inscrutable.

很多句子会在分号后紧跟一个过渡词或过渡短语。这种情况下，在过渡词后加逗号。注意下面两个例子中过渡词后的逗号：

> Frambus provides no official open source package for string manipulation; however **,** subsets of string manipulation packages are available from other open source projects.

> Even seemingly trivial code changes can cause bugs; therefore **,** write abundant unit tests.

### 练习

下面哪些句号或逗号可以替换成分号？

1. Python is a popular programming language. The C language was developed long before Python.
2. Model learning for a low value of X appears in the top illustration. Model learning for a high value of X appears in the bottom illustration.
3. I'm thankful for my large monitor, powerful CPU, and blazing bandwidth.

#### 点击图标查看答案。

1. 不能把第 1 句的句号改成分号，因为这两句只是略微相关。
2. 可以把第 2 句的句号改成分号，因为这两句高度相关。
3. 不能把第 3 句的逗号改成分号。用逗号分隔嵌入式列表中的项目。

## 冒号

在技术写作中，用冒号提醒读者后面将出现列表或表格。换句话说，[引导列表或表格的句子](./lists-and-tables.md)应以冒号结尾。在下面的例子中，注意引导列表的句子末尾的冒号：

> Consider the following important programming languages:
>
> - Python
> - Java
> - C++

技术写作更青睐项目符号列表或编号列表，而不是嵌入式列表。不过，你也可以用冒号引出嵌入式列表，如下例：

> Consider the following important programming languages: Python, Java, and C++.

并非所有嵌入式列表都需要冒号。例如：

> My three favorite programming languages are Python, Java, and anything other than C++.

## 括号

用括号容纳次要观点和题外话。括号告诉读者其中的文字并不关键。由于括号里的文字不关键，一些编辑认为值得放进括号的文字就不值得留在文档里。折中办法是：技术写作中尽量少用括号。

关于句号和括号的规则并不总是清楚。标准规则如下：

- 如果一对括号包含整个句子，句号放在右括号内。
- 如果一对括号位于句子末尾，但并未包含整个句子，句号放在右括号外。

例如：

> (Incidentally, Protocol Buffers make great birthday gifts.)
>
> Binary mode relies on the more compact native form (described later in this document).
