# Python

Use `ty` by default. Follow the project's pinned checker, Python version and dependency choices. For each example, save the block as `example.py` in an environment with Python 3.12+ and `msgspec`, then run `ty check example.py` and `python example.py`. Each program finishes silently. Static mistakes below are separate edits.

## Preserve an update through decoding

The profile stores a required name and a nullable nickname. A patch can omit either field. Clearing a nickname, keeping it and setting it to an empty string have distinct effects. Represent the difference at the first boundary, before a `get` with a default of `None` could erase it.

```python
import msgspec


class Profile(msgspec.Struct, kw_only=True):
    name: str
    nickname: str | None


class Update(msgspec.Struct, kw_only=True):
    name: str | msgspec.UnsetType = msgspec.UNSET
    nickname: str | None | msgspec.UnsetType = msgspec.UNSET


def apply(profile: Profile, update: Update) -> None:
    if update.name is not msgspec.UNSET:
        profile.name = update.name
    if update.nickname is not msgspec.UNSET:
        profile.nickname = update.nickname


profile = Profile(name="Alice", nickname="Ali")
decode = msgspec.json.Decoder(Update).decode
apply(profile, decode(b'{}'))
assert profile == Profile(name="Alice", nickname="Ali")
apply(profile, decode(b'{"nickname":null}'))
assert profile == Profile(name="Alice", nickname=None)
apply(profile, decode(b'{"nickname":""}'))
assert profile == Profile(name="Alice", nickname="")
apply(profile, decode(b'{"name":"Ada"}'))
assert profile == Profile(name="Ada", nickname="")
try:
    decode(b'{"name":null}')
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("name must be a string")
```

`UNSET` records omission. After the identity check, the assignment receives exactly the target field's type. Encoding an unset field omits it. `None` encodes as `null`. Add `Update(name=None)` at the end: `ty` should flag the argument. The last `try` checks rejection by the decoder instead.

Compare the whole record to check unchanged fields too. With `ty` 1.5.0, asserting `profile.nickname == "Ali"` narrows the attribute even across a later `apply`. Asserting `profile.nickname is None` next can leave subsequent code unreachable to the checker. Place an actual misuse where coverage matters and inspect the diagnostic.

## Decide whether omission survives

Change only the field declaration. In these `msgspec.Struct` examples, `UnsetType` and `UNSET` stand for `msgspec.UnsetType` and `msgspec.UNSET`. Both typed JSON decoding and conversion from a dictionary distinguish a missing key from a supplied value.

| Field | Missing key | Explicit null | String |
| --- | --- | --- | --- |
| `name: str \| None` | Error | `None` | Value |
| `name: str \| None = None` | `None` | `None` | Value |
| `name: str \| UnsetType = UNSET` | `UNSET` | Error | Value |
| `name: str \| None \| UnsetType = UNSET` | `UNSET` | `None` | Value |

Optionality concerns whether the key may be absent. Nullability concerns whether the supplied value may be `None`. The first row requires the key and permits a null value. A default of `None` works when omission and clearing have the same effect. Use the sentinel when a later operation needs to know whether the sender supplied the field. Converting `UNSET` to `None` before `apply` would erase that choice.

Try `decode(b'{"nickanme":"Ali"}')` with the first program. By default the unknown key is ignored, so the result is the same as `Update()`. If the writer should learn about typos, add `forbid_unknown_fields=True` to `Update` and try again. A reader expected to tolerate fields from a newer producer may need the default. Whether an empty patch is legal is a separate decision: even a strict decoder will accept `{}` here.

## Distinguish absence from zero

When each wire case carries different fields, give it a tag. Here the default tag field is `type`. The decoder uses it to select a record. Inside the program narrow the union by class. A count of zero is still a successful lookup.

