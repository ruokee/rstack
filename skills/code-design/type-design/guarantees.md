# Carry a guarantee through a call

Choose one fact a consumer relies on. Find the first operation that knows enough to establish it, the first point that discards it, and the first change that could invalidate it. Those can be three different places.

## Return the knowledge gained

Suppose `validate_port(n)` checks a remote port and returns `None`. After `validate_port(n); endpoint(host, n)`, the checker still sees an `int`. A second caller can pass an unchecked integer. If the only consumer uses the value immediately, checking inside that operation may suffice. If several operations depend on the same range, give them a value that carries it. This is the point of [Parse, Don't Validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/): a parser checks the input and preserves what it learned in the result for the next caller.

A remote service port ranges from 1 through 65535. If callers agree to supply a valid port, an `int` can suffice. The next two examples assume the application promises to reject invalid ports. Does that promise cover only external input, or also code that constructs `Port` directly? Save each program separately as `port.py`. With Python 3.12+ and `msgspec` installed, run `ty check port.py` and `python port.py`. Both finish silently.

### Check only at the input boundary

Typed decoding and `msgspec.convert` both apply type annotations and `Meta` constraints. When only these input paths need a range check, declare it once with `Annotated`. Here a JSON object and a Python dictionary each produce a `Port`.

```python
from typing import Annotated

import msgspec


class Port(msgspec.Struct, frozen=True):
    value: Annotated[int, msgspec.Meta(ge=1, le=65535)]


assert msgspec.json.decode(b'{"value":443}', type=Port).value == 443
assert msgspec.convert({"value": 443}, type=Port).value == 443
assert Port(0).value == 0
try:
    msgspec.json.decode(b'{"value":0}', type=Port)
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("out-of-range port accepted")

try:
    msgspec.convert({"value": 0}, type=Port)
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("out-of-range port converted")
```

Direct construction with `Port(0)` skips both annotation and `Meta` checks. `frozen=True` only restricts later assignment. The consumer therefore relies on the path the input took. For a bare JSON integer, check it directly with `msgspec.json.decode(raw, type=Annotated[int, msgspec.Meta(ge=1, le=65535)])`.

### Check direct construction too

When `Port(0)` must also fail, put the range rule in `__post_init__`. Direct construction, typed decoding and conversion from a dictionary all run the hook when constructing a `Port`. This example keeps a bare JSON integer on the wire, decodes it as `int` and then constructs `Port` directly.

```python
import msgspec


class Port(msgspec.Struct, frozen=True):
    value: int

    def __post_init__(self) -> None:
        if not 1 <= self.value <= 65535:
            raise ValueError("invalid remote port")


def parse_port(raw: bytes) -> Port:
    return Port(msgspec.json.decode(raw, type=int))


def endpoint(host: str, port: Port) -> tuple[str, int]:
    return host, port.value


assert endpoint("example.org", parse_port(b"443")) == ("example.org", 443)
for raw in (b"0", b"65536"):
    try:
        parse_port(raw)
    except ValueError:
        continue
    raise AssertionError(raw)
```

The decoder establishes the input type. `__post_init__` checks the range on construction. The frozen field keeps the checked integer in place. `endpoint` unwraps it when pairing the host name with the port number. Compare three changes:

- Append `endpoint("example.org", 443)`. `ty` reports an incompatible argument even though 443 is in range. The signature asks for the evidence of construction.
- Append `endpoint("example.org", parse_port(b"443").value)`. The value has already passed the check. Reading `.value` too early loses its role. Keep `Port` through the intermediate calls instead of checking the integer again.
- Try `Port(0)`. Ordinary construction rejects it. Moving the range check solely into `parse_port` would let this path through. A direct constructor relies on typed callers for the integer input. See [Python](./python.md) for typed decoding, field assignment and `Meta`.

Check the rule's scope. Binding a local socket may use zero to request a system-selected port. If the application also supports that operation, keep its choice distinct from the remote endpoint.

## Choose the lightest useful representation

- **Keep the relation in one operation.** If a caller supplies a collection and a count that must equal its length, derive the count from that collection. Decide what an empty input means.
- **Reuse an existing range.** In Rust, `NonZeroU16` already has the remote port's numeric range. `NonZeroU16::new(0)` returns `None`. A function receiving it can rely on the nonzero property. See [stock reservation](../approaches/object-oriented.md) for a nonzero request combined with a separate availability check.
- **Distinguish roles.** If port numbers and retry limits can be swapped, give the port a distinct type such as `struct Port(NonZeroU16);`. An alias leaves the types interchangeable. For a stricter range, keep the field private and put the extra rule in a checked constructor or `TryFrom`. Check alternate deserialization and restoration paths. For a rule that needs several fields, see the [builder](../design-patterns/builder.md).

## Identify what can expire

**A property of a value.** A checked, immutable interval remains ordered while its endpoints stay fixed. Replacing an endpoint requires checking the resulting pair. A frozen outer record may still refer to a mutable collection. Follow aliases as far as the property depends on them.

**Permission tied to a resource.** A query accepting `AuthenticatedConnection` can require the caller to obtain a session first. Check who can create that value, close the connection or keep an alias. A server may revoke the session. Handle the actual response even when the local phase is correct. See [resource lifecycle](../approaches/resource-lifecycle.md).

**An observation about the world.** A path, size and digest can describe one read. If two separate opens supplied the size and digest, even the original snapshot could mix versions. Compute both from the same content. If the next action needs exactly those bytes, retain them or use a stable version. For a competing stock update, put the check and reservation under the same authority.

Return to the caller. Which check disappeared? Which decision still needs fresh information? If the caller still has to reconstruct the same fact after using the new API, follow the value to the conversion or operation that lost it.
