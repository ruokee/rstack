# Data modeling

Start with the questions a reader must answer and the changes a writer must make. Separate three decisions: which facts exist, what each boundary represents, and how the workload accesses the bytes.

## Identify a fact

Pick one record. What does it represent, how is it identified, and for what instant or period is it true? Give each relationship its cardinality in both directions. Decide whether order, duplicates and missing values carry meaning. Try adding a second item, deleting the last one, moving an item and replaying the same input.

A profile has at most one current nickname. A change log can hold many updates for the same profile. An absent nickname in the profile means the user has none. An omitted field in an update means keep the current value. Storing just the final profile loses the sequence of changes. Keep history when an operation needs to reconstruct it.

Name the authority for each fact and the operation that changes it. A count obtained from rows is a projection. A count recorded on an issued invoice may be a historical fact. If storing both a derived count and its inputs, decide who refreshes it, when readers may see lag, and how to rebuild it. Check which facts must change atomically and what happens under concurrent updates.

## Preserve meaning across boundaries

For each input, stored representation and output, identify the schema owner and the distinctions consumers need. Use the same representation where meaning and lifetime agree. Introduce a conversion where they differ. Record which facts can be reconstructed and which are discarded. Include historical readers in [cutover design](../existing-code.md).

For money, choose currency, units, accepted syntax, precision, rounding point and overflow behavior before converting amounts to integers. With half-up rounding to cents, two lines of 0.005 each yield 0.02 when rounded separately and 0.01 when summed first. The owner of the business rule decides which total is due.

When two endpoints appear together, first decide whether a single endpoint is meaningful. For all-or-nothing intervals, [type design](../type-design/overview.md) can carry that decision through calls. For a state read from storage, [transition rules](./state-machine.md) determine what may happen next.

## Decide whether two shapes should share a type

A local tool shows `User { id, name, email }` exactly as it stores it. Remove the `UserResponse` copy on paper. If every supported reader needs the same fields, updates and release schedule, the tool can use the record directly. Comparing field lists alone misses the deciding contract.

Now give the response an independent compatibility promise. The internal record may gain a field before the public API can expose it. Make the output owner select fields explicitly. A projection or serializer may suffice. Add a separate response type when consumers need that stable shape in their calls or the schema has a separate owner. If the distinction goes away, check whether the mapping still does useful work.

A create request may have no ID yet. If the server assigns it, accepting an existing user with an optional ID forces every consumer to ask whether creation has happened. Limit that uncertainty to the input. Conversely, the same values can use different physical layouts behind one public interface.

## Choose a physical layout

Trace the hot operation. Which fields does it touch together, in what order, at what volume, and how often do records change? Include the cost of producing and consuming the chosen layout.

- **Array of structures.** Processing most fields of one sample at a time favors keeping them together. A Rust `Vec<Sample>` holds the samples contiguously. A `String` field can still point to a separate allocation.
- **Structure of arrays.** Scanning only timestamps and temperatures across many samples may benefit from dense columns. Give one owner responsibility for appends, removals and permutations across all columns. Sorting timestamps alone would pair readings with the wrong times.
- **References.** A Python list stores references. Changing dictionaries to records changes per-object storage. Measure the representation actually traversed before predicting locality or density.

Compare representative reads and updates at the same scale. Count allocations, copies, peak retained memory and conversions. Include assembly and reordering costs. Check a deletion or permutation for correct field pairing. Preserve a convenient public record view when the storage owner can provide it at acceptable cost. For large inputs consider bounded batches and [resource lifetimes](./resource-lifecycle.md) before borrowing or mutating in place.

## Change one access pattern

Take samples with a timestamp, temperature, humidity and device ID. Keep the same public sample throughout. Compare each change with a single append-only sequence:

- A lookup by device across otherwise unrelated samples calls for a way to find positions. An index from device to positions can help even if rows stay intact. Account for index maintenance when deleting or moving rows.
- A time-window query over time-ordered samples can search for two bounds and scan a slice. Out-of-order arrivals change the cost of keeping that order. Compare sorting sealed batches with maintaining an ordered index.
- Repeated aggregates per device may justify partitions or a cached aggregate. Ask whether a late correction can retract a previous contribution, and which reader needs fresh results. For an occasional aggregate, compare one scan.

An index changes how to find records. A column layout changes what travels through memory during the scan. A projection changes which facts are retained. Measure the bottleneck that motivated the change and include the writes that maintain the new structure.
