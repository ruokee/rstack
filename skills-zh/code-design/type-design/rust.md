# Rust

下面两个程序各自独立。分别保存为 `example.rs`，运行 `rustc --edition=2024 -D warnings example.rs` 和 `./example`。程序正常结束时没有输出。每次检查误用时都从原例开始。

决定参数和返回值该用借用、拥有的值还是惰性视图时，读[所有权选择](./rust-ownership.md)。

## 让变体携带所需的数据

更新可以省略字段或写入新值。姓名是 `String`，昵称是 `Option<String>`。用同一个泛型操作处理两者。[Python 示例](./python.md)从 JSON 输入开始。这里从解析出的更新意图开始。

```rust
enum Update<T> {
    Keep,
    Set(T),
}

impl<T> Update<T> {
    fn apply(self, target: &mut T) {
        match self {
            Self::Keep => {}
            Self::Set(value) => *target = value,
        }
    }
}

fn main() {
    let mut name = String::from("Alice");
    let mut nickname = Some(String::from("Ali"));

    Update::Keep.apply(&mut nickname);
    assert_eq!(nickname.as_deref(), Some("Ali"));
    Update::Set(None).apply(&mut nickname);
    assert_eq!(nickname, None);
    Update::Set(Some(String::new())).apply(&mut nickname);
    assert_eq!(nickname.as_deref(), Some(""));
    Update::Set(String::from("Ada")).apply(&mut name);
    assert_eq!(name, "Ada");
}
```

`Keep` 只表示保留。`Set(T)` 携带适合目标的值。若给所有 `Update<T>` 增加 `Clear` 变体，每个必填字段都得处理一次非法请求。在边界把省略映射为 `Keep`，把可空字段的显式 `null` 映射为 `Set(None)`，把它的空串映射为 `Set(Some(String::new()))`。对实际解码器另用这些输入检查。

`match` 穷尽封闭的变体集合。`apply` 按值接收更新，独占借用目标，把新值移入其中。这里省去了 `String` 克隆。移动仍可能复制句柄本身的字节。实际代价取决于 `T`。

- 在 `main` 末尾加 `Update::Set(None).apply(&mut name);`。编译器要求 `&mut Option<_>`，实际得到 `&mut String`。
- 在 `Keep,` 后加 `Reset,`。编译器会指出遗漏的分支。通配分支会接住新增情形。公开的 `#[non_exhaustive]` 枚举要求下游为将来的变体留出分支。

更新意图只决定这次写入什么。要比较新增变体与限制转移顺序，读[任务状态](./job-state.md)。要把值域或身份编码进 `T`，读[受约束的值](./guarantees.md)。

如果只需要「保留或替换非空值」，`Option<T>` 也可以约定 `None` 为保留。再允许清空时，`Option<Option<T>>` 可以表示 `None` 保留、`Some(None)` 清空、`Some(Some(value))` 写入。`Update<Option<T>>` 给外层操作命名，更适合在多个调用处传递更新意图。若清空还要携带审计原因，就给允许清空的字段单独定义带原因的变体。用同一个解码器分别试 `{}`、`{"nickname":null}` 和 `{"nickname":""}`。若前两项在解码时已经合并，后续换成具名枚举也找不回原意。

## 把准备工作变成调用前提

调用者持有字节，写入方接收文本，返回值由写入方决定。`prepare` 检查一次 UTF-8。`send` 定义在准备好的值上。内存中的写入方追加文本，返回写入的字节数。

```rust
struct Draft<'a> {
    bytes: &'a [u8],
}

struct Prepared<'a> {
    text: &'a str,
}

impl<'a> Draft<'a> {
    fn prepare(self) -> Result<Prepared<'a>, std::str::Utf8Error> {
        let text = std::str::from_utf8(self.bytes)?;
        Ok(Prepared { text })
    }
}

trait Sink {
    type Receipt;
    type Error;

    fn write(&mut self, text: &str) -> Result<Self::Receipt, Self::Error>;
}

impl Prepared<'_> {
    fn send<S: Sink>(self, sink: &mut S) -> Result<S::Receipt, S::Error> {
        sink.write(self.text)
    }
}

impl Sink for String {
    type Receipt = usize;
    type Error = std::convert::Infallible;

    fn write(&mut self, text: &str) -> Result<usize, Self::Error> {
        self.push_str(text);
        Ok(text.len())
    }
}

fn main() {
    let input = String::from("café");
    let draft = Draft { bytes: input.as_bytes() };
    let prepared = draft.prepare().unwrap();
    let mut out = String::new();
    let written = prepared.send(&mut out).unwrap();
    assert_eq!(written, 5);
    assert_eq!(out, "café");
    assert!(Draft { bytes: &[0xff] }.prepare().is_err());
}
```

