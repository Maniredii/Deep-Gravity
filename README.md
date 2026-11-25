# DeepGravity 🚀

> **The Model-Aware AI Token & Quota Optimizer for Google Antigravity & Gemini CLI.**  
> Automatically reduces token consumption by **80%–90%**, eliminates redundant transcript re-sends, pins subagent models to cost-effective tiers, and protects your plan limits across all workspaces.

---

## ⚡ The Problem: Why Antigravity Quotas Deplete Quickly

Developers often hit Google Antigravity rate limits or daily plan quotas unexpectedly. This happens because of 5 silent token multipliers built into agent loops:

1. **Quadratic Cumulative Re-Sending**: Antigravity re-sends the *entire conversation history* on every single prompt turn. If an agent executes 5 single-tool commands over 5 sequential turns, the entire transcript is sent 5 times over.
2. **The "Inherit" Pro Quota Trap**: By default, subagents inherit the parent model (`inherit`). When running a session on `pro`, any spawned subagent uses `pro` plan quota for simple grep, file searching, and syntax checks—burning through premium limits.
3. **Terminal Output Flooding**: Unconstrained commands like `npm test`, `flutter build`, or raw `git log` dump hundreds of lines into the transcript, permanently bloating every future turn.
4. **Inactive System Plugin Overhead**: Having domain plugins active (e.g. biology, chemistry, genomics) when doing web/mobile engineering injects over 30 unused skills into the system prompt, costing **2,000–5,000 tokens on every single turn**.
5. **Full File Rewrites**: Rewriting full files rather than applying surgical string edits doubles token expenditure.

---

## 🎯 What DeepGravity Does

DeepGravity deploys **machine-wide, always-on rules** and a **zero-dependency modular CLI** to enforce strict token economics:

- **Parallel Tool Batching**: Forces independent tool calls into a single turn, eliminating up to 85% of redundant context re-sends.
- **Model-Aware Subagent Tiering**: Pins subagents to `flash_lite` (searches/tests) and `flash` (component edits), strictly forbidding `pro` inheritance for routine tasks.
- **System Prompt & Plugin Pruning**: Easily disables inactive domain plugins with one command, immediately reclaiming ~2,250 tokens per turn.
- **Bounded Line Windowing**: Limits file reads to narrow `StartLine`/`EndLine` ranges (max 50–100 lines).
- **Log Suppression**: Enforces pipe-filtered and quiet command execution.
- **Lossless Context Compaction**: Generates session checkpoints before `/compact` so you can clear context without losing project state.

---

## 🚀 Quick Start (Zero Setup Needed)

Run globally across all workspaces on your machine via `npx` using any of these commands:

```bash
npx deepgravity
# or
npx deepgravity-token-saver
# or
npx dg-saver
```

*This automatically configures your global `~/.gemini/GEMINI.md`, `~/.agents/rules/`, and user skills.*

---

## 🛠️ CLI Command Reference

### 1. Health Diagnostics & Grading
Run a complete environment audit across rules, plugins, and MCP servers:
```bash
npx deepgravity doctor
```
Outputs a 0–100 score with a letter grade (e.g. `100/100 [GRADE: A+ (Optimal Token Preservation)]`).

### 2. Lossless Session Checkpoint (Before `/compact`)
Before typing `/compact` in Antigravity, save your active git status, branch, and deliverables:
```bash
npx deepgravity checkpoint
```
Generates `.antigravity-checkpoint.md` in the project root so context can be restored immediately after compaction.

### 3. Apply Targeted Plugin Profiles
Instantly disable plugins that are unrelated to your current project:
```bash
npx deepgravity profile minimal   # Disables science/bio plugins (saves ~2,250 tokens/turn)
npx deepgravity profile mobile    # Keeps Flutter/Android active, disables science
npx deepgravity profile web       # Keeps DevTools/Web active, disables mobile & science
npx deepgravity profile full      # Re-enables all installed plugins
```

Or prune all science plugins in one shot:
```bash
npx deepgravity prune-science
```

### 4. Estimate Token Baseline & Savings
Analyze your system prompt footprint and active per-turn savings:
```bash
npx deepgravity estimate
```

### 5. Review Model Tiers & Quota Economics
Display rate limit profiles and optimal task allocations for `pro`, `flash`, and `flash_lite`:
```bash
npx deepgravity models
```

### 6. Project-Specific Installation
If you want to commit token-saver rules to a specific repository to protect your entire team:
```bash
npx deepgravity project
```
*Creates a `GEMINI.md` at your repository root.*

### 7. Clean Cache & Crash Dumps
Purge stale crash files and task execution logs from `~/.gemini`:
```bash
npx deepgravity clean
```

### 8. Harden `.gitignore`
Automatically adds token-heavy AI cache and build directories to `.gitignore`:
```bash
npx deepgravity gitignore
```

### 9. Verify Status
```bash
npx deepgravity status
```

---

## 📊 Antigravity Model Economics Matrix

| Tier | Engine | Quota Weight | Optimal Task Allocation |
| :--- | :--- | :--- | :--- |
| **`pro`** | Gemini 2.5 / 1.5 Pro | **Highest** (Strictest RPM/TPM limits) | Coordinator role, complex architecture, cross-file deadlock solving |
| **`flash`** | Gemini 2.5 / 1.5 Flash | **~5x–10x cheaper** | Standard component edits, unit test authoring, standard bug fixing |
| **`flash_lite`** | Gemini Flash-Lite | **~20x–30x cheaper** | File searches, directory trees, git status, syntax checks, test logs |

---

## 📦 How to Publish This Package to NPM

1. **Log in to NPM**:
   ```bash
   npm login
   ```
2. **Publish the Package**:
   ```bash
   npm publish --access public
   ```
3. **Run from Anywhere**:
   ```bash
   npx deepgravity
   ```

---

## 📄 License
MIT License. Created by Mani Reddy for the developer community.
