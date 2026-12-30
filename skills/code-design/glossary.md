# Glossary

## Modeling

- **Domain Modeling (领域建模)**: Choosing concepts, relationships, and rules that explain decisions in a domain. For example, decide whether a starting position alone means reading to the end of a file.
- **Data Modeling (数据建模)**: Deciding which facts to keep and how to relate and store them. A column layout can support frequent column scans while retaining a row-oriented interface. See [Data modeling](./approaches/data-modeling.md).
- **Type System (类型系统)**: The rules a language uses to classify values and expressions, constrain operations, and relate types.
- **Type Design (类型设计)**: Choosing which distinctions and constraints types, construction paths, and signatures should preserve. A function that needs both endpoints can take an `Interval`. See [Type design](./type-design/overview.md).
- **Projection (投影)**: A representation selected or computed from existing facts for a purpose. A job's display text can show `timeout` for either a successful result or an error.

## Combining types

- **Algebraic Data Type (代数数据类型)**: A data type built from constructions such as products and sums, possibly recursively. A tree can be a leaf or a node with two subtrees.
- **Abstract Data Type (抽象数据类型)**: A type described by its operations and their behavior, such as a stack with last-in, first-out access. Both abstract and algebraic data types use the abbreviation ADT.
- **Product Type (积类型)**: A value contains a value of each component type. Two independently optional fields give `2 × 2` presence combinations.
- **Sum Type (和类型)**: A choice among distinct alternatives. Success and failure remain distinguishable even when both carry strings. See [Job state in Rust](./type-design/job-state.md).
- **Record Type (记录类型)**: A type with named fields. A record can express a product. Ordering constraints between fields often require a construction rule as well.
- **Union Type (联合类型)**: A type admitting values of any member type. Members can overlap in Python: a boolean is also an `int`.
- **Tagged Union (标签联合)**: A representation that distinguishes alternatives by a tag, also called a discriminated union. A decoder might use a `type` field to choose `Found` or `Missing`.
- **Variant (变体)**: One alternative of a sum type, such as `Completed`.
- **Discriminant (判别标记)**: The logical information identifying the active variant. Representation rules determine its physical encoding.
- **Payload (载荷)**: Data carried by a variant, such as a result or failure reason. A pending job can carry just its tag.
- **Making Illegal States Unrepresentable (让非法状态无法表示)**: Choosing a representation that excludes specific invalid combinations by construction. A success variant requires a result. Transition rules govern which changes may follow.

## Input semantics

- **Optionality (可省略性)**: Whether a caller may omit an argument or field. Python's `Optional[T]` denotes `T` or `None`. The signature determines whether an argument may be omitted.
- **Nullability (可空性)**: Whether a supplied value may be null. A field accepting a string or `None` can still be required. See [Python](./type-design/python.md).
- **Default Value (默认值)**: The value used on omission. A default of `None` may collapse omission and an explicit null into one result.
- **Sentinel Value (哨兵值)**: A reserved value marking a particular case. In a partial update, `UNSET` can mean keep the nickname and `None` can mean clear it.

## Type identity

- **Type Alias (类型别名)**: Another name for an existing type. Python's `type UserId = int` remains statically interchangeable with `int`.
- **Nominal Typing (名义类型)**: Typing based on declared identities and relationships. Python's `NewType` lets a checker distinguish order IDs from user IDs. At runtime its call returns the argument.
- **Structural Subtyping (结构子类型)**: Subtyping determined by the presence and types of required members. Independently defined classes can satisfy a Python `Protocol`.
- **Newtype Pattern (新类型模式)**: Defining a distinct wrapper around an existing type. Rust's `struct Port(u16);` distinguishes ports from plain integers. Excluding zero requires a further range constraint.
- **Constrained Type (受约束类型)**: Here, a type whose values satisfy a condition, such as `NonZeroU16`. The type guarantees a nonzero value. A role such as port number comes from the use or a separate type.
- **Refinement Type (精化类型)**: A type that refines a base type with a predicate the type system reasons about, such as `n > 0` for integers. A runtime check in an ordinary constructor is a separate enforcement mechanism.
- **Checked Constructor (受检构造器)**: A construction path that checks a condition before returning a value. A guarantee for every instance also depends on other creation, restoration, and mutation paths. See [Carry a guarantee through a call](./type-design/guarantees.md).
- **Parse, Don't Validate (让解析结果保留校验信息)**: Check the input and preserve the knowledge gained in the result. A later operation receiving a parsed `Port` can rely on the range established at construction.

