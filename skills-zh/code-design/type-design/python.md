# Python

默认用 `ty` 做静态检查。已有项目沿用指定的检查器、Python 版本和依赖。下面两个代码块各自独立。在装有 `msgspec` 的 Python 3.12+ 环境中，把一个代码块保存为 `example.py`，运行 `ty check example.py` 和 `python example.py`。程序正常结束时没有输出。检查误用时单独修改示例。

## 解码时保留更新意图

用户资料里，姓名必填，昵称可空。更新时两个字段都能省略。清空昵称、保留昵称、写入空串分别有不同的效果。在输入边界保留这些区别。若先用默认值为 `None` 的 `get` 取字段，省略和清空就会合并。

```python
import msgspec


class Profile(msgspec.Struct, kw_only=True):
    name: str
    nickname: str | None


class Update(msgspec.Struct, kw_only=True):
    name: str | msgspec.UnsetType = msgspec.UNSET
    nickname: str | None | msgspec.UnsetType = msgspec.UNSET


def apply(profile: Profile, update: Update) -> None:
    if update.name is not msgspec.UNSET:
        profile.name = update.name
    if update.nickname is not msgspec.UNSET:
        profile.nickname = update.nickname


profile = Profile(name="Alice", nickname="Ali")
decode = msgspec.json.Decoder(Update).decode
apply(profile, decode(b'{}'))
assert profile == Profile(name="Alice", nickname="Ali")
apply(profile, decode(b'{"nickname":null}'))
assert profile == Profile(name="Alice", nickname=None)
apply(profile, decode(b'{"nickname":""}'))
assert profile == Profile(name="Alice", nickname="")
apply(profile, decode(b'{"name":"Ada"}'))
assert profile == Profile(name="Ada", nickname="")
try:
    decode(b'{"name":null}')
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("name must be a string")
```

`UNSET` 表示省略。按身份排除它后，剩下的类型正好适合目标字段。编码时 `UNSET` 字段会省略，`None` 编码为 `null`。末尾追加 `Update(name=None)`，`ty` 应报告实参类型错误。程序最后的 `try` 检验的是解码器对外部输入的拒绝。

比较整份记录还能检查省略的字段是否保持原值。`ty` 1.5.0 在断言 `profile.nickname == "Ali"` 后，跨过后续的 `apply` 调用仍沿用收窄结果。接着断言 `profile.nickname is None`，检查器可能把余下代码视为不可达。在需要静态保证的位置放一次真实误用，检查实际诊断。

## 省略字段后还需要保留什么信息

只改字段声明，比较 `msgspec.Struct` 的行为。表中 `UnsetType` 和 `UNSET` 分别指 `msgspec.UnsetType` 和 `msgspec.UNSET`。类型化 JSON 解码和从字典转换都会区分缺键与显式传值。

| 字段 | 缺键 | 显式 null | 字符串 |
| --- | --- | --- | --- |
| `name: str \| None` | 报错 | `None` | 原值 |
| `name: str \| None = None` | `None` | `None` | 原值 |
| `name: str \| UnsetType = UNSET` | `UNSET` | 报错 | 原值 |
| `name: str \| None \| UnsetType = UNSET` | `UNSET` | `None` | 原值 |

可省略性（Optionality）决定键能否缺失，可空性（Nullability）决定提供的值能否是 `None`。第一行要求提供键，允许值为空。省略和清空的效果相同时，默认值可以用 `None`。后续操作仍需知道发送者是否提供过字段时，才用哨兵。若在调用 `apply` 前把 `UNSET` 归一成 `None`，这项区别又会消失。

在第一个程序里试 `decode(b'{"nickanme":"Ali"}')`。拼错的键默认会被忽略，结果与 `Update()` 相同。若写入者需要知道拼写有误，给 `Update` 加上 `forbid_unknown_fields=True` 再试。需要兼容新版生产者额外字段的读取方，可能更适合默认行为。空更新是否合法另行决定。即使拒绝未知字段，这里的 `{}` 仍可解码。

## 区分查无记录和计数为零

外部格式的不同情形各有载荷时，给每种情形一个标签。这里默认的标签字段是 `type`。解码器据此选择记录，程序内部按类收窄联合。计数为零也是一次成功查询。

