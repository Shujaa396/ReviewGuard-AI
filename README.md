# ReviewGuard AI

<p align="center">
  <strong>AI-powered code reviews, directly inside your GitHub pull requests.</strong>
  <br />
  Catch potential bugs, security risks, maintainability issues, and testing gaps before you merge.
</p>

<p align="center">
  <a href="https://github.com/Shujaa396/ReviewGuard-AI/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/release-v1.0.0-2563eb?style=for-the-badge" alt="Release v1.0.0"></a>
  <a href="https://github.com/Shujaa396/ReviewGuard-AI/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-14b8a6?style=for-the-badge" alt="MIT License"></a>
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/python-3.10%2B-3776ab?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.10+"></a>
  <a href="https://github.com/features/actions"><img src="https://img.shields.io/badge/GitHub-Actions-2088ff?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions"></a>
</p>

<p align="center">
  <a href="https://reviewguard-ai-shujaa396s-projects.vercel.app/">Website</a> ·
  <a href="https://github.com/Shujaa396/ReviewGuard-AI/releases">Releases</a> ·
  <a href="https://github.com/Shujaa396/ReviewGuard-AI/issues">Report an issue</a>
</p>

---

## What is ReviewGuard AI?

ReviewGuard AI is an open-source GitHub Action that automatically analyzes pull request changes using an OpenAI-compatible AI model. It produces a structured review summary and posts or updates that summary directly in the pull request conversation.

It is designed to support developers during code review—not replace human reviewers.

## Features

| Capability | What it checks |
| --- | --- |
| **Correctness** | Potential logic errors, edge cases, and regressions visible in the diff |
| **Security** | Common vulnerability patterns, unsafe input handling, and exposed secrets |
| **Maintainability** | Readability, complexity, and maintainability concerns |
| **Testing** | Missing or insufficient test coverage observations |
| **Quality score** | An AI-assisted score from 0–100 with category breakdowns |
| **Actionable findings** | Severity, file and line references when available, explanations, and recommendations |
| **Clean PR discussion** | Updates one ReviewGuard summary comment instead of adding a new summary every run |
| **Flexible providers** | OpenAI Chat Completions API and compatible endpoints |

## How it works

1. A pull request is opened or updated.
2. GitHub Actions runs ReviewGuard AI.
3. ReviewGuard retrieves the pull request diff through the GitHub API.
4. The configured AI model analyzes the changes.
5. A structured review summary is posted or updated in the pull request.

## Quick start

### 1. Add your API key

In the repository where you want to use ReviewGuard AI:

1. Open **Settings → Secrets and variables → Actions**.
2. Select **New repository secret**.
3. Set the name to `REVIEWGUARD_API_KEY`.
4. Paste your API key as the secret value and save it.

Never put your API key directly in a workflow file or commit it to your repository.

### 2. Create the workflow

Create this file in your repository:

`.github/workflows/reviewguard.yml`

Paste:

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
        uses: Shujaa396/ReviewGuard-AI@v1.0.0
        with:
          api_key: ${{ secrets.REVIEWGUARD_API_KEY }}
          github_token: ${{ secrets.GITHUB_TOKEN }}
          model: gpt-4o-mini
```

### 3. Open a pull request

Open or update a pull request in your repository. GitHub Actions will run the workflow and ReviewGuard AI will add its review summary to the pull request conversation.

**Note:** The workflow uses the `pull_request` event. GitHub does not provide repository secrets to workflows triggered by fork-originated pull requests, so those runs cannot use your API key. Do not switch to `pull_request_target` to work around this restriction.

## Configuration

| Input | Required | Default | Description |
| --- | :---: | --- | --- |
| `api_key` | Yes | — | API key for an OpenAI-compatible provider |
| `github_token` | Yes | — | Token used to read the pull request and post its comment |
| `model` | No | `gpt-4o-mini` | Chat Completions model name |
| `api_base` | No | `https://api.openai.com/v1` | API base URL, without a trailing slash |
| `fail_on_findings` | No | `false` | Fail the Action when high or critical findings are returned |
| `max_diff_chars` | No | `60000` | Maximum diff characters sent to the model |

## Review report

A report can include:

- Overall quality score (0–100)
- Correctness, security, maintainability, and testing scores
- Findings with severity and file/line references when supported
- Explanations and suggested improvements
- A concise review summary

Scores and findings are AI-generated estimates. They are not proof that code is correct or secure. Always inspect the relevant code and verify suggestions before merging.

## Permissions and security

- Use the `pull_request` event, not `pull_request_target`.
- Keep workflow permissions limited to those shown in the example.
- Store provider credentials in GitHub Actions secrets.
- Treat pull request diffs and model output as untrusted.
- ReviewGuard AI posts a summary comment; it does not approve, merge, or modify your source code.
- Fork-originated pull requests are not reviewed by the starter workflow because GitHub withholds repository secrets from those runs.

## Development

**Requirements:** Python 3.10 or later.

Run the test suite:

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

## Project links

- **Website:** https://reviewguard-ai-shujaa396s-projects.vercel.app/
- **Source code:** https://github.com/Shujaa396/ReviewGuard-AI
- **Latest release:** https://github.com/Shujaa396/ReviewGuard-AI/releases/tag/v1.0.0
- **Download v1.0.0:** https://github.com/Shujaa396/ReviewGuard-AI/archive/refs/tags/v1.0.0.zip
- **Issues and feedback:** https://github.com/Shujaa396/ReviewGuard-AI/issues

Contributions, bug reports, and feedback are welcome.

## License

Released under the [MIT License](LICENSE).
