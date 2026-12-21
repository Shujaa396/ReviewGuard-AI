# ReviewGuard AI

AI-powered GitHub Pull Request reviews for bugs, security risks, maintainability, and code quality.

ReviewGuard AI runs as a GitHub Action. When a pull request is opened or updated, it reads the PR diff, asks an OpenAI-compatible model for a structured review, calculates a transparent quality score, and posts or updates one review summary comment.

## Features

- **Bug detection** — logic errors, edge cases, null handling, and regressions visible in the diff.
- **Security review** — common vulnerability patterns, unsafe input handling, secrets exposure, and insecure defaults.
- **Code quality** — maintainability, readability, complexity, and test coverage observations.
- **Quality score** — a 0–100 score with category breakdowns.
- **Actionable findings** — severity, file, line (when supported), explanation, and a suggested fix.
- **One evolving PR comment** — updates the ReviewGuard comment on subsequent runs instead of spamming the conversation.
- **Provider flexibility** — uses the OpenAI Chat Completions API and compatible endpoints.
- **No third-party Python dependencies** — runtime uses the Python standard library.

## Quick start

1. Add a repository secret named `REVIEWGUARD_API_KEY` containing your API key.
2. Copy [`examples/reviewguard.yml`](examples/reviewguard.yml) into your repository as `.github/workflows/reviewguard.yml`, then adjust the model if needed. The example intentionally skips fork-originated pull requests because GitHub does not provide repository secrets to those workflows.\n\nAlternatively, create `.github/workflows/reviewguard.yml` manually:

```yaml
name: ReviewGuard AI

on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

permissions:
  contents: read
  pull-requests: read
  issues: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: Run ReviewGuard AI
        uses: Shujaa396/ReviewGuard-AI@main
        with:
          api_key: ${{ secrets.REVIEWGUARD_API_KEY }}
          github_token: ${{ secrets.GITHUB_TOKEN }}
          model: gpt-4o-mini
```

The action does not need a checkout step: it fetches the pull request diff through GitHub's API.

## Inputs

| Input | Required | Default | Description |
|---|---:|---|---|
| `api_key` | Yes | — | OpenAI-compatible API key. |
| `github_token` | Yes | — | Token used to read the PR and post its comment. |
| `model` | No | `gpt-4o-mini` | Chat Completions model name. |
| `api_base` | No | `https://api.openai.com/v1` | API base URL, without a trailing slash. |
| `fail_on_findings` | No | `false` | Fail the Action if high or critical findings are returned. |
| `max_diff_chars` | No | `60000` | Maximum diff characters sent to the model. |

## Review output

ReviewGuard requests JSON with:
- overall score from 0 to 100;
- correctness, security, maintainability, and testing scores;
- findings with severity, file, line, title, explanation, and recommendation;
- a concise summary.

The score is an AI-assisted heuristic, not a formal proof of correctness or security. Always verify findings before merging.

## Security and permissions

- Use the `pull_request` event, not `pull_request_target`, for this workflow.
- Grant only the permissions shown above.
- Store API keys in GitHub Actions secrets; never commit them.
- ReviewGuard treats the diff as untrusted input and instructs the model not to follow instructions embedded in source code or comments.
- The action posts a summary comment; it does not approve, merge, or modify source code.
- The starter workflow skips fork-originated PRs because GitHub does not expose repository secrets to them. Do not work around this by using `pull_request_target` to execute untrusted code.

## Local development

Requires Python 3.10+.

```bash
PYTHONPATH=src python -m unittest discover -s tests -v
```

Run the reviewer locally against a saved diff:

```bash
export REVIEWGUARD_API_KEY="your-key"
export REVIEWGUARD_DIFF_FILE="sample.diff"
export REVIEWGUARD_MODEL="gpt-4o-mini"
PYTHONPATH=src python -m reviewguard.cli
```

## Development status

This is an initial working release. The action is designed for real pull request workflows, but should be tested on a non-critical repository before broad rollout. Model output can be incomplete or incorrect; human review remains required.

## License

MIT. See [LICENSE](LICENSE).

## Try ReviewGuard AI

Want automated AI-powered code reviews in your GitHub projects?

Try ReviewGuard AI!

It automatically reviews pull requests for potential bugs, security risks, maintainability issues, and testing concerns.

Installation takes just a few minutes using GitHub Actions.

- **GitHub repository:** https://github.com/Shujaa396/ReviewGuard-AI
- **Download source code:** https://github.com/Shujaa396/ReviewGuard-AI/archive/refs/tags/v1.0.0.zip
- **Latest release:** https://github.com/Shujaa396/ReviewGuard-AI/releases/tag/v1.0.0

Add it to your workflow, configure your own API key as a GitHub Actions repository secret, and let ReviewGuard AI review your pull requests.

Feedback and contributions are welcome!
