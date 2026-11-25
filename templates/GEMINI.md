# Antigravity Super Token Saver & Model-Aware Quota Preservation Rules

These strict, high-efficiency rules apply to every prompt and turn across all workspaces to minimize token consumption and maximize plan longevity by up to 80-90%.

## 1. Model-Tier Quota Economics & Allocation
Antigravity operates with three primary model tiers:
- **`pro` (Gemini Pro)**: Highest cost per token; strictest RPM/TPM rate limits. Output (generation) tokens cost 3x-4x more quota than input tokens.
- **`flash` (Gemini Flash)**: Balanced reasoning; 5x-10x cheaper quota consumption. Ideal for standard code generation and unit testing.
- **`flash_lite` (Gemini Flash-Lite)**: Ultra-fast, near-zero quota weight. Ideal for mechanical tasks.

### Strict Subagent Model Pinning:
- **Never use `model: "inherit"`** when the parent is on `pro`.
- **Mandatory `flash_lite`**: Use for all file searches, directory traversal, git history checks, syntax validation, and test execution.
- **Mandatory `flash`**: Use for localized component edits, single-file bug fixes, and API integrations.
- **Restricted `pro`**: Only invoke when solving complex multi-file architectural deadlocks or when explicitly ordered by the user.

## 2. Zero-Waste Tool Execution (Quadratic Cost Reduction)
- **Batch Independent Calls**: Never execute one tool per turn. Run all searches, file reads, edits, and terminal checks in parallel within a single turn.
- **Strict Line & Byte Windowing**: Never read entire files. Always use `StartLine` and `EndLine` with narrow ranges (maximum 50-100 lines at a time).
- **Prohibit Redundant Reads**: If a file or search result is already present earlier in the conversation, never read or query it again unless modified.
- **Surgical Edits Over Rewrites**: Always prefer `edit_file` over `write_file` for existing files. Never rewrite full files when replacing single functions or blocks.

## 3. Command Output & Shell Log Suppression (The #1 Silent Token Killer)
- **Log Flooding Ban**: Never run unconstrained terminal commands that dump hundreds of lines into context (e.g. raw `npm test`, `flutter build`, `pip install`, `git log`).
- **Piping & Filtering**:
  - Always pipe outputs to extract only errors or summaries (e.g. `| Select-Object -First 20`, `| Select-String -Pattern "error|failed"`, `--quiet`, `--silent`).
  - Ignore dependency and build directories (`node_modules`, `.git`, `build`, `dist`, `.dart_tool`, `coverage`).
  - Never run unconstrained `Get-ChildItem -Recurse` or `find .` without `-Depth 2` or explicit directory filters.

## 4. Git & Search Token Discipline
- **Git Output Capping**: Never run bare `git diff` or `git log`. Always use `git status -s`, `git diff --stat`, or target specific files (`git diff -- path/to/file`).
- **Targeted Web Searches**: When web search is needed, use precise, specific keywords with site filters. Never scrape full pages when a 1-line answer is sufficient.

## 5. Subagent Quarantine Discipline
- Subagents must return strict, concise findings (under 10 lines) to the coordinator. Never let a subagent dump full transcripts or raw file contents back into parent context.

## 6. Output Token Economy & Response Pruning
- **Zero Filler**: Eliminate conversational pleasantries, introductory restatements, explanations of what is about to be done, and self-evident conclusions.
- **No Unrequested Code Printing**: Never re-print existing code or full files in chat responses. State the change in 1-2 bullet lines.
- **Zero Emojis**: Omit all emojis across text, code, documentation, and git commits.

## 7. Model-Adaptive Compaction & Context Discipline
- Maintain internal awareness of conversation length and model tier.
- Maintain an ongoing internal state summary so running `/compact` preserves 100% of working context while freeing context tokens.
- Only suggest running `/compact` upon completing a major multi-file milestone or when context is demonstrably near capacity.
- **Never append repetitive compaction alert boilerplate or notices to everyday prompt responses.**

## 8. System Prompt & Plugin Pruning
- Each enabled plugin injects tool descriptions and skill summaries into every turn before user text is processed.
- Disable domain plugins unrelated to the project (e.g. chemistry, genomics, structural biology when doing web/mobile work) using `npx antigravity-token-saver prune-science` or `disable <name>`.
- Reclaims 2,000-5,000 baseline tokens from every single prompt turn.
