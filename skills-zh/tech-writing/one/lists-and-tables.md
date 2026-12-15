# 列表与表格

好的列表能把技术内容的混乱变得有条理。技术读者通常喜欢列表。因此，写作时应寻找机会把散文式段落转为列表。

## 选择正确的列表类型

技术写作中最常见的列表类型有：

- 项目符号列表
- 编号列表
- 嵌入式列表

_无序_项目使用**项目符号列表**；_有序_项目使用**编号列表**。换句话说：

- 重新排列_项目符号_列表中的项目，列表含义不变。
- 重新排列_编号_列表中的项目，列表含义_会改变_。

例如，下面做成项目符号列表，是因为重新排列各项目不会改变列表含义：

> Bash 提供以下字符串处理机制：
>
> - 从字符串开头删除子串
> - 将整个文件读入一个字符串变量

相比之下，下面的列表必须是编号列表，因为重新排列各项目会改变列表含义：

> 按以下步骤重新配置服务器：
>
> 1. 停止服务器。
> 2. 编辑配置文件。
> 3. 重启服务器。

**嵌入式列表**（有时也称**行内列表**，run-in list）把项目塞进一个句子里。例如，下面这句话包含一个含四个项目的嵌入式列表。

> llamacatcher API 让调用方能够创建和查询大羊驼（llamas）、分析羊驼（alpacas）、删除小羊驼（vicunas），并追踪单峰驼（dromedaries）。

一般来说，嵌入式列表不适合呈现技术信息。尽量把嵌入式列表改成项目符号列表或编号列表。例如，应把上面含嵌入式列表的句子改成下面这段：

> llamacatcher API 让调用方能够执行以下操作：
>
> - 创建和查询大羊驼。
> - 分析羊驼。
> - 删除小羊驼。
> - 追踪单峰驼。

### 混用的有序和无序任务

下面这段话描述了上班时和下班后的任务：

> 今天上班时，我得编写三个单元测试、写一份设计文档，并审阅 Janet 最新的文档。下班后，我得不用水洗车，然后不用毛巾把车擦干。

每个列表都需要一句引导语。

#### 可能的答案

一种可能的答案如下：

> 今天上班时，我必须做以下事情：
>
> - 编写三个单元测试。
> - 写一份设计文档。
> - 审阅 Janet 最新的文档。
>
> 下班后，我必须做以下事情：
>
> 1. 不用水洗车。
> 2. 不用毛巾把车擦干。

另一种答案如下：

> 今天我必须完成以下任务：
>
> - 上班时：
>     - 编写三个单元测试。
>     - 写一份设计文档。
>     - 审阅 Janet 最新的文档。
> - 下班后：
>     1. 不用水洗车。
>     2. 不用毛巾把车擦干。

## 保持列表项目平行

有效列表和有缺陷列表的区别是什么？有效列表是平行的，有缺陷列表往往不平行。**平行**列表中所有项目看起来都“属于”一起。也就是说，平行列表的所有项目在以下方面保持一致：

- 语法
- 逻辑类别
- 大小写
- 标点

反过来，**不平行**列表中至少有一个项目未满足上述至少一项一致性检查。

例如，下面的列表是平行的，因为所有项目都是复数名词（语法）、可食用（逻辑类别）、采用标题大写（大小写），并且不带句号或逗号（标点）。

- Carrots
- Potatoes
- Cabbages

相比之下，下面的列表在所有方面都严重不平行：

- Carrots
- Potatoes
- The summer light obscures all memories of winter.

下面的列表是平行的，因为所有项目都是带完整句子大小写和标点的完整句子：

- Carrots contain lots of Vitamin A.
- Potatoes taste delicious.
- Cabbages provide oodles of Vitamin K.

列表的第一项会建立一个模式，读者会期待后续项目重复这个模式。

### 列表中的不完整句子

考虑以下列表：

- Broccoli inspires feelings of love or hate.
- Potatoes taste delicious.
- Cabbages.

#### 为什么不平行

这个列表不平行。前两项是完整句子，但第三项不是句子。（不要被第三项的大小写和标点迷惑。）

### 列表中混用语态

- The red dots represent sick trees.
- Immature trees are represented by the blue dots.
- The green dots represent healthy trees.

#### 为什么不平行

这是一个不平行列表。第一项和第三项是主动语态，但第二项是被动语态。

## 用祈使动词开头编写编号列表项

考虑让编号列表的所有项目都以祈使动词开头。**祈使动词**表示命令，例如 **open** 或 **start**。例如，注意下面这个平行编号列表的所有项目如何以祈使动词开头：

1. Download the Frambus app from Google Play or iTunes.
2. Configure the Frambus app's settings.
3. Start the Frambus app.

下面的编号列表不平行，因为前两句以祈使动词开头，但第三项没有：

1. Instantiate the Froobus class.
2. Invoke the Froobus.Salmonella() method.
3. The process stalls.

### 编号列表中的祈使步骤

下面的列表混用了祈使动词和陈述句：

1. Stop Frambus
2. The key configuration file is `/etc/frambus`. Open this file with an ASCII text editor.
3. In this file, you will see a parameter named Carambola, which is currently set to the default value (32). Change this value to 64.
4. When you are finished setting this parameter, save and close the configuration file
5. now, start Frambus again.

#### 可能的修改

下面是一种可能的答案：

1. Stop Frambus.
2. Open the key configuration file, `/etc/frambus`, with an ASCII text editor.
3. Change the Carambola parameter from its default value (32) to 64.
4. Save and close the configuration file.
5. Restart Frambus.

## 为列表项正确加标点

尽管不同风格指南对列表项标点的建议相互冲突，[Google 开发者文档风格指南](https://developers.google.com/style/lists#capitalization-and-end-punctuation)建议（有些例外）每个列表项以大写字母开头。例如：

- Loops
- Conditionals
- Variable declarations

如果列表项是一个句子，就使用适当的句末标点。例如：

1. Open the program.
2. Click the settings icon.

## 创建实用的表格

善于分析的人往往喜欢表格。如果一页里有多段文字和一张表，工程师的目光会立刻转向表格。

创建表格时，参考以下准则：

- 为每一列加上有意义的表头。不要让读者猜每列装的是什么。
- 避免在表格单元格中放太多文字。如果一个单元格超过两句话，问问自己这些信息是否更适合其他形式。
- 虽然不同列可以放不同类型的数据，但尽量让_同一列内_保持平行。例如，某一列中的单元格不该混放数值数据和著名马戏团演员。

> **注意：** 有些表格并非在所有屏幕形态下都能良好显示。例如，在笔记本电脑上很好看的表格，在手机上可能很难看。

## 为每个列表和表格加引导句

我们建议用一句话引出每个列表和表格，说明该列表或表格代表什么。换句话说，为列表或表格提供上下文。引导句应以冒号而不是句号结尾。

虽然不是硬性要求，但我们建议在引导句中使用 **following**（以下）一词。例如，考虑以下引导句：

> The following list identifies key performance parameters:
>
> Take the following steps to install the Frambus package:
>
> The following table summarizes our product's features against our key competitors' features:

### 为表格加引导句

下面的表格需要一句引导语：

| 语言 | 发明者 | 引入年份 | 关键特性 |
| --- | --- | --- | --- |
| Lisp | John McCarthy | 1958 | 递归 |
| C++ | Bjarne Stroustrup | 1979 | 面向对象 |
| Python | Guido van Rossum | 1994 | 简洁 |

#### 可能的引导句

> 下表包含几种流行编程语言的一些关键事实：

> 下表列出了三种流行编程语言的发明者、发明年份和关键特性：
