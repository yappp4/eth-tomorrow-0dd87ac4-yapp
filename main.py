#!/usr/bin/env python3
"""ETH Tomorrow: Sharpest Price Call Wins.

Writes a single two-sentence ETH call for the next trading day to
/output/entry.txt. The call commits to one direction, names one
checkable catalyst, and pins one exact invalidation price.

The program takes no input and uses no network, so the graded run
is fully deterministic: the call below is the entry.
"""

import os

# Reference level: ETH traded near $1,437 on 9 Dec 2026. The call is
# long: the target sits about 3% above that level, the invalidation
# about 1.5% below it, so the two levels bracket the reference and
# the invalidation genuinely kills the call if it is reached.
TARGET_PRICE = 1480
INVALIDATION_PRICE = 1415

SENTENCE_ONE = (
    "ETH closes above $1,480 tomorrow as US spot ETH ETFs log a "
    "second straight day of net inflows above $100 million."
)
SENTENCE_TWO = (
    "The call is dead if ETH trades below $1,415 at any point "
    "before the close."
)

MAX_CHARS = 240


def build_call() -> str:
    """Compose the two-sentence call from its parts."""
    return SENTENCE_ONE + " " + SENTENCE_TWO


def check_consistency() -> None:
    """The levels must bracket the reference: target above it,
    invalidation below it, and the target above the invalidation,
    or the call contradicts itself."""
    reference = 1437
    if not INVALIDATION_PRICE < reference < TARGET_PRICE:
        raise ValueError("levels do not bracket the reference price")
    if not TARGET_PRICE > INVALIDATION_PRICE > 0:
        raise ValueError("levels are not ordered")


def validate(text: str) -> None:
    """Enforce the gate: 1 to 240 chars, UTF-8, not whitespace-only."""
    if not text or not text.strip():
        raise ValueError("call is empty")
    if len(text) > MAX_CHARS:
        raise ValueError(f"call is {len(text)} chars, over the 240 cap")
    text.encode("utf-8")


def output_path() -> str:
    """Resolve the output file from the environment."""
    base = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
    return os.path.join(base, "entry.txt")


def main() -> int:
    check_consistency()
    text = build_call()
    validate(text)
    path = output_path()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as handle:
        handle.write(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
