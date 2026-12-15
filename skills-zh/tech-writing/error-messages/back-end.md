# 后端工程师补充指南

这些建议专门面向后端软件工程师。

## 提供错误码

如果存在错误码，请将其包含在错误消息中。错误码帮助技术用户识别错误，并从错误索引或错误目录中查找更多信息。

不推荐

> Error: You already own this bucket. Select another name from the dropdown list.

推荐

> Error 409: You already own this bucket. Select another name from the dropdown list.

## 包含错误标识符

工程师会解析日志，以了解错误发生的方式和原因；因此，请包含错误标识符，帮助工程师更轻松地查找特定错误。即使错误消息的文本发生变化，错误标识符也应保持不变。

更多信息请参阅 [AIP-193 的错误部分](https://google.aip.dev/193)。

不推荐

> { "error" : "Bad Request - Request is missing a required parameter: -collection_name. Update parameter and resubmit.

推荐

> { "error" : "Bad Request - Request is missing a required parameter: -collection_name. Update parameter and resubmit. Issue Reference Number BR0x0071" }
