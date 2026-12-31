# web-arcade-platform

A browser-based arcade platform.

## Commands

Run in `frontend/`:

- `npm ci`: install dependencies
- `npm run dev`: dev server at http://localhost:8080
- `npm run typecheck`
- `npm run lint`
- `npm run build`: type-check and build to `dist/`

No tests are defined yet. Add verified commands here when tooling is introduced.

## Rules

- Comment non-obvious steps, explaining why they are needed. Do not comment what the code already says.
- Do not run git commands that change the repository or the remote (commit, push, checkout, merge, etc.) unless the user explicitly asks for or approves them. Proposing such a command and waiting for the user's approval is fine. Read-only commands such as `git status` and `git diff` are fine.
- After changing code in `frontend/`, run `npm run typecheck` and `npm run lint`, and report any failure.
- Ask before adding a dependency. Its license must be compatible with GPL-3.0.
- Do not add third-party code or assets without checking their license and recording them in `frontend/THIRD-PARTY-LICENSES.md`.
- Keep changes within the request. Suggest unrelated refactors instead of making them.

## Project docs

- Read [the project guidelines](.agents/docs/project-guidelines.md) before planning, writing code, tests or docs, or preparing a commit or Pull Request.
- Read [the requirements](.agents/docs/requirements.md) when planning or changing a feature.

## Planning

Save implementation plans in `.agents/plans/`; the directory is gitignored.

## Onboarding

Read [the agent onboarding guide](.agents/docs/onboarding.md) when adding a doc, skill, or agent rule.
