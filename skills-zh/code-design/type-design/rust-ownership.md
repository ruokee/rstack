# Rust 所有权选择

跟着一个值走过生产者、调用点和双方的下一次使用。谁已经拥有这份数据？调用结束后谁还需要它？再看一次失败或提前返回的路径。把整条路径里的复制一起算进去。

## 从输入的下一次使用开始

假设函数只展示姓名。`&str` 可以接收子串、字面量或 `String` 的文本视图。要求 `&String` 会额外要求具体容器。操作确实依赖容器时才需要它，例如读取容量。

现在要把姓名保存到用户记录里。比较两个调用者：

- 解析器已经产生一个 `String`，交出后就结束工作。若传入 `&str`，再由设置方法调用 `to_owned()`，会复制文本。接收 `String` 可以直接接过原缓冲区。
- 表单持有文本，保存后还要继续编辑。用户记录需要独立的值。这时借用后复制一次可能更合适。频繁替换时，若原缓冲区容量足够，把内容复制进去还可能减少分配。按实际负载判断是否值得这样设计。

两种用法都很常见时，`impl Into<String>` 可以接过 `String`，也可以从切片取得拥有的值。转换成本取决于实参。`impl AsRef<str>` 表达取得文本视图的能力。按值接收的泛型参数仍会移动传入的 `String`。还要继续使用它的调用者可以传引用。简单读取优先用 `&str`，再看扩大参数范围能否改善真实调用。

## 跟踪返回值

将示例保存为 `directory.rs`，运行 `rustc --edition=2024 -D warnings directory.rs` 和 `./directory`。程序正常结束时没有输出。目录提供按下标访问用户和遍历姓名两种用法。一位调用者在修改前只需保留姓名快照。最后，调用者接管整个集合。

```rust
struct User {
    name: String,
}

impl User {
    fn set_name(&mut self, name: String) {
        self.name = name;
    }
}

struct Directory {
    users: Vec<User>,
}

impl Directory {
    fn users(&self) -> &[User] {
        &self.users
    }

    fn names(&self) -> impl Iterator<Item = &str> {
        self.users.iter().map(|user| user.name.as_str())
    }

    fn into_users(self) -> Vec<User> {
        self.users
    }
}

fn main() {
    let mut user = User { name: String::new() };
    let input = String::from("Ada");
    user.set_name(input);
    let mut directory = Directory { users: vec![user] };

    assert_eq!(directory.users()[0].name, "Ada");
    let snapshot: Vec<String> = directory.names().map(str::to_owned).collect();
    directory.users[0].set_name(String::from("Lin"));
    assert_eq!(snapshot, ["Ada"]);
    assert!(directory.names().eq(["Lin"]));

    let users = directory.into_users();
    assert_eq!(users[0].name, "Lin");
}
```

把快照改成 `let snapshot: Vec<&str> = directory.names().collect();`，保留修改后的断言。引用让共享借用一直延续到最后一次使用。编译器会拒绝中间的可变访问。若调用者只想查看旧姓名，把最后一次读取提前到修改之前就够了。若修改后仍要保留旧值，复制才换来了独立快照。

## 按访问需求选择返回类型

- `&[User]` 承诺视图里的元素连续存放，提供长度和随机访问。适合按下标访问或多次遍历同一切片。
- `impl Iterator<Item = &User>` 提供遍历能力，便于过滤或更换底层布局。顺序有意义时要说明顺序。调用者需要长度或倒序遍历时，公开对应的迭代器约束，或直接返回切片。迭代器可能一直借用来源，直到最后一次使用。
- `impl Iterator<Item = User>` 交出拥有的元素。它们可能来自移动、计算或克隆，代价要看生产者。迭代器本身仍可能借用来源。
- `Vec<User>` 把集合交给调用者，适合排序或长期保留。`into_users(self)` 移出原有向量。换成 `users(&self) -> Vec<User>`，目录还要保留自己的元素，函数需要另行取得可交出的值。容器归调用者所有时，元素内部的句柄仍可能共享。

若大部分姓名已经符合规范，`Cow<'a, str>` 可以借用原文，只在改写时持有新文本。若每个调用者拿到结果后都要立即独立持有，比较直接返回拥有的值。惰性遍历若会让锁或租约跨过调用者的慢操作，先收集一份小投影再释放资源，整体代价可能更低。提前退出和清理见[资源生命周期](../approaches/resource-lifecycle.md)。
