# Operate a real application

Reproduce the operation at the point where the user encounters it. If the complaint is about tapping a control, use that control on the relevant device or record the emulation conditions. A direct request can help isolate the service's contribution. It bypasses the tap.

## Establish a usable starting state

Find the supported launch instructions, real consumers, existing drivers, authentication, data requirements, and known limits on concurrent runs. Choose the project's simplest working entry. If startup itself is in question, begin with the promised fresh state and include initialization. Distinguish work done by a substitute environment, such as a preloaded database, from what a new installation would do.

Identify what this run owns before acting. Arrange a separate profile, data location, or endpoint for things it can change. Establish whether a shared service can tolerate the operation. If ownership is unclear, resolve it before issuing mutations. For a short command, an isolated working directory and fresh process may suffice. Use a terminal session when prompts, focus, resize, or control keys matter.

Check the target with a read-only action before driving it. Match the version, address, account, and data to the intended instance. Wait for a condition the first action actually needs. A listening process can still be importing data. For a search test, finding a known record can distinguish a ready index from an empty one. Choose a readiness signal independent of the behavior being tested when a failure could otherwise look like a setup problem.

## Exercise the entrance

- In a browser or desktop UI, use visible labels, accessible names, and the requested input device. Scope the action to the right dialog, row, or toolbar. Record the state before navigation changes it.
- For a CLI, preserve the invocation, relevant environment, standard output, errors, exit status, and any files that matter. For a TUI, keep the keys and visible responses at the decision points.
- For a service or library, use the public request or supported caller. Capture what crossed the boundary and what the recipient could use. For a stream, observe the moment the consumer first acts as well as completion when both matter.

Pair the action with the state it produced. For a durable change, reopen through a fresh reader or another promised client. For a claim about a side effect, observe the affected resource. To check a preview, watch the files, messages, or requests the promise covers throughout the operation. An unchanged final view can hide a write followed by restoration. Establish permission for possible effects before trying a mode called “dry run”.

## Recover from surprises

Capture the last reliable observation before resetting anything. After a failed action, check the target again. If the process is healthy and the interface is stuck, restore a known screen or relaunch. Check each fresh session. For an ambiguous write, read back its effect before repeating it. Distinguish a failed action from loss of its acknowledgment.

Keep evidence outside disposable state. Release resources on failure and cancellation as well as success. Stop the processes owned by the run and wait for release of resources that the next run needs. On a shared instance restore only the state this operation changed. Inspect the retained evidence at the advertised location. Report residue separately from [behavioral results](./results.md).

## Hand over the controls

For repeated use, record an invocation that works from the stated starting directory, the readiness check, a real operation, its expected evidence, and teardown. Give each helper its prerequisites and exact invocation. Exercise the delivered commands as the next operator will run them, including required file permissions. Keep commands in one maintained place. A [verification map](./verification-map.md) can bring readers there from the feature they need.
