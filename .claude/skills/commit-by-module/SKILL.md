---
name: commit-by-module
description: Use ONLY when the user explicitly invokes it (e.g. "/commit-by-module", "commiteá por módulo", "one commit per module"). Groups the pending git changes by module/feature-area and creates one commit per module, each with an English Conventional Commit message. Never run automatically, proactively, or as part of any other commit/push request — invocation ONLY.
---

# Commit by Module

Split the pending git changes into **one commit per module**, each with a clean **English** Conventional Commit message. This is a manual command — only run it when the user directly invokes this skill. Do not trigger it from ordinary "commit this" requests.

## What counts as a "module"

The module becomes the commit **scope**. Derive it from each changed file's path:

| Path | Module (scope) |
|---|---|
| `src/components/<area>/**` | `<area>` (e.g. `about-us`, `team`, `home`, `layout`, `ui`, `practice-area`, `contact`) |
| `src/app/<route>/**` | `<route>` (same name as its component area when one exists) |
| `src/app/api/**` | `api` |
| `src/app/{layout,page,providers}.tsx`, `globals.css` | `app` |
| `src/lib/**` | `lib` |
| `src/i18n/**` | `i18n` |
| `src/data/**` | `data` |
| `public/**` | `assets` |
| root config (`package.json`, `next.config.ts`, `tsconfig*`, `eslint*`, etc.) | `config` |
| `.claude/**` | `claude` |

Fallback: use the first meaningful path segment. One file belongs to exactly one module (its own path) — never spread a file across commits.

## Workflow

1. **Read state**: `git status --porcelain` (covers modified, staged, and untracked). If clean → report "nothing to commit" and stop.
2. **Determine scope**: default = all pending changes. If the user passed module names or paths as arguments, limit to those.
3. **Group** the files by module using the table above.
4. **Briefly list the plan** (module → files → proposed `type(scope): subject`), then proceed — no blocking confirmation (the user already invoked the skill).
5. **Commit each module, one at a time**, in this order: shared/low-level first (`i18n`, `lib`, `data`, `ui`), then feature areas, then `app`/`config`. For each:
   - Stage ONLY that module's paths: `git add <explicit paths>`. Inspect its diff to pick the right type and write the body.
   - `git commit` with the message format below.
6. **Push** only if the user explicitly asked (or passed `push` as an argument): `git push`. Otherwise do not push.
7. **Report**: `git log --oneline -n <count>` of the new commits, and confirm the tree is clean (or list anything intentionally left out).

## Commit message format

Conventional Commits, **English**, body wrapped ~72 cols:

```
<type>(<scope>): <subject ≤50 chars, imperative, no trailing period>

<what changed and WHY; bullet the notable items>

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
```

Pick `<type>` from the dominant nature of the module's diff:

| Type | When |
|---|---|
| `feat` | new section/component/behavior |
| `fix` | bug fix |
| `style` | visual / responsive / markup only, no behavior change |
| `refactor` | restructure, no behavior change |
| `perf` | performance improvement |
| `chore` | deps, tooling, housekeeping |
| `build` | build system / config that affects the build |
| `docs` | docs / markdown |
| `test` | tests only |

Subject: imperative mood, lowercase after the colon, no period. e.g. `feat(about-us): add responsive section carousels`.
Body: omit only when the subject is fully self-explanatory; for multi-file modules, always include a short body.

## Guardrails

- **Stage explicitly per module.** Never `git add -A` / `git add .` — that bleeds changes across scopes. Add only the current module's paths.
- **One scope per commit.** Never merge two modules into one commit. You MAY split a single module into multiple commits if it contains clearly unrelated changes (e.g. a `feat` and an unrelated `fix`), but never combine scopes.
- **No push unless asked.** Committing ≠ pushing.
- **No branch unless asked.** This repo commits directly to the current branch; do not create one on your own.
- **English only**, even though the user may instruct you in Spanish.
- Quote test/lint output honestly if you run any; do not claim verification you didn't do.

## Common mistakes

- Bundling unrelated pre-existing changes into a feature commit → group strictly by path, each module separate.
- Subject > 50 chars or in past tense → keep it short and imperative.
- `git add .` then per-module commits → impossible to separate cleanly; stage paths explicitly.
- Pushing because the last session pushed → push only on explicit request this invocation.
