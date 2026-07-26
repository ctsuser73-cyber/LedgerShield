"""Mission 1 documentation and repository structure checks."""

from __future__ import annotations

import unittest
from pathlib import Path


def repo_root() -> Path:
    return Path(__file__).resolve().parents[2]


class TestMission1Artifacts(unittest.TestCase):
    REQUIRED_DOCS = (
        "docs/PRD.md",
        "docs/REQUIREMENTS.md",
        "docs/TRACEABILITY.md",
        "docs/ARCHITECTURE.md",
        "docs/DATA-CONTRACTS.md",
        "docs/DECISION-RULES.md",
        "docs/SECURITY-MODEL.md",
        "docs/OPERATIONS-RUNBOOK.md",
        "docs/AI-STUDIO-HANDOFF.md",
        "participant-evidence/01-ambiguity-register.md",
        "participant-evidence/01-assumptions.md",
        "README.md",
        "CAPSTONE-RUNBOOK.md",
        "change-control/CHANGE-JOURNAL.md",
        ".cursorignore",
    )

    REQUIRED_DIRS = (
        "python/src/ledgershield",
        "python/test",
        "javascript/src",
        "javascript/test",
        "test-package/tests/api",
        "test-package/tests/ui",
        "test-package/harness",
        "synthetic-data/generated",
        "synthetic-data/edge-cases",
        "synthetic-data/manifests",
        "scenarios",
        "expected-results",
        "scripts",
        "change-control/snapshots",
        "change-control/manifests",
        "ai-studio-handoff",
        ".cursor/rules",
    )

    REQUIRED_RULES = (
        ".cursor/rules/engineering.mdc",
        ".cursor/rules/finance-controls.mdc",
        ".cursor/rules/security.mdc",
        ".cursor/rules/data-governance.mdc",
        ".cursor/rules/testing.mdc",
    )

    def test_required_documents_exist_and_nonempty(self) -> None:
        root = repo_root()
        for rel in self.REQUIRED_DOCS:
            path = root / rel
            self.assertTrue(path.is_file(), f"missing {rel}")
            self.assertGreater(path.stat().st_size, 0, f"empty {rel}")

    def test_required_directories_exist(self) -> None:
        root = repo_root()
        for rel in self.REQUIRED_DIRS:
            self.assertTrue((root / rel).is_dir(), f"missing dir {rel}")

    def test_cursor_rules_exist(self) -> None:
        root = repo_root()
        for rel in self.REQUIRED_RULES:
            self.assertTrue((root / rel).is_file(), f"missing {rel}")

    def test_requirements_contain_core_ids(self) -> None:
        text = (repo_root() / "docs" / "REQUIREMENTS.md").read_text(encoding="utf-8")
        for token in (
            "FR-01",
            "FR-17",
            "NFR-01",
            "DUP-001",
            "APR-001",
            "AUD-001",
            "AC-01",
            "AC-20",
            "RELEASE_CANDIDATE",
            "SYSTEM_OR_AUDIT_FAILURE",
        ):
            self.assertIn(token, text)

    def test_prd_contains_publish_sections(self) -> None:
        text = (repo_root() / "docs" / "PRD.md").read_text(encoding="utf-8")
        for token in (
            "Executive summary",
            "Non-goals",
            "Quality bar",
            "Publishing notes",
            "LedgerShield",
        ):
            self.assertIn(token, text)

    def test_ambiguity_covers_mission_questions(self) -> None:
        text = (
            repo_root() / "participant-evidence" / "01-ambiguity-register.md"
        ).read_text(encoding="utf-8")
        for token in (
            "AMB-01",
            "AMB-02",
            "AMB-03",
            "AMB-04",
            "AMB-05",
            "AMB-06",
            "duplicate",
            "precedence",
            "maker-checker",
        ):
            self.assertIn(token, text)

    def test_no_network_imports_in_python_src(self) -> None:
        prohibited = (
            "import socket",
            "import urllib",
            "import http.client",
            "import ftplib",
            "import smtplib",
            "from socket",
            "from urllib",
            "from http.client",
            "from ftplib",
            "from smtplib",
        )
        root = repo_root() / "python" / "src"
        for path in root.rglob("*.py"):
            content = path.read_text(encoding="utf-8")
            for needle in prohibited:
                self.assertNotIn(needle, content, f"{path} contains {needle}")


if __name__ == "__main__":
    unittest.main()
