# Contributing

Thanks for helping improve ReviewGuard AI.

## Development setup

- Python 3.10 or newer
- Git

Clone the repository and run the tests:

```bash
git clone https://github.com/Shujaa396/ReviewGuard-AI.git
cd ReviewGuard-AI
PYTHONPATH=src python -m unittest discover -s tests -v
```

## Pull requests

1. Create a focused branch.
2. Add or update tests for behavior changes.
3. Run the full test suite.
4. Explain the problem and the behavior change in the pull request.
5. Never include API keys, tokens, or private customer code in commits or test fixtures.

## Review principles

- Prefer actionable findings supported by evidence in the diff.
- Avoid speculative security claims and style-only noise.
- Keep permissions and dependencies minimal.
- Preserve compatibility with Python 3.10+.
