import unittest

from reviewguard.cli import markdown_report, normalize_review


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

    def test_report_contains_marker_and_no_findings_message(self):
        review = normalize_review({"summary": "Clean diff.", "scores": {}, "findings": []})
        report = markdown_report(review)
        self.assertIn("<!-- reviewguard-ai-report -->", report)
        self.assertIn("No actionable findings", report)
        self.assertIn("0/100", report)


if __name__ == "__main__":
    unittest.main()