- **借用。** 生命周期 `'a` 将准备好的文本与输入字节的有效期关联。准备阶段借用原存储，省去额外的字符串分配。在 `send` 前插入 `drop(input);`，观察借用冲突。要在调用结束后保留数据，写入方需要自己的存储或另一套生命周期契约。
- **能力。** `S: Sink` 说明调用者选择的写入方要提供什么操作。关联类型让各实现决定自己的回执和错误类型。这里回执按 UTF-8 字节计数。`Infallible` 排除了这个实现返回错误的情形。另一种写入方可能报告部分进度，需要调用者决定怎样恢复。
- **Typestate。** 可用方法取决于接收者类型。试着在准备前调用 `draft.send(&mut String::new())`。再单独试一次重复发送 `prepared`。前者缺少方法，后者使用了已经移动的值。若要保证更强的前提，把构造权限留在建立该前提的模块内。本例中任意 `&str` 都是合法文本，UTF-8 有效性由类型本身保证。

按需要决定保留多少历史。若只要求 UTF-8 合法，直接接收 `&str` 更简单。不同阶段各有可用操作或持有不同资源时，独立阶段类型才有价值。消费一个值可以阻止重复使用该实例。同一份输入仍可创建另一个值。外部效果恰好发生一次和结果未知时的重试需要协议支持。若发送失败后要允许再试，可以随错误返还准备好的值，或改为借用并明确重复调用的行为。

阶段需要从存储恢复或混合存放时，比较带载荷枚举和显式[转移规则](../approaches/state-machine.md)。借用写入方还是负责完成和释放，见[资源生命周期](../approaches/resource-lifecycle.md)。

## 在合适的位置选择实现

假设应用根据配置选择本地或远端存储。下面的调用片段假定两者都实现 `Storage`，`run<S: Storage>(store: S)` 在两种情况下返回相同的应用结果类型。

```text
match config.backend {
    Backend::Local => run(LocalStorage::new()),
    Backend::Remote => run(RemoteStorage::new()),
}
```

选择发生在运行时。每个分支都给出具体的 `S`。Rust 编译器用这些类型实例化 `run`，这个过程叫单态化（Monomorphization）。各分支内调用的实现可以在编译期确定，这叫静态分发（Static Dispatch）。整个操作可以在一个分支内完成时，把选择留在[组装位置](../design-principles/dependency-inversion.md)。

改变一条要求：分支结束后，同一个服务还得持有选中的实现。候选集合封闭时，可以让枚举持有各实现，通过匹配分派。增加变体时能找出需要考虑它的地方。若一个集合还要容纳外部独立提供的实现，且 trait 支持动态分发，可以用 `Box<dyn Storage>` 持有，或用 `&dyn Storage` 借用。不同 `S` 对应不同的 `Service<S>` 具体类型。放进同一集合需要共同的表示。

接着检查真实的替换契约：写入超时后，本地和远端存储能否承诺相同的结果？方法签名相同仍需回答这个问题。见[接口](../interfaces.md)。

## 谁选择类型

在 `send<S: Sink>` 中，调用者提供写入方，从而决定 `S`。`S` 对 `Sink` 的实现决定回执和错误类型。两位调用者使用同一份 `String` 实现，拿到的都是字节数。调用者还可以把其他写入方交给同一个操作。

换一条要求：同一个解码器要允许一位调用者只取头部，另一位调用者取完整记录。用 `Decoder::Output` 时，该 trait 的一份实现确定一种输出。可以比较以下表达：

- 工作内容或失败规则有别时，给两项操作分别命名。例如，只读头部后可能还要把正文留在流里。
- 同一个操作支持几种特定目标时，`Decoder<T>` 可以针对各个目标分别实现。若用 `decode<T: Parse>` 这样的泛型方法，调用者能选择满足约束的任意目标。实现需要处理所有这样的目标。
- 输出借用输入字节时，还要表达生命周期关系。若方法从字节切片借用一段 `&str` 返回，就要把结果的有效期关联到该切片。固定返回拥有的值可能引入本可省去的复制。

分发方式另行决定。调用处知道具体的写入方时，泛型参数允许静态分发。运行时选择时，封闭的候选集合可以用枚举，遵守共同契约的可替换实现可以用 trait 对象。`&mut dyn Sink<Receipt = usize, Error = std::convert::Infallible>` 固定两项关联类型并借用写入方。返回 `io::Error` 的实现需要另一套契约。方法自带类型参数时，无法经 `dyn` 分发该方法。用 `Self: Sized` 限定后，具体类型的调用者仍可使用它。

承诺实现可替换之前，比较部分写入、错误结果、刷新以及缓冲区归属。行为要求见[里氏替换](../design-principles/solid.md#里氏替换)，分发和所有权成本见[策略](../design-patterns/strategy.md)。
