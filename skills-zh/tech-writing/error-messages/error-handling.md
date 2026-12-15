# 错误处理通用规则

## 不要静默失败

失败不可避免；不报告失败则是不可原谅的。静默失败会造成以下问题：

- 用户不知道是否出了问题。（“我的订单为什么没有成功？”）
- 客户支持人员不知道问题由什么引起。（“日志文件完全没有显示问题。”）

接受软件可能出错这一事实。假设人们在使用你的软件时会犯错。尽量减少人们误用软件的方式，但要假设误用无法完全消除。因此，在设计软件时就规划错误消息。

## 遵循编程语言指南

遵循 Google 各编程语言指南中的错误处理准则，包括：

- [Google C++ 风格指南](https://google.github.io/styleguide/cppguide.html)
- [Google Java 风格指南](https://google.github.io/styleguide/javaguide.html)
- [Google Python 风格指南](https://google.github.io/styleguide/pyguide.html)，特别是其中的[错误消息部分](https://google.github.io/styleguide/pyguide.html#3102-error-messages)
- [Google JavaScript 风格指南](https://google.github.io/styleguide/jsguide.html)
- [Google Go 风格指南](https://google.github.io/styleguide/go)，特别是其中的[错误处理部分](https://google.github.io/styleguide/go/best-practices#error-handling)

## 实现完整的错误模型

实现 [Google AIP 的错误页面](https://google.aip.dev/193)中描述的完整错误模型。

例如，注意下面这段关于在服务中实现错误消息的引文：

> 当 API 发生错误时，服务必须返回 [google.rpc.Status](https://github.com/googleapis/api-common-protos/blob/master/google/rpc/status.proto) 消息，并且必须使用 [google.rpc.Code](https://github.com/googleapis/api-common-protos/blob/master/google/rpc/code.proto) 中定义的标准错误码。

[Google Cloud API 设计指南的错误页面](https://cloud.google.com/apis/design/errors)提供了关于为 Google API 实现完整错误模型的有用信息。

## 不要吞掉根本原因

API 实现不应吞掉后端问题的根本原因。例如，许多不同情况都会导致“服务器错误”问题，包括：

- 服务故障
- 网络连接中断
- 状态不匹配
- 权限问题

“服务器错误”这条错误消息过于笼统，无法帮助用户理解和解决问题。如果服务器日志包含会话中用户和操作的标识信息，建议针对具体故障情况提供更多上下文。

## 记录错误码

数字**错误码**有助于客户支持人员监控和诊断错误。因此，在文本错误消息之外同时给出数字错误码通常很有价值。

可以为内部错误和外部错误指定错误码。对于内部错误，请提供适当的错误码，方便内部支持人员和工程师查找和调试。为所有错误码编写文档。

## 尽早抛出错误

在有用的前提下尽早抛出错误。先保留错误、稍后再抛出，会大幅增加调试成本。
