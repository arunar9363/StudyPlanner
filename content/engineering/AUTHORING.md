# Writing the engineering courses

Source for three StudyDesk courses: `ai` (AI Engineering, Python), `fullstack` (AI Full Stack Developer, TypeScript) and `java` (Java Software Engineering). `syllabus.txt` fixes every chapter and topic. A build script turns the files into offline course pages.

These are **courses**, not interview preparation. Never mention interviews, interviewers or "commonly asked questions". Teach people to build things that work.

## Reader and voice

The reader is an Indian student or early-career developer, often reading in a second language, on a phone. They know nothing about the subject in chapter 1 and can work on a real team by chapter 24.

- Simple English. Short sentences. Common words. Define each technical term the first time you use it.
- Speak to the reader as "you". No filler, no motivation talk, no "in this chapter we will".
- Explain the idea with an everyday picture first, then the exact meaning, then the code.
- Use Indian examples: a tiffin service, train bookings, UPI payments, a kirana shop, college fees. Vary them.
- Use only things taught in earlier chapters, or explain them on the spot.
- Plain text only. No Markdown, HTML or emoji. Plain hyphens, never an em dash.

## Current versions (December 2026)

Check every API in official documentation before you use it. Your memory is older than these releases.

- Python 3.13 or later, uv, Pydantic 2, FastAPI, pytest, scikit-learn 1.x, PyTorch 2.x, pandas, LangGraph 1.x. Python `mcp` SDK 2.x.
- Node.js 24 or later, TypeScript 7, React 19, Next.js 16 (App Router), Tailwind CSS 4, Zod 4, AI SDK 7 (package `ai`), Drizzle ORM, Better Auth, Vitest, Playwright, PostgreSQL with pgvector.
- Java 25 LTS, Spring Boot 4.1 (Spring Framework 7, Jakarta packages, JUnit 6), Maven, Spring AI 2.x if released (check).
- MCP specification 2026-07-28: stateless, no sessions and no initialize handshake.

Name a version only where it changes what the reader types. Never quote prices, context sizes, benchmark ranks or "the best model". Say where to check. Do not write model names in code: read them from an environment variable or the shared helper.

## Shared helpers, so chapters agree

- `ai` course, file `llm.py`, built in chapter 9 and used by later chapters: `ask(prompt: str, system: str = "", max_tokens: int = 1000) -> str`; `ask_json(prompt: str, schema: type[BaseModel]) -> BaseModel` (added in chapter 11); `embed(texts: list[str]) -> list[list[float]]` (added in chapter 12). The model name comes from the environment variable `MODEL`. Chapter 9 shows the wrapper with one official provider SDK and explains that only this file changes for another provider.
- `fullstack` course: `lib/model.ts` exports `model` for the AI SDK, and is created in chapter 15. `lib/db.ts` exports `db`, created in chapter 12. `lib/auth.ts` exports `requireUser()`, created in chapter 13.
- `java` course: from chapter 16 the running example is an order service for a tiffin business, package `com.tiffin.orders`, with `Order`, `OrderController`, `OrderService` and `OrderRepository`.

## Chapter files

Path `chapters/<course>-<from>-<to>.json`, a JSON array of chapters:

```json
{
  "n": 6,
  "goal": "train a small model, test it fairly and say whether it is good enough.",
  "lesson": ["paragraph", "paragraph", "paragraph", "paragraph"],
  "topics": [{ "name": "Features and labels", "what": "Features are the inputs. The label is the answer to predict.", "explain": "...", "tip": "..." }],
  "examples": [{ "title": "Train and test a model", "lang": "python", "code": "...", "output": "...", "explain": "..." }],
  "table": { "title": "...", "head": ["...", "..."], "rows": [["...", "..."]] },
  "lab": { "title": "Predict late deliveries", "steps": ["...", "..."], "result": "What the reader should see when it works." },
  "remember": ["...", "...", "..."],
  "mistakes": ["...", "...", "..."],
  "task": "A small assignment without step-by-step help.",
  "questions": [{ "q": "...", "options": ["...", "...", "...", "..."], "answer": 2, "why": "..." }],
  "prompt": "An instruction for an AI tutor, written as the learner.",
  "links": [{ "name": "scikit-learn: Getting started", "url": "https://scikit-learn.org/stable/getting_started.html" }]
}
```

- `goal` finishes "By the end, you can". Starts lower case, ends with a full stop.
- `lesson`: 3 or 4 paragraphs of 45 to 100 words. The picture and the problem it solves; how it works step by step; what professionals do and where it goes wrong.
- `topics`: exactly the syllabus topics, same names, same order. `what`: one line of up to 18 words. `explain`: 40 to 90 words with a tiny example. `tip`: one or two sentences on how it is used at work.
- `examples`: 2 or 3 code examples that build on each other. `lang` is one of python, javascript, typescript, tsx, html, css, java, sql, bash, json, yaml, xml, dockerfile, properties, text. Complete enough to run or paste, 8 to 40 lines, every line 70 characters or fewer, short comments. `output` only when you ran it or are certain. `explain` is 25 to 70 words. When the file name matters, put it in the title.
- `table`: optional, 2 to 4 columns, 4 to 10 rows, short cells. Use it to compare choices.
- `lab`: 4 to 8 steps that a reader can do on a normal laptop, free of cost where possible.
- `remember`: 3 to 5 short rules. `mistakes`: exactly 3, each with the fix.
- `questions`: exactly 5 with 4 options, easy to hard, testing understanding. `answer` starts at 0. Spread the positions over at least 3 places. Do not refer to options by letter.
- `links`: 2 to 4 official pages (documentation, specification, standards body) that you opened or saw in search results.

## Project files

`projects/<course>.json`: an array of exactly 4 projects, one for each level in order. Each: `{ "level", "title", "brief", "steps": [6 to 8], "done": [4 or 5 checks that prove it works], "stretch" }`. Project 4 is the capstone and joins the skills of the whole course.

## Before you finish

- Run every example that can run here: Python 3.11, Node 22 and JDK 17 are installed. Do not install packages. For code that needs a package or newer version, check each call against the official documentation.
- Run `node scripts/engineering/validate.mjs chapters/<file>.json` from the repo root until it prints "Content is valid".