## Type relationships

- **Parametric Polymorphism (参数多态)**: One definition works across types that satisfy its constraints while preserving relationships among them. For example, `first[T]` takes a `Sequence[T]` and returns a `T`.
- **Type Parameter (类型参数)**: A parameter standing for a type in a generic definition. A caller may supply it explicitly or a checker may infer it.
- **Associated Type (关联类型)**: A type member determined by an implementation. In Rust, a particular implementation of `Sink` determines its `Receipt`. See [Rust](./type-design/rust.md).
- **Type Inference (类型推导)**: Deriving types from expressions and their context, such as inferring the return type of `first` from a sequence of users.
- **Type Narrowing (类型收窄)**: Using facts on a path to restrict the possible types of an expression. An `isinstance` check lets a Python checker recognize `Found` inside a branch.
- **Pattern Matching (模式匹配)**: Selecting a branch by shape or variant and binding its data. Rust's `match` can recognize success and bind the result in one step.
- **Exhaustiveness Checking (穷尽性检查)**: Checking that branches cover every possible case. A wildcard counts toward coverage and also catches future variants.

## Dispatch

- **Static Dispatch (静态分发)**: The implementation at a call site is known at compile time. A program can choose a branch at runtime and still use static dispatch inside each branch.
- **Dynamic Dispatch (动态分发)**: Selecting an implementation at runtime using information such as the receiver. Calling a dispatchable trait method through Rust's `dyn Storage` is an example.
- **Monomorphization (单态化)**: Instantiating generic code for concrete types during compilation. This can make call targets known at compile time and may increase compilation work and code size.

## State

- **State Snapshot (状态快照)**: An object's state and associated data at one point in time. Two valid snapshots still require a separate check of the transition between them.
- **State Machine (状态机)**: A model specifying the initial state and which events permit which transitions and effects under what conditions. See [State machine](./approaches/state-machine.md).
- **State Pattern (状态模式)**: Organizing behavior by delegating phase-dependent operations to the current state object. See [State pattern](./design-patterns/state.md).
- **Typestate (类型状态)**: Encoding the current phase in a value's type to restrict available operations. Only `Prepared` might offer `send`. The protocol determines whether the remote effect completed.

## Access to values

- **Ownership (所有权)**: In Rust, the owner is responsible for the value's disposal and can use or transfer it as its type permits. See [Choose a Rust ownership contract](./type-design/rust-ownership.md).
- **Move (移动)**: A transfer of ownership in Rust. After moving a `String`, the old binding must be reinitialized before another read.
- **Borrowing (借用)**: Access through a reference while ownership stays with the owner. Rust's `&T` provides a shared borrow and `&mut T` an exclusive borrow.
- **Lifetime (生命周期)**: Here, the extent over which a Rust reference is valid. Relating an output lifetime to an input borrow constrains how long the caller can use the result.
- **Aliasing (别名)**: Several access paths refer to the same data. Changes through one path to mutable data can become visible through another.
- **Read-only View (只读视图)**: A view that restricts writes through this interface. Other writers may still change the underlying data. An independent snapshot must retain the contents at the relevant instant.
- **Immutability (不可变性)**: The property that a value stays unchanged within a stated scope. Freezing an outer record can restrict field reassignment while leaving nested collections mutable.
- **Interior Mutability (内部可变性)**: A Rust mechanism for controlled changes to data through a shared reference. For example, `RefCell` enforces borrowing rules at runtime.
