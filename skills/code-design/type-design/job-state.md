# Job state in Rust

Which mistake should the design prevent: reading a missing result, overlooking a new outcome, or letting a late result overwrite a cancellation? Each calls for a different guarantee. Run the two programs separately with `rustc --edition=2024 -D warnings job.rs` and `./job`. A successful run is silent.

## Make the payload follow the case

Suppose a job is pending, completed with a result, or failed with an error. One representation stores `status: Status`, `result: Option<String>` and `error: Option<String>` side by side. Three tags and two independent presence bits admit twelve combinations. The contract accepts three. A reader checking `status` still has an `Option` to unpack. Each writer must clear the previous payload too.

Put the result or error on the variant that requires it. This is **making illegal states unrepresentable**: success requires a result and failure requires a reason. Keep common fields such as a job ID outside the enum. An empty string is a valid result here. Whether a failure can later become a success depends on transition rules.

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

Matching `&JobState` identifies the case and borrows the corresponding field in one step. The returned `&str` can refer to the job's own string. The caller keeps the state and avoids a clone. Use this projection for display. Both an error and a result might read `timeout`, so count outcomes by matching the original enum.

## Add cancellation

Add `Cancelled { reason: String },` to `JobState`. The unchanged `describe` fails with `E0004`. Decide what cancellation means to each consumer. Display the reason, count cancellations separately, or ask the user to start another attempt. The compiler locates incomplete matches. It takes a policy decision to choose each new arm.

Choose what should happen on the _next_ extension. A success check using `matches!(state, JobState::Completed { .. })` intentionally groups all other outcomes together. A report that must classify every outcome needs an exhaustive match. A wildcard accepts future variants silently. Extending an ordinary public enum can break downstream matches. `#[non_exhaustive]` requires downstream users to handle unknown cases. Check stored tags and wire formats separately.

## Reject a late completion

Add `JobState::Cancelled { reason } => reason,` to `describe`. Append these lines inside the first program's `main` to observe both snapshots:

```rust
let mut state = JobState::Cancelled { reason: "user request".into() };
assert_eq!(describe(&state), "user request");
state = JobState::Completed { result: "ok".into() };
assert_eq!(describe(&state), "ok");
```

Both snapshots type-check. Now add a rule: one job represents one attempt, the first terminal event wins, and every later event must be returned to the sender with the state intact.

This is a [state machine](../approaches/state-machine.md). Keep the current state private. Accept events through one operation. Match the current state to decide permission, then match the accepted event to construct the next state.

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

Try `job.state = JobState::Pending;` in `main`. The compiler rejects access to the private field. Delivering `Complete` after `Cancel` is a valid call. `apply` rejects it at runtime and returns the original event. Keeping `match` exhaustive on both sides forces a decision about a new state as well as a new event.

## Decide how far to go

- For a snapshot or an update intent, stop at the enum. [Update](./rust.md) distinguishes keeping from replacing a value. Neither operation implies a history of phases.
- For events arriving at runtime, mixed collections or restored jobs, keep a runtime state and check transitions. If retries start new attempts, correlate late events with the right attempt. With multiple writers, use the authoritative store or a single owner to decide which event wins. Recording a cancellation and stopping a worker are separate effects.
- When several operations have substantial behavior specific to each phase, consider the [State pattern](../design-patterns/state.md). It groups those behaviors behind a common interface. A single `describe` function rarely warrants that split.
- When one caller controls the sequence and can hold the current phase, compare [Typestate](./rust.md). Consuming a prepared value can prevent sending it twice. A remote callback still arrives as runtime input. A restored enum can be matched to obtain a phase-specific value for the next local operation.
