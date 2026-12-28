# Agent onboarding

## Layout

- `frontend/` contains the Vite, React, TypeScript and Phaser app.
- `AGENTS.md` is the canonical agent-facing entry file.
- `.agents/docs/` contains team-governing documentation.
- `.agents/plans/` contains implementation plans and is gitignored.
- `.agents/skills/` is the neutral location for project skills.
- `.claude/skills/` links to neutral project skills for Claude Code.

## Connecting an agent

Point a detected agent at `AGENTS.md` using that agent's entry-file mechanism. For an agent not yet wired, re-run `/agentify-project` to research its current setup and update this guide.

Claude Code can read `AGENTS.md` directly. Do not create `CLAUDE.md` unless Claude-specific instructions or compatibility requirements make it necessary; if kept, it must contain `@AGENTS.md` and no duplicate instructions.

`CLAUDE.local.md` still shadows `AGENTS.md` and is gitignored. Open it with `@AGENTS.md`, or set Claude Project instructions to `claude-md-and-agents-md`.

## Skills and symlinks

Project skills live in `.agents/skills/` and are exposed to Claude through relative symlinks at `.claude/skills/<name>`. On Windows, Git `core.symlinks` must be enabled and Developer Mode may be required.

## Hook test

After extracting material from `AGENTS.md`, give a fresh agent session a task that requires the extracted document. A weak "read when…" hook should be fixed if the session misses the document.
