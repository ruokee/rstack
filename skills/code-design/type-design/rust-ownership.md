# Choose a Rust ownership contract

Take one value through its producer, the call and the next use on each side. Which party already owns the bytes? Who needs them after the call? Ask again for a failure or an early return. Count copies along this whole path.

## Start with the next use of the input

Suppose a function only displays a name. `&str` accepts a substring, a literal or a view of a `String`. Requiring `&String` would also require the concrete container. Use it when the operation really depends on that container, such as inspecting its capacity.

Now keep the name in a user record. Compare two callers:

- A parser already produced a `String` and is finished with it. Passing `&str` and calling `to_owned()` in the setter copies the text. Accepting `String` lets the caller transfer the existing buffer.
- A form owns its text and will continue editing it. The record needs an independent value. Passing a borrow and copying once can be appropriate. For repeated replacements, copying into an existing buffer with enough capacity may save allocations. Check the actual workload before choosing that contract.

When both uses are common, `impl Into<String>` lets the setter move a `String` or obtain one from a slice. The conversion cost depends on the argument. `impl AsRef<str>` expresses access to a view. A by-value generic parameter still moves an owned argument; callers that plan to reuse it can pass a reference. Keep `&str` for simple reads unless a broader parameter improves real calls.

## Follow the returned value

Run this example with `rustc --edition=2024 -D warnings directory.rs` and `./directory`. It finishes silently. The directory offers indexed access and name traversal. One caller needs a snapshot of just the names across an edit. Finally the caller takes the entire collection.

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

Change `snapshot` to `let snapshot: Vec<&str> = directory.names().collect();` and keep the assertion after the edit. The references keep the shared borrow alive through their last use. The compiler rejects the intervening mutable access. Moving the last read before the edit suffices if the caller only needs to inspect the old names. An independent snapshot deliberately pays for copying when the earlier values must survive.

## Promise only the access callers need

- `&[User]` promises contiguous storage for the view, a length and random access. It suits a caller that indexes or traverses the same slice repeatedly.
- `impl Iterator<Item = &User>` exposes traversal. It allows filtering and other storage layouts. Specify order where it matters. If callers need a length or reverse traversal, expose the corresponding iterator bounds or return a slice. An iterator can keep the source borrowed until the last use.
- `impl Iterator<Item = User>` yields owned items. They may be moved out, newly computed or cloned. Inspect the producer. The iterator itself may still borrow the source.
- `Vec<User>` gives callers an owned collection suitable for sorting or retaining. `into_users(self)` moves the existing vector. `users(&self) -> Vec<User>` would need to obtain owned elements while the directory retains its own. Owning a vector alone says little about shared handles inside its elements.

When most names are already normalized, `Cow<'a, str>` can borrow unchanged text and own rewritten text. If every caller immediately needs independent storage, compare returning an owned value directly. When a lazy traversal would hold a lock or lease across slow caller work, collecting a small projection before releasing the resource can be cheaper overall. See [resource lifecycle](../approaches/resource-lifecycle.md) for early exits and cleanup.
