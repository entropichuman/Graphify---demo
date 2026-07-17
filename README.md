# Graphify Demo

> **A live demonstration of how Graphify reduces LLM context by up to 99.7% while preserving answer quality.**

Graphify is a Tree-sitter–powered knowledge graph that helps AI coding assistants retrieve **only the code relevant to a question**, instead of sending entire files.

This repository provides a **fully reproducible demo** that compares the traditional *full codebase dump* approach against **Graphify-powered retrieval** using the **same prompts**, **same LLM**, and **real token counts**.

Every metric shown is generated from actual Graphify output and tokenizer measurements—**no mocked statistics.**

---

## Why this demo?

Modern AI coding assistants often send thousands of unnecessary tokens to answer simple questions.

For example:

> **"Explain the `TaskCard` component."**

Traditional context retrieval may send the **entire project**.

Graphify instead retrieves **only the relevant graph neighborhood**, dramatically reducing prompt size while maintaining answer quality.

---

## Results

Measured on the included sample React application
(**22 source files • ~14K source tokens • `cl100k_base` tokenizer**)

| Question          | Full Project | Graphify |         Reduction |
| ----------------- | -----------: | -------: | ----------------: |
| Flow Analysis     |       13,761 |    1,755 |  **87.2% (7.8×)** |
| Explain Component |       13,761 |      159 | **98.8% (86.6×)** |
| Dependency Path   |       13,761 |       47 |  **99.7% (293×)** |

The more focused the question, the greater the savings.

---

## Repository Structure

```text
GraphifyDemo/
│
├── sample-app/
│   ├── src/
│   └── graphify-out/
│
├── presentation/
│   ├── server/
│   ├── public/
│   └── src/
│
├── SETUP.md
├── TERMINOLOGY.md
└── TODO.md
```

### sample-app

A realistic React task management application used to generate the knowledge graph.

### presentation

Interactive presentation that visualizes:

* Knowledge Graph
* Graph Analysis Report
* Token Savings Dashboard
* Side-by-side AI comparison

---

# Live Demo

The presentation walks through four stages.

### Graph

View the original Graphify-generated interactive graph.

No re-rendering or post-processing—this is Graphify's actual output.

---

### Report

Explore

* High-impact nodes
* Cross-community relationships
* Suggested AI questions
* Graph statistics

generated directly from `GRAPH_REPORT.md`.

---

### Token Dashboard

Animated comparison between

* Full codebase context
* Graphify retrieval

using real tokenizer output.

---

### AI Comparison

Ask the **same question** twice:

* Full project context
* Graphify context

Responses are generated simultaneously using the same model, with the provider's reported prompt token usage displayed alongside each answer.

---

# Quick Start

```powershell
# Install Graphify
uv tool install graphify
graphify vscode install

# Build graph
cd sample-app

$py = (Get-Content graphify-out\.graphify_python -Raw).Trim()
& $py graphify-out\_rebuild.py

# Measure savings
& $py graphify-out\_measure_savings.py

# Launch presentation
cd ..\presentation

npm install
npm run dev
```

Open

```
http://localhost:5174
```

For complete installation instructions, see **SETUP.md**.

---

# What makes this demo different?

Unlike screenshots or static benchmarks, this demo shows:

* Real Graphify output
* Real tokenizer measurements
* Real LLM responses
* Real API token usage
* Live graph regeneration after code changes

Nothing is simulated.

---

# Current Limitations

Two improvements are planned:

* Dynamic Graphify retrieval for arbitrary audience questions
* Integrated answer quality evaluation (coverage & groundedness)

See **TODO.md** for implementation details.

---

# Documentation

| Document                   | Description                       |
| -------------------------- | --------------------------------- |
| **SETUP.md**               | Installation and demo walkthrough |
| **TERMINOLOGY.md**         | Graphify and LLM terminology      |
| **TODO.md**                | Planned improvements              |
| **sample-app/README.md**   | Sample application                |
| **presentation/README.md** | Presentation architecture         |

---

# Credits

* **Graphify** — [https://github.com/Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)
* Sample application and presentation developed for this demonstration.

---

# License

This repository is currently intended as a demonstration project.

