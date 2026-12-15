# 避免双重否定

**双重否定**是指一句话或短语中含有两个否定词，例如：

- _not_，包括 _can't_、_won't_ 这类缩合形式
- _no_

读者很难理解双重否定。（“等等，两个否定是表示肯定，还是错误消息作者在用两个否定强调我不该做的事？”）

错误消息中有一些双重否定非常明显：

不推荐

> You cannot not invoke this flag.
>
> 译文：你不能不调用此标志。

推荐

> You must invoke this flag.
>
> 译文：必须调用此标志。

其他双重否定更隐蔽。例如，下面这条错误消息中的 _prevents_ 和 _forbidding_ 都是否定词，整条错误消息因此令人困惑：

不推荐

> The universal read permission on _pathname_ prevents the operating system from forbidding access.
>
> 译文：_pathname_ 上的全局读权限会阻止操作系统禁止访问。

推荐

> The universal read permission on _pathname_ enables anyone to read this file. Giving access to everyone is a security flaw. See _hyperlink_ for details on how to restrict readers.
>
> 译文：_pathname_ 上的全局读权限允许任何人读取此文件。向所有人开放访问属于安全缺陷。有关如何限制读取者的详细信息，请参阅 _hyperlink_。

同样，避免“例外的例外”：

不推荐

> The App Engine service account must have permissions on the image, except the Storage Object Viewer role, unless the Storage Object Admin role is available.
>
> 译文：App Engine 服务账号必须拥有该镜像的权限，但 Storage Object Viewer 角色除外，除非 Storage Object Admin 角色可用。

推荐

> The App Engine service account must have one of the following roles:
>
> - Storage Object Admin
> - Storage Object Creator
>
> 译文：App Engine 服务账号必须拥有以下角色之一：
>
> - Storage Object Admin
> - Storage Object Creator
