# Project guidelines

Exam rules for the Software Quality and Project Development course. The source is provisional: check for a newer version before delivery. It suggests a Python backend but accepts another language with modern unit and E2E test frameworks: this project uses TypeScript throughout, so TypeScript equivalents replace the Python tools it names (such as pytest, ruff and mypy).

## Constraints

- Team of 2.
- Write everything in English: README, code, comments, commits, docs.
- Use [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/) for every commit.
- Follow an agentic workflow such as [RPAC](https://eai-org.github.io/agent-toolkit-docs/task-workflow/) (Refine, Plan, Act, Consolidate).
- Each member of the team writes 3 unit tests and 3 E2E scenarios by hand and points them out in the presentation. Agents must not write or rewrite these.

## Grading criteria (27 points)

### Git and collaboration (4)

- Work goes through branches and Pull Requests, in a number suited to the team, with nothing left half-done at delivery.
- The other member reviews and comments on each Pull Request.
- The protection rule on `main` is enabled.

### Pipeline (2)

- Simple and passing.
- Runs linter, type checker, format check, unit tests and E2E tests, and fails when any of them fails.

### Lint and type check (2)

- Keep linter and type checker rules active; fix warnings instead of silencing them.
- Type parameters and return values precisely.

### Unit tests (3)

- The pipeline fails below 90% code coverage.
- Tests are parametrized and follow Arrange-Act-Assert.
- Tests are useful, sufficient in number and verify real behavior, with mocks and spies where needed.

### E2E tests (3)

- Written with Playwright, run in the pipeline, and cover the main flows as a user would perform them.
- Stable and readable, with locators a user would recognize: role, label, text.
- Use both Behavior Driven Development (BDD) and Page Object.

### Code structure and quality (2)

- Clear directories, small files split by purpose, short functions, no duplicated code.
- UI and logic are separate.
- Readable code, useful comments, no typos.

### Documentation and ease of trial (1)

- The README has correct install and run instructions.
- Newcomers can try the project easily, for example through a README screenshot or an online version.

### Docker and delivery (2)

- A `Dockerfile` builds and runs the project, with a `.dockerignore`, and a `compose.yaml` when there is more than one service.
- A workflow publishes the Docker image to ghcr.io. The criteria also mention releases and a GitHub Pages deploy as automatic deliveries.

### Agentic engineering (4)

- `AGENTS.md` holds the project rules; recurring instructions are skills in `.agents/skills/`.
- No AI output reaches `main` without review by a team member.

### Cross-platform (2)

- Runs on Linux, macOS and Windows, on x86 and ARM, proven by a pipeline on several operating systems or a release with a build for each.
- Usable on desktop, tablet and smartphone, for example with a UI that adapts to small screens.

### Technologies (1)

- The stack goes beyond a single library, for example with a database, an API or an external service.

### Report (1)

- A short report in the repository describes the project, its architecture and technical choices, and how each quality criterion was met, including the use of AI agents.

## Delivery

When the project is complete, email the professor to book the presentation. The final grade, out of 30, also depends on each student's individual evaluation there.
