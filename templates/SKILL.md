---
name: antigravity-quota-saver
description: >-
  Actionable guide, rules, and protocol for optimizing AI usage limits and token budgets in Google Antigravity.
  Use when users report hitting plan rate limits, quota limits, slowdowns, high token usage, or want to extend
  their subscription quota across coding tasks, subagents, and chat sessions.
---

# Antigravity Super Token Saver Protocol

This skill provides an exhaustive guide and automation protocol to prevent quota exhaustion and reduce token consumption in Google Antigravity by 80-90% through model-aware optimization.

## Model-Tier Quota Mechanics

Google Antigravity operates on distinct model tiers with dramatically different token and quota costs:

| Model Tier | Quota Consumption | Rate Limits (RPM / TPM) | Recommended Role in Antigravity |
| :--- | :--- | :--- | :--- |
| **`pro`** | **Highest (1.0x baseline)** | Strictest (easy to hit hourly limits) | High-level system architecture, complex multi-file refactoring, coordinator role |
| **`flash`** | **~5x - 10x lower** | High | Standard feature writing, unit test authoring, localized bugfixes |
| **`flash_lite`** | **~20x - 30x lower** | Ultra-high | File searching, grep, git checking, syntax linting, test log inspection |
| **`inherit`** | Matches parent | Matches parent | **Avoid when parent is Pro** to prevent burning premium quota on routine work |

## The Subagent Model Routing Protocol

When delegating tasks via `invoke_subagent`:
1. **Mechanical & Read-Only Tasks**: Always pass `Model: "flash_lite"`.
   - File trees, grep searches, reading logs, verifying unit test passes.
2. **Standard Implementation Tasks**: Always pass `Model: "flash"`.
   - Writing tests, creating isolated UI widgets, refactoring single files.
3. **Complex Architectural Tasks**: Only pass `Model: "pro"` when requested.

## Model-Adaptive Compaction Schedule

- **Sessions on `pro`**: Context must be compacted every **4-6 turns**. Output generation tokens on Pro cost 3x-4x more quota, making rambling outputs and long histories extremely expensive.
- **Sessions on `flash`**: Context can be compacted every **8-10 turns**.

## Core Savings Checklist

- [x] Unused plugins pruned via `npx antigravity-token-saver prune-science` (saves ~2,250 tokens per prompt).
- [x] Subagents pinned to `flash_lite` or `flash` (saves ~80% of subagent quota).
- [x] Bounded line reading (`StartLine`/`EndLine`) enforced.
- [x] Terminal command outputs filtered (`| Select-Object -First 20`, `--quiet`).
- [x] Checkpoint saved via `npx antigravity-token-saver checkpoint` before running `/compact`.
