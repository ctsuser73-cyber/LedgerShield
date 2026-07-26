"""Decision precedence merge utilities."""

from __future__ import annotations

from ledgershield import DECISION_PRECEDENCE

_PRECEDENCE_INDEX = {name: idx for idx, name in enumerate(DECISION_PRECEDENCE)}


def merge_decisions(outcomes: list[str]) -> str:
    """Return the most severe outcome using authoritative precedence.

    Unknown labels raise ValueError to fail closed during Mission 1 unit tests.
    """
    if not outcomes:
        raise ValueError("outcomes must be non-empty")
    best = None
    best_idx = len(DECISION_PRECEDENCE)
    for outcome in outcomes:
        if outcome not in _PRECEDENCE_INDEX:
            raise ValueError(f"unknown decision outcome: {outcome}")
        idx = _PRECEDENCE_INDEX[outcome]
        if idx < best_idx:
            best_idx = idx
            best = outcome
    assert best is not None
    return best
