# Rust

Save each program separately as `example.rs`. Run `rustc --edition=2024 -D warnings example.rs` and `./example`. Both finish silently. Apply each misuse to the original example separately.

For borrowing, moving or returning a lazy view, see [Rust ownership](./rust-ownership.md).

## Carry data in the case that needs it

A patch can omit a field or replace it. A name is a `String`; a nickname is an `Option<String>`. Use the same generic operation for both. The [Python example](./python.md) starts at JSON input. This example starts after parsing.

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

`Keep` needs no data. `Set(T)` can only carry a value suitable for the target. A separate `Clear` variant on every `Update<T>` would force every required field to handle an impossible request. At the boundary, map omission to `Keep`, a nullable field's explicit `null` to `Set(None)` and its empty string to `Set(Some(String::new()))`. Test the decoder separately with those inputs.

`match` covers the closed set of cases. `apply` takes the update by value, borrows the slot exclusively and moves a replacement into it. This avoids cloning a `String`. A move can still copy the bytes of the handle. Check the actual cost for the chosen `T`.

- Add `Update::Set(None).apply(&mut name);` at the end of `main`. The compiler expects `&mut Option<_>` and finds `&mut String`.
- Add `Reset,` after `Keep,`. The compiler points out the missing arm. A wildcard would absorb that new case. For a public `#[non_exhaustive]` enum, downstream code must account for future variants.

An update describes one write. To compare adding a variant with restricting transitions, read [job state](./job-state.md). To encode a range or an identity in `T`, read [checked values](./guarantees.md).

For keeping or replacing a required value, `Option<T>` can use `None` for keep. Allow clearing as well and `Option<Option<T>>` can encode keep as `None`, clear as `Some(None)` and set as `Some(Some(value))`. `Update<Option<T>>` names the outer action when intent passes through several calls. If clearing requires an audit reason, give clearable fields a variant carrying the reason. Send `{}`, `{"nickname":null}` and `{"nickname":""}` through the same decoder. If it merges the first two, a named enum downstream cannot recover the intent.

## Make preparation a prerequisite

A caller has bytes, a writer accepts text, and the result depends on the writer. `prepare` checks UTF-8 once. `send` is available on the prepared value. The in-memory sink appends text and reports bytes written.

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

- **Borrowing.** The lifetime `'a` ties the prepared text to the input bytes. Preparation borrows the storage and avoids allocating another string. Insert `drop(input);` before `send` to see the borrow conflict. A sink that retains data beyond this call needs its own storage or a different lifetime contract.
- **Capability.** `S: Sink` describes the operation required from the caller's choice of writer. Associated types let each implementation choose its own receipt and error. Here the receipt measures UTF-8 bytes, not characters. `Infallible` rules out a returned error for this implementation. Another sink could report partial progress and require a recovery decision.
- **Typestate.** The available methods depend on the receiver type. Try `draft.send(&mut String::new())` before preparation. Try sending `prepared` a second time. The first call lacks a method, the second uses a moved value. Keep construction private to the module that establishes a stronger invariant. In this example any `&str` is valid text, so the type alone establishes UTF-8 validity.

Choose how much history to encode. If the only requirement is valid UTF-8, accept `&str` directly. Distinct phase types pay for themselves when phases expose different operations or own resources. Consuming a value prevents using that instance twice. Another value could be built from the same input. Exactly-once effects and retries after an ambiguous failure require a protocol. If a failed send must allow another attempt, return the prepared value with the error or borrow it and make repeated calls part of the contract.

For phases recovered at runtime or stored together, compare a payload enum and explicit [transition rules](../approaches/state-machine.md). For borrowing a writer versus owning completion and release, see [resource lifecycle](../approaches/resource-lifecycle.md).

## Choose the implementation at the right scope

Suppose an application chooses local or remote storage from configuration. The following sketch assumes both implement `Storage`, and `run<S: Storage>(store: S)` returns the same application result for either implementation.

```text
match config.backend {
    Backend::Local => run(LocalStorage::new()),
    Backend::Remote => run(RemoteStorage::new()),
}
```

The choice happens at runtime. Each branch supplies a concrete `S`. The Rust compiler instantiates `run` for the concrete types, a process called monomorphization. Calls in each branch can use static dispatch because the compiler knows the target. Keep the choice at [assembly](../design-principles/dependency-inversion.md) when the whole operation fits inside one branch.

Change what must survive the branch. If one service retains either implementation and the set is closed, let an enum own the alternatives and match on them. A new variant exposes the places that must consider it. If independently supplied implementations must coexist in a collection, consider `Box<dyn Storage>` for ownership or `&dyn Storage` for borrowing, provided the trait supports dynamic dispatch. `Service<S>` is a different concrete type for each `S`. Storing those services together needs a common representation.

Check the actual substitution: can local and remote stores offer the same result after a write times out? A shared method signature leaves that question open. See [interfaces](../interfaces.md).

## Decide who chooses the type

In `send<S: Sink>`, the caller supplies a writer. That choice determines `S`. The implementation of `Sink` for `S` determines the receipt and error. When two callers use the same `String` implementation, both receive a byte count. They can pass different writers without changing the operation.

Change one requirement: the same decoder must let one caller ask for a header and another ask for a complete record. A single `Decoder::Output` fixes one output per implementation of that trait. Compare these alternatives:

- For distinct, named operations with different work or failure rules, give them separate methods. A header read might leave the body on the stream.
- For the same operation with several supported targets, `Decoder<T>` permits an implementation for each supported target. A generic method such as `decode<T: Parse>` lets the caller choose any target satisfying the bound. The implementation must work for every such target.
- If the output borrows the input bytes, express the lifetime relationship as well. A method returning `&str` borrowed from a byte slice needs to tie the result to that slice. A fixed owned output can hide a copy that callers would otherwise avoid.

Decide how to dispatch separately. When the concrete writer is known at the call, a generic parameter allows static dispatch. At runtime, use an enum for a closed set of alternatives or a trait object for interchangeable implementations with a common contract. `&mut dyn Sink<Receipt = usize, Error = std::convert::Infallible>` fixes both associated types and borrows the writer. An implementation returning `io::Error` needs a different contract. A method with its own type parameter cannot be dispatched through `dyn`; restricting it to `Self: Sized` leaves it available to concrete callers.

Before promising interchangeability, compare short writes, error results, flushing and who retains the buffer. See [substitution](../design-principles/solid.md#liskov-substitution) for behavior and [strategy](../design-patterns/strategy.md) for dispatch and ownership costs.
