import unittest

from reviewguard.cli import MARKER, markdown_report, normalize_review


class ReviewGuardTests(unittest.TestCase):
    def test_scores_are_clamped_and_averaged(self):
        review = normalize_review({
            "summary": "Looks reasonable.",
            "scores": {
                "correctness": 110,
                "security": -5,
                "maintainability": 80,
                "testing": 60,
            },
            "findings": [],
        })
        self.assertEqual(review["scores"]["correctness"], 100)
        self.assertEqual(review["scores"]["security"], 0)
        self.assertEqual(review["overall"], 60)

    def test_boolean_scores_are_rejected(self):
        review = normalize_review({
            "scores": {
                "correctness": True,
                "security": False,
                "maintainability": 80,
                "testing": 60,
            },
            "findings": [],
        })
        self.assertEqual(review["scores"]["correctness"], 0)
        self.assertEqual(review["scores"]["security"], 0)
        self.assertEqual(review["overall"], 35)

    def test_invalid_findings_are_ignored(self):
        review = normalize_review({
            "scores": {},
            "findings": [
                "not an object",
                {"severity": "made-up", "line": -3, "title": "Example"},
            ],
        })
        self.assertEqual(len(review["findings"]), 1)
        self.assertEqual(review["findings"][0]["severity"], "info")
        self.assertIsNone(review["findings"][0]["line"])

    def test_boolean_line_numbers_are_rejected(self):
        review = normalize_review({
            "scores": {},
            "findings": [
                {"file": "src/example.py", "line": True},
                {"file": "src/example.py", "line": False},
                {"file": "src/example.py", "line": 12},
            ],
        })
        self.assertIsNone(review["findings"][0]["line"])
        self.assertIsNone(review["findings"][1]["line"])
        self.assertEqual(review["findings"][2]["line"], 12)

    def test_report_contains_marker_and_no_findings_message(self):
        review = normalize_review({"summary": "Clean diff.", "scores": {}, "findings": []})
        report = markdown_report(review)
        self.assertIn(MARKER, report)
        self.assertIn("No actionable findings", report)
        self.assertIn("0/100", report)

    def test_report_formats_findings_and_locations(self):
        review = normalize_review({
            "summary": "Potential input validation issue.",
            "scores": {
                "correctness": 70,
                "security": 40,
                "maintainability": 80,
                "testing": 50,
            },
            "findings": [{
                "severity": "high",
                "file": "src/api.py",
                "line": 18,
                "title": "Validate untrusted input",
                "explanation": "The value is used without validation.",
                "recommendation": "Validate the value before use.",
            }],
        })
        report = markdown_report(review)
        self.assertIn("[HIGH] Validate untrusted input", report)
        self.assertIn("src/api.py:18", report)
        self.assertIn("Suggested fix", report)
        self.assertEqual(review["overall"], 60)

    def test_unknown_or_missing_scores_default_to_zero(self):
        review = normalize_review({"scores": {"security": "not-a-number"}})
        self.assertEqual(review["scores"]["security"], 0)
        self.assertEqual(review["scores"]["correctness"], 0)
        self.assertEqual(review["overall"], 0)

    def test_too_many_findings_are_limited(self):
        findings = [{"title": f"Finding {i}"} for i in range(75)]
        review = normalize_review({"findings": findings})
        self.assertEqual(len(review["findings"]), 50)


if __name__ == "__main__":
    unittest.main()
