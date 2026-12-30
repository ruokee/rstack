# Change and sharing

Use this method when two or more places look alike and you need to decide whether they should share a rule, how far, or how to keep them separate. Put KISS, DRY, Rule of Three, information hiding, and change locality on the same decision: which knowledge should be maintained together, and which choices should vary independently.

Do two opposite derivations. First find a requirement that must change several places together. Then find a requirement that should affect only one side. The first identifies a common responsibility; the second puts an upper bound on how far sharing should go. Base both on contracts, real changes, or stated requirements; label any hypothetical change as a hypothesis.

## Start from the next change

Question: "Timeouts and refresh intervals are both written as `int(value) * 1000`. Should we extract a shared duration parser?" Put both calls back into context. Who defines the input text? What unit does the downstream API expect? What do omission, zero, and out-of-range mean? At which step does input become a usable duration? One expression may combine text format, unit conversion, and business constraints.

Choose a supported common change. Suppose the configuration protocol says both fields accept decimal seconds and round to milliseconds with the same precision rule. Using a boundary input such as `1.2345`, write the result both sides must produce. If the rounding rule is still undecided, show the protocol owner the inputs that differ between candidate rules. Once the protocol is explicit, one operation can own text interpretation, precision, and conversion.

Then choose a requirement that should affect only one side. Suppose a timeout may be explicitly disabled, while a refresh interval must be positive. Keep the disabled marker in the timeout interpretation. If interfaces start growing `allow_disabled` and `default_on_empty`, unfold each call with its actual arguments and cross out branches that call can never reach. Check whether the remaining common steps still mean the same thing. If the protocol later changes intervals to accept milliseconds directly, revisit the premise that conversion is shared too.

## Choose how to keep the agreement

When both consumers ship in one release unit, one operation can accept the numeric text allowed by the protocol and return milliseconds rounded by the rule. Callers still decide their own defaults and business limits. When the programs upgrade independently, compare generating code from a shared schema, defining a versioned contract with compatibility checks, and keeping independent consistency examples. A shared library still leaves deployed versions free to differ. For rules that can change independently, keep separate implementations with clear names and owners.

To verify a shared protocol, keep examples derived independently from its specification. After the producer changes, run old and new inputs through the actual consumer. Before changing execution order, check evaluation counts, which error is reported first, what state remains after failure, and who releases resources. For concrete code transformations, see [Change safety](skill://code-quality/code/change-safety.md).

## Check what must still be coordinated

Walk the recommended design once more. If the protocol changes its rounding rule, how many places must a maintainer edit by hand? If timeout gains a disabled state, must the interval reader understand it? Can errors still point to the original field? State both the benefit and the new burden.

For example, "Move protocol number parsing and rounding into one operation; timeouts and intervals keep their own defaults and valid ranges. Changing precision then has one place to edit, and adding a disabled timeout affects only timeouts. If the two fields later move to separate protocols, choose their parsing rules by version then."

If the only evidence is two identical multiplications, check the protocol first. For two configurations that can change independently, keeping both direct expressions is a valid conclusion from the same reasoning: when a known rule changes, which places must stay consistent?

## Compare abstraction boundaries

Take a suggested shared operation and unfold its callers. Remove branches no caller can reach, then look for a remaining decision with a common meaning. For example, `db.fetch_user(id)` and `repository.get(id)` are both one line at the call site. Write down what callers must do next. If they still choose the record valid on the business date, open the transaction, and translate the same errors, a repository wrapper adds assembly and debugging without removing that work. If three callers must follow one effective-date rule and one already misses the cutoff, let `find_user_at(id, date)` own that decision.

Classify where complexity went:

- **Eliminate.** Deleting a redundant parameter derivable from the input can remove a consistency check.
- **Centralize.** One operation owns a decision three places used to make.
- **Transfer.** A repository translates errors that callers used to translate; check who now learns the new API and when they see failure.
- **Hide.** When the stored date format changes and callers still pass only a business date, the representation is hidden.

Several can happen together. Try an operation that must update two kinds of records together: if every save commits automatically, callers lose the ability to coordinate a full transaction. Necessary control is part of the interface. Also check how much hidden state a reader must remember and where maintainers will synchronize edits next time.

## Recover the operation's own outcome

Two error paths can share an error parser without sharing the operation's outcome. Suppose two commands both get the same 404 when reading an old draft. When one command reads the draft as its main operation, the user needs the service's refusal and exit code 2. When the other reads the draft after receiving a commit receipt, the user needs to know the remote change was accepted and which local file to reconcile, so it exits 1. Deciding the user's next step depends on progress through the operation. Share the parsing of one error kind; leave the outcome with the caller that knows that progress. Removing the second read shortens code too, but the existing flow relies on it to detect a same-size, different-content local edit. Skip it only after a reliable local basis exists.

## Keep separate judgments separate

A rounding convention may be shared while tests derive expected values independently from the specification. Sharing the rule and sharing the calculation path are different decisions. When two rules only happen to look identical today, keep them separate; if a shared rounding operation still serves both, share that narrow part. Below the code, distinguish application rules from domain identity: if the same word may mean two business concepts, resolve it with [Build a ubiquitous language](skill://domain-driven-design/discovery/language.md) before deciding they can share code.

For choosing alternatives, see [Find alternatives](./alternatives.md); for who bears the cost, see [Investment and timing](./economics.md). Principles: [DRY](../principles/dry.md), [Rule of Three](../principles/rule-of-three.md), [KISS](../principles/kiss.md), [Hide details](../principles/information-hiding.md), [Change locality](../principles/change-locality.md), [Minimize reader load](../principles/minimize-reader-load.md), [Single responsibility](../principles/single-responsibility.md), and [Open closed principle](../principles/open-closed.md).

Stop when a known rule change touches one place, a known independent change reaches only its side, and the callers' next lines, error meanings, and transaction control remain intact. When keeping deliberate repetition, state which future change would require editing both and why the two changes are independent.
