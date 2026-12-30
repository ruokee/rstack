# 把保证传到下一次调用

选出消费者依赖的一个事实。找到最早能建立它的操作、第一次丢掉这项信息的位置，以及第一次可能使它失效的变化。这三处可能各不相同。

## 让校验返回取得的知识

假设 `validate_port(n)` 检查远端端口，成功时返回 `None`。执行 `validate_port(n); endpoint(host, n)` 时，检查器看到的仍是 `int`。第二位调用者可以直接传入未经检查的整数。若只有一个操作立即使用这个值，在该操作里校验就够了。若多项操作都依赖同一值域，可以把检查结果保留在传给它们的值里。这就是 [Parse, Don't Validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/) 的要点：解析时也做检查，成功后把已经取得的知识交给下一位调用者。

远端服务端口的范围是 1 到 65535。调用方约定提供合法端口时，`int` 可能已经够用。下面两个例子都假设应用承诺拒绝非法端口。这项承诺只覆盖外部输入，还是也覆盖代码直接构造 `Port` 的情况？下面两段程序分别保存为 `port.py`，在装有 `msgspec` 的 Python 3.12+ 环境中运行 `ty check port.py` 和 `python port.py`。程序正常结束时没有输出。

### 只在输入边界检查

类型化解码和 `msgspec.convert` 都会应用类型注解和 `Meta` 约束。若只需在这两条输入路径上检查端口范围，用 `Annotated` 声明一次即可。下面分别从 JSON 对象和 Python 字典得到 `Port`。

```python
from typing import Annotated

import msgspec


class Port(msgspec.Struct, frozen=True):
    value: Annotated[int, msgspec.Meta(ge=1, le=65535)]


assert msgspec.json.decode(b'{"value":443}', type=Port).value == 443
assert msgspec.convert({"value": 443}, type=Port).value == 443
assert Port(0).value == 0
try:
    msgspec.json.decode(b'{"value":0}', type=Port)
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("out-of-range port accepted")

try:
    msgspec.convert({"value": 0}, type=Port)
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("out-of-range port converted")
```

直接构造 `Port(0)` 时，`msgspec` 跳过类型注解和 `Meta` 校验。`frozen=True` 只限制后续赋值。因此，消费者依赖的是输入经过校验这条路径。若协议传的是单个 JSON 整数，直接用 `msgspec.json.decode(raw, type=Annotated[int, msgspec.Meta(ge=1, le=65535)])` 校验它。

### 直接构造也要检查

若要求 `Port(0)` 也必须失败，把同一条范围规则写在 `__post_init__` 中。直接构造、类型化解码和从字典转换成 `Port` 都会执行这个钩子。以下例子沿用单个 JSON 整数的协议，先解码为 `int`，再直接构造 `Port`。

```python
import msgspec


class Port(msgspec.Struct, frozen=True):
    value: int

    def __post_init__(self) -> None:
        if not 1 <= self.value <= 65535:
            raise ValueError("invalid remote port")


def parse_port(raw: bytes) -> Port:
    return Port(msgspec.json.decode(raw, type=int))


def endpoint(host: str, port: Port) -> tuple[str, int]:
    return host, port.value


assert endpoint("example.org", parse_port(b"443")) == ("example.org", 443)
for raw in (b"0", b"65536"):
    try:
        parse_port(raw)
    except ValueError:
        continue
    raise AssertionError(raw)
```

解码器确认输入类型，`__post_init__` 在构造时检查范围，冻结字段保留这个整数。`endpoint` 在组装主机名和端口号时才取出整数。分别尝试三处改动：

- 末尾加 `endpoint("example.org", 443)`。443 落在合法范围内。`ty` 会报告实参类型错误，因为签名要求传入经过构造的 `Port`。
- 末尾加 `endpoint("example.org", parse_port(b"443").value)`。端口已经通过检查。提前取出 `.value` 让后续调用丢失了它的角色。让中间调用继续传 `Port`，就能省去重新校验的工作。
- 尝试 `Port(0)`。直接构造会拒绝它。若只在 `parse_port` 里检查范围，直接构造就会绕过这条规则。普通构造依赖有类型的调用者提供整数。类型化解码、字段赋值和 `Meta` 的区别见 [Python](./python.md)。

还要检查规则的适用范围。绑定本地套接字时，零可能表示由系统选择端口。程序也支持这种用法时，应把本地绑定选项和远端端口区分开。

## 选择代价小的表达

- **让一个操作掌握关系。** 如果调用者传入集合和计数，并且计数必须恰好等于集合长度，直接从同一集合取得长度。另行决定空输入的含义。
- **复用已有值域。** Rust 的 `NonZeroU16` 正好覆盖这里的远端端口范围。`NonZeroU16::new(0)` 返回 `None`。接收这个类型的函数可以依赖非零保证。另见[库存预留](../approaches/object-oriented.md)如何把非零请求量和实际余量检查分开。
- **区分角色。** 如果端口号和重试上限容易传反，用 `struct Port(NonZeroU16);` 这样的独立类型。别名仍允许两者互换。值域更窄时，将字段设为模块私有，通过受检构造器或 `TryFrom` 实施附加规则。检查其他反序列化及恢复路径。需要多个字段才能判断时，见[构建器](../design-patterns/builder.md)。

## 查清什么会失效

**值本身的性质。** 已检查的不可变区间在端点固定时持续有序。替换一个端点，需要重新检查这对值。冻结的外层记录仍可能引用可变集合。沿着影响该性质的引用追踪其他写入者。

**随资源变化的权限。** 查询要求 `AuthenticatedConnection`，可以让调用者先取得认证会话。查清谁能构造这个值，谁能关闭连接或保留别名。服务端可能撤销会话。即使本地阶段正确，也要处理真实的查询响应。参见[资源生命周期](../approaches/resource-lifecycle.md)。

**外部事实的一次观察。** 路径、大小和摘要可以描述一次读取。分别打开两次文件取得大小和摘要，初始快照就可能混入两个版本。应从同一份内容计算两者。下一步必须使用相同字节时，保留内容或稳定版本。库存有并发写入时，让同一个权威操作协调检查和预留。

回到调用处。哪项检查消失了？哪项决定仍然要取得新信息？若调用者用完新接口还得自己推导同一事实，沿着值的去向找出丢失信息的转换或操作。
