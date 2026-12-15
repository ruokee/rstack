# 保持简洁

错误消息要写得简洁。突出重点，删去不必要的文字。缩短句子的方法见[短句](../one/short-sentences.md)。

不推荐

> Unable to establish connection to the SQL database. _\[Explanation of how to fix the issue.\]_

推荐

> Can't connect to the SQL database. _\[Explanation of how to fix the issue.\]_

不推荐

> The resource was not found and cannot be differentiated. What you selected doesn't exist in the cluster. _\[Explanation of how to find valid resources in the cluster.\]_

推荐

> Resource \<name\> isn't in cluster \<name\>. _\[Explanation of how to find valid resources in the cluster.\]_

将[被动语态改为主动语态](../one/active-voice.md)通常会让句子更简洁，也更容易理解：

不推荐

> The Froobus operation is no longer supported by the Frambus app.

推荐

> The Frambus app no longer supports the Froobus operation.

在追求简洁时，不要删掉太多词语，以致生成的错误消息晦涩难懂。例如，不要把前面的错误消息缩短成下面这样：

不推荐

> Unsupported.

### 缩短 SiteID 错误消息的开头

以下示例展示了错误消息的开头部分。

- 修改前：`The SiteID <SiteID> you have entered is invalid.`
- 修改后：`Invalid SiteID <SiteID>.`