```python
from collections.abc import Sequence
from typing import Annotated, NewType, Protocol, assert_never

import msgspec

UserId = NewType("UserId", int)


class Found(msgspec.Struct, tag="found", frozen=True):
    user: UserId
    count: Annotated[int, msgspec.Meta(ge=0)]


class Missing(msgspec.Struct, tag="missing", frozen=True):
    user: UserId


class Counted(Protocol):
    @property
    def count(self) -> int: ...


def first[T](values: Sequence[T]) -> T:
    return values[0]


def total(values: Sequence[Counted]) -> int:
    return sum(value.count for value in values)


def describe(result: Found | Missing) -> str:
    if isinstance(result, Found):
        return str(result.count)
    if isinstance(result, Missing):
        return "missing"
    assert_never(result)


decode = msgspec.json.Decoder(Found | Missing).decode
assert describe(decode(b'{"type":"missing","user":7}')) == "missing"
assert describe(decode(b'{"type":"found","user":7,"count":0}')) == "0"
items = [msgspec.convert({"type": "found", "user": 7, "count": 2}, type=Found)]
assert first(items).user == UserId(7)
assert total(items) == 2
assert Found(UserId(7), -1).count == -1
try:
    decode(b'{"type":"found","user":7,"count":-1}')
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("negative count accepted")
```

`first` 用同一份实现处理不同的元素类型，签名里的 `T` 把输入元素类型传到返回值。这是参数多态（Parametric Polymorphism）。空序列会抛出 `IndexError`。`total` 只需读取计数。[Protocol](https://typing.python.org/en/latest/spec/protocol.html) 使用结构子类型（Structural Subtyping）：独立定义的类只要提供类型相符的成员，就能满足协议。加一行 `total([Missing(UserId(7))])`，观察检查器怎样报告能力缺失。给 `describe` 的参数联合加一种情形，观察 `assert_never` 如何暴露遗漏。运行时协议检查只检查成员是否存在。

## 区分角色和值域

从 `user_id: int` 开始。局部计算可能只需清楚的字段名。`type UserId = int` 可以复用这个名称，两者仍能互换。若订单号容易误传给用户查询，用上例的 `NewType`。试着将另一份 `NewType` 定义的 `OrderId` 传给 `Missing`。检查器会区分两种角色。运行时两者仍然用整数表示。

现在要求输入的标识为正数。用 `Annotated[int, msgspec.Meta(gt=0)]` 在解码或转换时检查范围。若还要保留静态角色区别，把两个变体的 `user` 字段都改成 `Annotated[UserId, msgspec.Meta(gt=0)]`。分别试试用解码器读入 `0` 和直接调用 `UserId(0)`。后者只会返回原参数。

若普通构造也要执行规则，可以比较受控的值对象和限制生成标识的入口。默认的单字段 Struct 会把传输格式从整数变成 `{"value":7}` 这样的对象。协议要求保留整数时，在边界显式转换。两个实参类型相同时，用关键字参数区分角色。参见[批量导入](./worked-example.md)。

## 找到校验位置

- [类型化解码](https://msgspec.dev/usage#typed-decoding)和 `msgspec.convert` 分别处理序列化输入和已解析的内置对象，按目标类型及 `Meta` 约束校验。默认使用严格模式。按目标类型核对允许的转换。
- 示例中直接构造可以传入负数。可变 Struct 的字段赋值也会跳过注解和 `Meta` 校验。每条构造路径都要保证的性质，可通过[构造后处理](https://msgspec.dev/structs#post-init-processing)建立，或限定构造入口。例如在 `__post_init__` 拒绝端点倒置。普通构造直接抛出钩子里的 `ValueError` 或 `TypeError`，类型化解码和转换将它们包装成 `ValidationError`。自定义恢复路径另行检查。
- `frozen=True` 限制字段重新赋值。内部列表和字典仍可变化。`Mapping` 通过当前引用提供读取能力。其他别名仍能写入。调用者需要独立快照时再复制。

如果消费者拿回原始整数后又要重做同一项校验，参见[端口案例](./guarantees.md)。

## 按调用者的操作选表示

结构化记录示例优先用 `msgspec.Struct`，尤其是类型化解码和标签联合。普通标准库记录可用 [dataclass](https://docs.python.org/3/library/dataclasses.html)。生成的初始化方法直接给字段赋值，跳过注解校验。`dataclasses.replace` 会重新调用初始化方法。需要兼容 tuple 的位置解包和按元素比较时保留 `NamedTuple`。增加字段会影响解包。

要求字典接口且各已知键的值类型有别时用 [TypedDict](https://typing.python.org/en/latest/spec/typeddict.html)。`NotRequired` 允许缺键，`T | None` 允许值为空。运行时对象是字典。动态键用普通映射，不可变的同类引用序列用 `tuple[T, ...]`。协议规定了位置时保留固定位置。
