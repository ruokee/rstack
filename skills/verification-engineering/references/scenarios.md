# Design scenarios

Start with a specific mistake that would change the decision. Construct a situation where the right behavior and that mistake predict different observations. Use the difference to choose the inputs, the action, and the point of observation.

## Find a revealing case

Suppose a library promises to renew an item for 14 days **from its due date**. Renewing on the due date would also pass an implementation that adds 14 days to today. Renew on May 2 with the item due May 10. Look for May 24 on the borrower's account. May 16 exposes the wrong starting date. A banner saying “Renewed” appears in either case.

Given, When, Then from behavior-driven development can help separate the relevant starting state, the action under study, and the observable consequence. Use the notation when it makes the distinction easier to read. A pair of dates can say more than a page of setup.

Try the nearest situation that **should** change the answer, then one that **should preserve** it. If a reservation by someone else prevents renewal, keep the dates fixed and add that reservation. Check the refusal and read the original due date back. If the interface supports several date formats, the same date expressed in another supported format should still give the same renewal.

## Choose variations by the rule at risk

- **Inputs.** Group values by what the requirement does with them. Take a representative from each relevant group. At a threshold, choose the limit and its nearest legal neighbors on either side. Pick values that expose swapped fields, wrong units, truncation, or a mistaken denominator.
- **State.** Name the state that permits the action and a nearby one that forbids it. Try repeating the action or resuming after interruption if the second operation sees different state. Check what must remain unchanged as well as what moves.
- **Entry points.** Compare the assumptions each caller makes. A date picker may use local time while an import reads calendar dates as UTC. Enter the same birthday both ways and open each saved profile in a time zone west of UTC. Exercise each route whose behavior the conclusion covers, including the particular route in a report.
- **Order.** Identify the moment another participant can act. If the last seat goes to the first confirmed booking, hold two requests at the point of contention. Distinguish them by customer. Compare the confirmation with the stored owner and the other customer's result. A count of one would accept the wrong owner.
- **Combinations.** Combine conditions when one changes the effect of another. For a price cap applied after a discount, choose a price above the cap whose discounted value falls below it. Work out both orders. Independent display preferences can be checked separately.

For a migration, identify the behavior that must survive, the approved differences, and the version people actually use. Run comparable cases with the same starting data. For changed requirements use the new criterion. For compatibility keep the old consumer in the scenario.

## Decide when to stop

First cover explicit obligations. For everything else, ask what decision you would change after seeing the next result. Consider exposure to the mistake, the damage if it escapes, and the cost of rejecting correct work. Include the time, interference, false alarms, and maintenance the extra check entails.

**Too little:** a plausible consequential error could still produce every observation you plan to accept. Name two such outcomes and look for the cheapest observation that separates them. When a gap is in timing or ownership, running more ordinary inputs rarely helps.

**Too much:** removing a check leaves the same meaningful distinctions, confidence, and ability to locate a failure at lower cost. Repeated samples can earn their place when behavior varies. Specify the uncertainty they reduce and what would end sampling. See [maintenance](./maintenance.md) for pruning a collection.

Stop when required cases have a disposition and the remaining uncertainty is acceptable for this decision. A required case that could not run stays open. Narrow the conclusion or take the unresolved risk to the decision-maker. A successful sample can establish that a route works under those conditions. A claim about every route needs coverage of each or an argument that accounts for the differences.
