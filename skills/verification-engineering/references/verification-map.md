# Build a verification map

A verification map lets a reader go from “this button does nothing” to a check they can perform. A feature index for developers can help you inventory the entrances. Its destination is code. The destination here is a user action paired with an observable result.

## Make the first lookup easy

Start with the words a user has before investigating: page or device, visible label, command, intended action, and symptom. Group actions by the place the user recognizes. List the controls there when a report might omit the label. If two controls share a label, include the object or region that distinguishes them. Link alternative names to the same recipe.

Compare the index with actual menus, shortcuts, documented commands, and public interfaces. Follow each path far enough to see the starting conditions and effect. List separate entrances even when they reach the same operation. State the area covered and any known gaps.

For a small map, link directly to sections. For a larger one, give each feature a page and link to its actions from an index. Keep shared setup, data reset, evidence conventions, and the [operating instructions](./live-operation.md) at the entrance. Give each recipe a stable address so a report can identify the exact check.

## Write a recipe someone can run

Describe the outcome and the smaller actions a user can perform. Give the route from a recognizable starting point and the state required on arrival. Pair each action with the exact command, accessible control, or physical operation and the result to wait for. Name the proof to keep while that state is visible. Include the trap most likely to invalidate the run and how to restore the starting state.

Use real names from the object. Link to an existing runnable check at the step it performs. Supply the arguments, expected observation, and remaining manual actions there. When a shortcut, menu, or second client has its own risk, show how to exercise it directly.

## Example lookup

Suppose a reader reports “A button on Session details does nothing.” A compact index for an illustrative interface could read:

- Session details: [Rename](#rename-a-session) opens a dialog. [Pin](#pin-a-session) moves the session into Pinned.
- Session list: [Pin from the row menu](#pin-from-the-row-menu) starts in the list.

The first line narrows the report to two controls. If the reporter remembers only what they expected, that can identify the button. Otherwise ask which control they used or exercise both in isolation. Keep the results separate.

### Pin a session

Start in a disposable account with an unpinned session named `Orchid` and another named `Iris`. In **Sessions**, open `Orchid`. Check that the heading is `Orchid` and the details toolbar offers **Pin**. If it offers **Unpin**, restore the initial state first.

1. Click **Pin** in the details toolbar. Wait for **Unpin** or an error. Capture the click and the toolbar response with the heading visible.
2. Return to **Sessions** and reload. Check that `Orchid` appears in **Pinned** and `Iris` stays outside it. Keep this view with the first observation. A toolbar change alone could come from local state.
3. Reopen `Orchid`, choose **Unpin**, and confirm the initial list state after reload.

If the toolbar stays unchanged, record the elapsed time and the observed state at the agreed deadline. Read the list before retrying. A saved pin with stale feedback requires a different finding from a click that left both views unchanged.

### Pin from the row menu

Start with the same unpinned sessions. In **Sessions**, open **More** on the `Orchid` row and choose **Pin**. Capture the selected row and the result. Reuse the readback and reset in steps 2 and 3 of [Pin a session](#pin-a-session). This path bypasses the details button.

### Rename a session

Open `Orchid` from **Sessions**. Choose **Rename** in the details toolbar. Check that the **Rename session** dialog opens with `Orchid` in the name field. Capture the action and dialog, then cancel. Confirm the heading is still `Orchid`. This check covers opening and cancelling the dialog.

## Check the map

Hand the index to someone starting with a symptom. Have them find the recipe and follow it from the shared baseline. For initial delivery, exercise a representative complete path through cleanup and inspect the retained evidence. Describe separately which entries were mapped, reviewed, and actually exercised. A missing fixture is a prerequisite to record. Keep the original journey intact.

For a [coverage audit](./maintenance.md), check both directions: every in-scope public action has a usable recipe, and every recipe still reaches the promised behavior. Record attempted routes and concrete obstacles. A working alternative can help locate a fault. It leaves the reported route open.
