# Rust 任务状态

想防止哪一种错误？读取缺失的结果，新增一种结局时漏改消费者，还是让晚到的结果覆盖取消记录？每一种都需要不同的保证。下面两个程序分别保存为 `job.rs`，运行 `rustc --edition=2024 -D warnings job.rs` 和 `./job`。正常结束时没有输出。

## 让载荷跟随变体

假设任务处于等待、带结果的成功或带原因的失败。把 `status: Status`、`result: Option<String>` 和 `error: Option<String>` 并排存放，三个标签加上两项独立的可选值，共能表达十二种组合。契约只接受三种。读者判断 `status` 后，仍然要解包 `Option`。写入者还得清除上个状态的载荷。

把结果和原因放到需要它的变体中。这就是**让非法状态无法表示（Making Illegal States Unrepresentable）**。成功必须带结果，失败必须带原因。任务编号等共有字段留在枚举外。本例允许空字符串作为成功结果。能否从失败改成成功是另一个问题，要看转移规则。

```rust
enum JobState {
    Pending,
    Completed { result: String },
    Failed { error: String },
}

fn describe(state: &JobState) -> &str {
    match state {
        JobState::Pending => "pending",
        JobState::Completed { result } => result,
        JobState::Failed { error } => error,
    }
}

fn main() {
    let done = JobState::Completed { result: String::new() };
    let failed = JobState::Failed { error: "timeout".into() };
    assert_eq!(describe(&JobState::Pending), "pending");
    assert_eq!(describe(&done), "");
    assert_eq!(describe(&failed), "timeout");
}
```

匹配 `&JobState` 时，分支同时确定情形并借用对应字段。返回的 `&str` 可以指向任务自己的字符串。调用者保留状态，省去一次克隆。这份投影适合展示。结果和错误都可能显示为 `timeout`，统计时应匹配原始枚举。

## 增加取消结果

给 `JobState` 增加 `Cancelled { reason: String },`。原来的 `describe` 会报 `E0004`。从每个消费者的用途决定取消意味着什么：展示原因、单列取消次数，或让用户发起另一次尝试。编译器能定位遗漏的匹配。该加什么行为由具体规则决定。

还要想想下一次扩展。只问「是否成功」时，`matches!(state, JobState::Completed { .. })` 有意把其余结果归为一类。需要逐项归类的报表则适合穷尽匹配。通配分支会自动接住将来的变体。给普通公开枚举增加变体可能破坏下游匹配。`#[non_exhaustive]` 要求下游为未知情形规定行为。已存标签和传输格式的兼容性另行判断。

## 拒绝晚到的完成事件

在 `describe` 中补上 `JobState::Cancelled { reason } => reason,` 分支。在第一个程序的 `main` 函数末尾加入以下几行，观察改写前后的快照：

```rust
let mut state = JobState::Cancelled { reason: "user request".into() };
assert_eq!(describe(&state), "user request");
state = JobState::Completed { result: "ok".into() };
assert_eq!(describe(&state), "ok");
```

前后两份快照都能通过类型检查。现在增加规则：一个任务代表一次尝试，首个终态事件生效，后续事件一律退回给发送者，保留原状态。

这时需要[状态机](../approaches/state-machine.md)。将当前状态设为私有，只通过一个操作接收事件。先匹配当前状态决定能否处理，再匹配获准的事件构造后继状态。

```rust
mod job {
    #[derive(Debug, PartialEq)]
    pub enum JobState {
        Pending,
        Completed { result: String },
        Failed { error: String },
        Cancelled { reason: String },
    }

    #[derive(Debug, PartialEq)]
    pub enum Event {
        Complete(String),
        Fail(String),
        Cancel(String),
    }

    pub struct Job {
        state: JobState,
    }

    impl Job {
        pub fn new() -> Self {
            Self { state: JobState::Pending }
        }

        pub fn state(&self) -> &JobState {
            &self.state
        }

        pub fn apply(&mut self, event: Event) -> Result<(), Event> {
            match self.state {
                JobState::Pending => {}
                JobState::Completed { .. }
                | JobState::Failed { .. }
                | JobState::Cancelled { .. } => return Err(event),
            }
            self.state = match event {
                Event::Complete(result) => JobState::Completed { result },
                Event::Fail(error) => JobState::Failed { error },
                Event::Cancel(reason) => JobState::Cancelled { reason },
            };
            Ok(())
        }
    }
}

use job::{Event, Job, JobState};

fn describe(state: &JobState) -> &str {
    match state {
        JobState::Pending => "pending",
        JobState::Completed { result } => result,
        JobState::Failed { error } => error,
        JobState::Cancelled { reason } => reason,
    }
}

fn main() {
    let mut job = Job::new();
    job.apply(Event::Cancel("user request".into())).unwrap();
    let late = Event::Complete("ok".into());
    assert_eq!(job.apply(late), Err(Event::Complete("ok".into())));
    assert!(matches!(job.state(), JobState::Cancelled { .. }));
    assert_eq!(describe(job.state()), "user request");

    let mut failed = Job::new();
    failed.apply(Event::Fail("timeout".into())).unwrap();
    assert!(matches!(failed.state(), JobState::Failed { .. }));
}
```

在 `main` 中试着执行 `job.state = JobState::Pending;`，编译器会拒绝对私有字段的访问。取消后送来 `Complete` 是一次类型正确的调用。`apply` 在运行时拒绝它，退回原事件。两个 `match` 分别穷尽当前状态和输入事件，增加任何一方的变体都要重新考虑相应决定。

## 判断设计做到哪一步

- 只需表达快照或更新意图时，停在枚举就够了。[Update](./rust.md) 区分保留和替换，两种操作都没有规定阶段历史。
- 事件在运行时到达、任务混合存放或从历史恢复时，保留运行时状态并检查转移。重试若会发起新尝试，要把晚到的事件关联到正确的尝试。多个写入者之间由权威存储或唯一所有者裁定谁先成功。记录取消和停止后台工作是两项独立的效果。
- 多项操作在各阶段都有大量专属行为时，考虑 [State 模式](../design-patterns/state.md)。它让实现同一接口的状态对象分别维护这些行为。单个 `describe` 函数通常值得直接保留。
- 同一调用者掌握顺序并能持有当前阶段时，比较 [Typestate](./rust.md)。消费准备好的值可以阻止重复发送该实例。远端回调仍是运行时输入。恢复任务后，可以先匹配枚举，再把特定阶段的值交给下一项本地操作。
