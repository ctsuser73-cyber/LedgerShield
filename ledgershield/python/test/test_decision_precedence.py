"""Mission 1 validation: decision precedence and requirements vocabulary."""

from __future__ import annotations

import unittest

from ledgershield import (
    DECISION_HELD,
    DECISION_MANUAL_REVIEW,
    DECISION_PRECEDENCE,
    DECISION_REJECTED,
    DECISION_RELEASE_CANDIDATE,
    DECISION_REPAIR_REQUIRED,
    DECISION_SYSTEM_OR_AUDIT_FAILURE,
)
from ledgershield.contracts import is_canonical_integer_string
from ledgershield.decision import merge_decisions


class TestDecisionPrecedence(unittest.TestCase):
    def test_precedence_order_matches_requirements(self) -> None:
        self.assertEqual(
            DECISION_PRECEDENCE,
            (
                DECISION_SYSTEM_OR_AUDIT_FAILURE,
                DECISION_REJECTED,
                DECISION_HELD,
                DECISION_REPAIR_REQUIRED,
                DECISION_MANUAL_REVIEW,
                DECISION_RELEASE_CANDIDATE,
            ),
        )

    def test_reject_beats_hold(self) -> None:
        self.assertEqual(
            merge_decisions([DECISION_HELD, DECISION_REJECTED]),
            DECISION_REJECTED,
        )

    def test_hold_beats_repair(self) -> None:
        self.assertEqual(
            merge_decisions([DECISION_REPAIR_REQUIRED, DECISION_HELD]),
            DECISION_HELD,
        )

    def test_repair_beats_manual_review(self) -> None:
        self.assertEqual(
            merge_decisions([DECISION_MANUAL_REVIEW, DECISION_REPAIR_REQUIRED]),
            DECISION_REPAIR_REQUIRED,
        )

    def test_manual_review_beats_release(self) -> None:
        self.assertEqual(
            merge_decisions([DECISION_RELEASE_CANDIDATE, DECISION_MANUAL_REVIEW]),
            DECISION_MANUAL_REVIEW,
        )

    def test_system_failure_dominates(self) -> None:
        self.assertEqual(
            merge_decisions(
                [
                    DECISION_RELEASE_CANDIDATE,
                    DECISION_SYSTEM_OR_AUDIT_FAILURE,
                    DECISION_REJECTED,
                ]
            ),
            DECISION_SYSTEM_OR_AUDIT_FAILURE,
        )

    def test_unknown_outcome_fails_closed(self) -> None:
        with self.assertRaises(ValueError):
            merge_decisions(["APPROVED"])

    def test_empty_outcomes_fail(self) -> None:
        with self.assertRaises(ValueError):
            merge_decisions([])


class TestCanonicalIntegerStrings(unittest.TestCase):
    def test_accepts_canonical_forms(self) -> None:
        for value in ("0", "1", "125000", "-1", "-99"):
            self.assertTrue(is_canonical_integer_string(value), value)

    def test_rejects_non_canonical_forms(self) -> None:
        for value in ("01", "-0", "+1", "1.0", "1e3", "", " 1", 1):  # type: ignore[list-item]
            self.assertFalse(is_canonical_integer_string(value), repr(value))


if __name__ == "__main__":
    unittest.main()
