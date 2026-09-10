# Agent Skills (AG Kit)

> **Enterprise-Grade AI Coding Agent Toolkit & Skills Library**
> Combines Autonomous Specialist Agents, UI/UX Pro Max Intelligence, and Scientific Engineering Lifecycle Disciplines.

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/skills-271_production-green.svg)](#-skills-catalog-271)
[![Agents](https://img.shields.io/badge/agents-68_specialists-purple.svg)](#-specialist-agents-68)
[![Workflows](https://img.shields.io/badge/workflows-19_slash_commands-orange.svg)](#-lifecycle-workflows--slash-commands)

---

## ⚡ Quick Start

Initialize the full `.agents` framework in any project with a single command:

```bash
npx github:Trung-HUST/agent-skills
```

Or via npm:

```bash
npx agent-skills-init
```

This instantly scaffolds the `.agents/` toolkit (specialist agents, skills, workflows, references, rules) into your workspace, ready for **Antigravity**, **Claude Code**, **Cursor**, **Copilot**, and **Codex**.

---

## 🏗️ Architecture Overview

```
  DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
 ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
 │ /spec│ ───▶ │ /plan│ ───▶ │/build│ ───▶ │/verify│ ───▶ │/review│ ───▶ │ /ship│
 └──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
```

| Component | Quantity | Focus |
|---|---|---|
| **Specialist Agents** | **68** | Role-based autonomous personas (Frontend, Backend, Security, Game Studio Directors, Combat Designers, Level Designers, Audio Leads, QA...) |
| **Production Skills** | **271** | Domain intelligence, UI/UX Pro Max, Game Dev Engines, Pixel Art Studio, Framework experts, and Scientific disciplines |
| **Slash Workflows** | **19** | Development lifecycle commands (`/spec`, `/build`, `/verify`, `/review`, `/webperf`, `/ship`...) |
| **Shared Checklists** | **7** | Quality gates (WCAG 2.2 AA a11y, Definition of Done, Observability, Performance, Security...) |

---

## 🔄 Lifecycle Workflows & Slash Commands

| Command | Action | Key Discipline |
|---|---|---|
| `/spec` | Define what to build | **Spec-Driven Development** (Requirements & boundaries before code) |
| `/plan` | Plan how to build it | **Task Decomposition** (Atomic modules & capability ordering) |
| `/build` | Implement incrementally | **Incremental TDD** (Red-Green-Refactor + atomic commits) |
| `/build auto` | Autonomous implementation | Runs full plan with per-task tests & commits |
| `/verify` | Prove code works | **Execution Proof** (Real test output, error paths, evidence) |
| `/review` | 5-axis quality gate | **Health Audit** (Correctness, Architecture, Security, Perf, Maintainability) |
| `/webperf` | Audit web performance | **Core Web Vitals** (Measure benchmarks before optimizing) |
| `/code-simplify` | Reduce complexity | **Clarity Over Cleverness** (Eliminate dead code & indirection) |
| `/ship` | Deploy to production | **Faster is Safer** (Pre-flight checks, DoD gate, rollback runbook) |

---

## 🧩 Key Skill Highlights

### 🎮 Game Development & Studio Architecture
- **Cross-Engine Mastery**: Godot 4.x, Unreal Engine 5.x, Unity 6.x, Web (Three.js/Phaser/PixiJS), Bevy, and Roblox Luau.
- **`gamedev-router`**: Auto-detects engine fingerprints and gameplay mechanics to load matching skills dynamically.
- **Genre Playbooks**: `fps-shooter` (hitscan, recoil patterns, bloom/spread, TTK, enemy AI), `rpg`, `platformer`, `roguelike`, `tower-defense`, `survival-crafting`.
- **Game Mechanics & Polish**: `game-ai` (Behavior Trees & Utility AI), `game-feel` (juice, screen shake, hit-stop), `shader-programming`, `physics-tuning`.
- **Studio-in-a-Box (CCGS)**: 49 specialized game agents, Game Design Documents (GDD), automated balance checking (`balance-check`), asset audits, and milestone gates.

### 👾 Pixel Art & 2D Game Assets Studio
- **`pixel-art-studio`**: Deterministic, code-drawn pixel art using Python/Pillow (`pixelstudio.py`). Hue-shifted ramps, limited palettes (Lospec), dithering, selective outlines, animations (idle/walk/attack), and engine sprite-sheet exports.
- **`generate2dsprite` & `generate2dmap`**: AI generation + automated chroma-key transparency, frame splitting, feet anchoring, animated GIFs, and engine atlas packaging.
- **`generating-dot-assets`**: Procedural dot matrix graphics and retro arcade asset generation.

### 🎨 Production Web UI & Design Intelligence
- **`frontend-ui-engineering`** *(Addy Osmani)*: Production-quality UI development eliminating generic "AI slop" and emphasizing top-tier composition patterns, real design system compliance, and WCAG 2.2 AA accessibility.
- **`web-design-guidelines`** *(Vercel Labs)*: Official Vercel interface design guidelines covering typography scale, spacing hierarchies, contrast, and micro-interactions.
- **`react-best-practices` & `react-view-transitions`** *(Vercel Labs)*: React 19 performance patterns, Server/Client component boundaries, and app-like View Transitions.
- **`ui-ux-pro-max`**: Design intelligence engine featuring 192 reasoning rules, 79 styles, 160+ palettes, and BM25 search.
- **`shadcn-ui` & `tailwind`**: Clean implementation of Tailwind CSS v4 and accessible Radix primitives.

### 🔬 Scientific Engineering Disciplines
- **`doubt-driven-development`**: Fresh-context adversarial review; actively disproving non-trivial code before committing.
- **`source-driven-development`**: Grounding every implementation decision in authoritative official documentation and citations.
- **`spec-driven-development`**: Structured PRD, capability maps, and acceptance criteria before writing code.
- **`interview-me`**: Interactive Socratic requirement interrogation to uncover root intent and eliminate ambiguity.
- **`context-engineering`**: Token economics, context pruning, and drift prevention for long agent sessions.

### 🛡️ Security, Testing & DevOps
- **`vulnerability-scanner` & `security-and-hardening`**: OWASP Top 10, secret scanning, input sanitization.
- **`observability-and-instrumentation`**: OpenTelemetry, structured logging, distributed tracing, and metrics.
- **`deprecation-and-migration`**: Strangler Fig pattern, zero-downtime database & code migrations.
- **`shipping-and-launch`**: Production release gates, canary deployments, rollback runbooks.

---

## 📄 License

MIT © [Trung-HUST](https://github.com/Trung-HUST)

