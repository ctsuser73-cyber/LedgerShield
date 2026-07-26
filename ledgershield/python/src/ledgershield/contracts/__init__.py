"""Canonical integer-string helpers for cross-language contracts."""

from __future__ import annotations

import re

_CANONICAL_INT = re.compile(r"^(0|-[1-9][0-9]*|[1-9][0-9]*)$")


def is_canonical_integer_string(value: str) -> bool:
    """Return True if value matches the contract canonical integer pattern."""
    if not isinstance(value, str):
        return False
    return _CANONICAL_INT.fullmatch(value) is not None
