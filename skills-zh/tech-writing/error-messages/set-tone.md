# 把握恰当语气

错误消息的语气会显著影响用户对它的理解。

## 采用积极措辞

不要告诉用户做错了什么，而要告诉用户怎样做才对。

不推荐

> You didn't enter a name.
>
> 译文：您没有输入名称。

推荐

> Enter a name.
>
> 译文：请输入名称。

不推荐

> You entered an invalid postal code.
>
> 译文：您输入了无效的邮政编码。

推荐

> Enter a valid postal code. _\[Explanation of valid postal code.\]_
>
> 译文：请输入有效的邮政编码。_\[有效邮政编码的说明。\]_

不推荐

> ANSI C++ forbids declaration 'ostream' with no type 'ostream'.
>
> 译文：ANSI C++ 不允许声明 'ostream' 时缺少类型 'ostream'。

推荐

> ANSI C++ requires a type for declaration 'ostream' with type 'ostream'.
>
> 译文：ANSI C++ 要求声明 'ostream' 时提供类型 'ostream'。

## 不要过度道歉

在采用积极措辞的同时，避免使用 "sorry" 或 "please" 这类词。把重点放在清楚描述问题和解决方案上。

> **注意：** 不同文化对道歉的理解不同。有些文化在特定情境下期待道歉；另一些文化则觉得软件公司的道歉有些虚伪。虽然这里建议避免道歉，但要注意目标受众的期望。

不推荐

> We're sorry, a server error occurred and we're temporarily unable to load your spreadsheet. We apologize for the inconvenience. Please wait a while and try again.
>
> 译文：很抱歉，服务器发生错误，我们暂时无法加载您的电子表格。给您带来不便，我们深表歉意。请稍等片刻后重试。

推荐

> Google Docs is temporarily unable to open your spreadsheet. In the meantime, try right-clicking the spreadsheet in the doc list to download it.
>
> 译文：Google Docs 暂时无法打开您的电子表格。在此期间，请尝试在文档列表中右键点击该电子表格并下载。

## 避免幽默

不要试图让错误消息带有幽默感。错误消息中的幽默可能因为以下原因而失效：

- 错误会让用户受挫。愤怒的用户通常不愿接受幽默。
- 用户可能误解幽默。（笑话并非总能跨越文化界限。）
- 幽默可能偏离错误消息的目标。

不推荐

> Is the server running? Better go catch it :D.
>
> 译文：服务器在运行吗？最好去抓住它 :D。

推荐

> The server is temporarily unavailable. Try again in a few minutes.
>
> 译文：服务器暂时不可用。请几分钟后重试。

## 不要责怪用户

如果可能，把错误消息的重点放在出了什么问题，而不是归咎于用户。

不推荐

> You specified a printer that's offline.
>
> 译文：您指定了一台离线打印机。

推荐

> The specified printer is offline.
>
> 译文：指定的打印机处于离线状态。

### 语气问题

1. Sorry, you are not allowed to leave feedback.（译文：抱歉，不允许您留下反馈。）
2. You entered an invalid title for your item.（译文：您为项目输入了无效标题。）
3. 404 Error. Oops, that is embarrassing.（译文：404 错误。哎呀，这太尴尬了。）

以上错误消息都不恰当。
