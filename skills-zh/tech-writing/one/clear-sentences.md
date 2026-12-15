# 清晰的句子

喜剧作家追求最逗乐的效果，恐怖作家力求最吓人，技术写作者则以清晰为目标。在技术写作中，清晰优先于其他所有规则。

## 选用有力的动词

许多技术写作者认为，动词是句子最重要的部分。选对了动词，句子的其余部分自然就顺了。遗憾的是，有些写作者反复使用一小撮温和的动词，就像每天给客人端上不新鲜的饼干和泡软的莴苣。挑选合适的动词要多花一点时间，但效果更令人满意。

为了吸引并引导读者学习，要选择精确、有力、具体的动词。少用不精确、无力或泛泛的动词，例如：

- be 的各种形式：is、are、am、was、were 等
- Occur
- Happen

例如，看看下面这些句子中，把弱动词换掉后如何让句子更有吸引力：

| 弱动词 | 强动词 |
| --- | --- |
| The exception **occurs** when dividing by zero. | Dividing by zero **raises** the exception. |
| This error message **happens** when... | The system **generates** this error message when... |
| We **are** very careful to ensure... | We carefully **ensure**... |

许多写作者依赖 be 的各种形式，好像它们是调料架上唯一的调料。撒进一些不同的动词，你会看到文章变得更有滋有味。话虽如此，be 的某种形式有时仍是最佳选择，所以不必觉得必须把每一个 be 形式都从写作中清除掉。

注意，泛泛的动词常常预示着其他问题，例如：

- 句中的施动者不明确或缺失
- 句子是被动语态

### 用具体的动词表意

下面的句子都使用了泛泛的动词：

1. When a variable declaration doesn't have a datatype, a compiler error happens.
2. Compiler errors occur when you leave off a semicolon at the end of a statement.

#### 可能的答案

1. 几种可能的答案：
    - When a variable declaration doesn't **specify** a datatype, the compiler **generates** an error message.
    - If you **declare** a variable but don't **specify** a datatype, the compiler **generates** an error message.
2. 几种可能的答案：
    - Compilers **issue** errors when you **omit** a semicolon at the end of a statement.
    - A missing semicolon at the end of a statement **triggers** compiler errors.

## 少用 there is 和 there are

以 **There is** 或 **There are** 开头的句子，把一个泛泛的名词和一个泛泛的动词凑在一起。这种泛泛的组合会让读者觉得乏味。给读者真正的关爱，写出实实在在的主语和动词。

在最好的情况下，你只需删掉 **There is** 或 **There are**（也许还要删掉句中后面的某个词）。例如，看看下面这句话：

> There is a variable called `met_trick` that stores the current accuracy.

去掉 **There is**，就用一个更好的主语替换了泛泛的主语。例如，下面两个句子都比原句更清晰：

> A variable named `met_trick` stores the current accuracy.
>
> The `met_trick` variable stores the current accuracy.

有时可以把真正的主语和动词从句子末尾移到开头，从而修好 **There is** 或 **There are** 句式。例如，注意下面这句话末尾出现了代词 **you**：

> There are two disturbing facts about Perl you should know.

用 **You** 替换 **There are**，句子更有力：

> You should know two disturbing facts about Perl.

在其他情况下，写作者以 **There is** 或 **There are** 开头，是为了省去麻烦，不去找真正的主语或动词。如果没有主语，不妨创造一个人。例如，下面这个 **There is** 句没有指明接收方：

> There is no guarantee that the updates will be received in sequential order.

用一个有意义的主语（例如 **clients**）替换 "There is"，能让读者的理解更清晰：

> Clients might not receive the updates in sequential order.

### 去掉 There is

下面的句子都以 **There is** 开头：

1. There is a lot of overlap between X and Y.
2. There is no creator stack for the main thread.
3. There is a low-level, TensorFlow, Python interface to load a saved model.
4. There is a sharding function named `distribute` that assigns keys.

#### 可能的答案

1. X and Y overlap a lot.
2. The main thread does not provide a creator stack.
3. TensorFlow provides a low-level Python interface to load a saved model.
4. The `distribute` sharding function assigns keys.

## 尽量少用形容词和副词（可选内容）

形容词和副词在小说和诗歌中表现出色。有了形容词，普普通通的草地会变得 **prodigal**、**verdant**，了无生气的头发也会变得 **lustrous**、**exuberant**。副词驱使马儿 **madly**、**freely** 地奔跑，驱使狗儿 **loudly**、**ferociously** 地吠叫。遗憾的是，形容词和副词有时也会让技术读者大声而凶狠地吠叫。这是因为形容词和副词的定义往往过于宽松、过于主观，不适合技术读者。更糟的是，形容词和副词可能让技术文档听起来危险地像营销材料。例如，看看下面这段技术文档：

> Setting this flag makes the application run screamingly fast.

诚然，**screamingly fast** 能引起读者的注意，但不一定是好的那种注意。请给技术读者提供事实数据，而不是营销话术。把含糊的副词和形容词改写成客观的数值信息。例如：

> Setting this flag makes the application run 225-250% faster.

上面的改动是否让句子失去了一些魅力？是的，少了一点，但改写后的句子更准确、也更可信。

> **注意：**不要把你向读者传授知识（技术写作）与宣传或推销产品（营销写作）混为一谈。读者期待的是知识，就提供知识；不要在知识性内容中夹杂宣传或销售材料。