```python
from collections.abc import Sequence
from typing import Annotated, NewType, Protocol, assert_never

import msgspec

UserId = NewType("UserId", int)


class Found(msgspec.Struct, tag="found", frozen=True):
    user: UserId
    count: Annotated[int, msgspec.Meta(ge=0)]


class Missing(msgspec.Struct, tag="missing", frozen=True):
    user: UserId


class Counted(Protocol):
    @property
    def count(self) -> int: ...


def first[T](values: Sequence[T]) -> T:
    return values[0]


def total(values: Sequence[Counted]) -> int:
    return sum(value.count for value in values)


def describe(result: Found | Missing) -> str:
    if isinstance(result, Found):
        return str(result.count)
    if isinstance(result, Missing):
        return "missing"
    assert_never(result)


decode = msgspec.json.Decoder(Found | Missing).decode
assert describe(decode(b'{"type":"missing","user":7}')) == "missing"
assert describe(decode(b'{"type":"found","user":7,"count":0}')) == "0"
items = [msgspec.convert({"type": "found", "user": 7, "count": 2}, type=Found)]
assert first(items).user == UserId(7)
assert total(items) == 2
assert Found(UserId(7), -1).count == -1
try:
    decode(b'{"type":"found","user":7,"count":-1}')
except msgspec.ValidationError:
    pass
else:
    raise AssertionError("negative count accepted")
```

`first` illustrates parametric polymorphism: one implementation handles many element types and `T` carries the element type through to the result. An empty sequence raises `IndexError`. `total` only needs readable counts. The [Protocol](https://typing.python.org/en/latest/spec/protocol.html) uses structural subtyping: an independently defined class can qualify by providing members of compatible types. Add `total([Missing(UserId(7))])` to expose a missing capability. Add a case to the union in `describe` to see `assert_never` flag the unhandled case. A runtime protocol check only checks member presence.

## Separate a role from a range

Start with `user_id: int`. A field name may be enough for a local calculation. `type UserId = int` gives the role a reusable name while retaining interchangeability. If an order ID can reach a user lookup by mistake, use `NewType` as in the example. Try passing an `OrderId` from a different `NewType` to `Missing`. The checker distinguishes the roles. At runtime both still use integers.

Now require positive IDs at input. `Annotated[int, msgspec.Meta(gt=0)]` checks a range when decoding or converting. To retain the static distinction as well, use `Annotated[UserId, msgspec.Meta(gt=0)]` for `user` on both variants. Try `0` through the decoder and compare with `UserId(0)` in ordinary Python. The second call just returns its argument.

If ordinary construction must enforce the rule, compare a controlled value object with restricting where IDs are created. A default single-field Struct changes an integer on the wire into an object such as `{"value":7}`. Preserve a required integer format with an explicit conversion at the boundary. For two arguments of the same type, keep roles visible with keyword arguments. See [batch import](./worked-example.md) for examples.

## Locate the checks

- [Typed decoding](https://msgspec.dev/usage#typed-decoding) and `msgspec.convert` check serialized inputs and parsed builtins respectively against target types and `Meta` constraints. Strict mode is the default. Check the supported conversions for the target type.
- Direct construction accepts the negative count in this example. Ordinary field assignment on a mutable Struct also bypasses annotation and `Meta` checks. For an invariant needed on every construction path, use [post-init processing](https://msgspec.dev/structs#post-init-processing) or restrict construction. For instance, reject reversed endpoints in `__post_init__`. Direct calls propagate `ValueError` or `TypeError`; typed decoding and conversion wrap these hook errors in `ValidationError`. Inspect custom restoration paths separately.
- `frozen=True` restricts rebinding fields. Lists and dictionaries stored inside can change. `Mapping` exposes reading through one reference. Other aliases can still write. Copy when the caller actually needs an independent snapshot.

If consumers repeat a check after receiving a raw integer, see the [port example](./guarantees.md).

## Choose by the caller's operations

Use `msgspec.Struct` for structured records in examples, especially typed decoding and tagged unions. For a plain standard-library record use a [dataclass](https://docs.python.org/3/library/dataclasses.html). Its generated initializer assigns fields without checking annotations. `dataclasses.replace` calls the initializer again. Keep a `NamedTuple` when tuple unpacking, positional equality and interoperability are part of the API. Adding a field changes unpacking.

Use a [TypedDict](https://typing.python.org/en/latest/spec/typeddict.html) for a dictionary whose known keys have different value types. `NotRequired` permits a missing key. `T | None` permits a null value. The runtime object is a dictionary. Use a regular mapping for dynamic keys, and `tuple[T, ...]` for an immutable sequence of references. Keep fixed positions where a protocol defines them.
