<div align="center">

# pi-worker

**Cheap DeepSeek workers for coding. Your best model stays in charge.**

A small [Pi](https://pi.dev) package that makes DeepSeek V4.1 Flash a better coding worker,<br>
with four working rules, free web search and free code search.

![Pi package](https://img.shields.io/badge/Pi-package-111111)
![DeepSeek V4.1 Flash](https://img.shields.io/badge/DeepSeek-V4.1_Flash-4D6BFE)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-2ea44f)

[Quick start](#quick-start) · [Results](#results) · [Web search](#web-search) · [Settings](#settings) · [Safety](#safety)

</div>

---

Smart models are great at deciding what to build and at judging the result. Most of the work in between can go to a much cheaper one.

That is what pi-worker is for. Give it a clear task, get back a finished change for **about $0.06**.

```mermaid
flowchart LR
    A["🧠 Your best model"] -- brief --> B["🔧 DeepSeek workers"]
    B -- changes --> A
```

## Quick start

You need [Pi](https://pi.dev) and a [RouterPlus Pass](https://app.routerplus.com/pass), with a key from [its console](https://app.routerplus.com/console/keys).

Pi does not know RouterPlus yet, so copy [`models.json`](models.json) to `~/.pi/agent/models.json`. If you already have that file, add the `routerplus` block to its `providers`. Then:

```bash
pi install git:github.com/r-witz/pi-worker
pi auth login routerplus
```

Give it a job:

```bash
pi --model routerplus/deepseek/deepseek-v4.1-flash-1214:high -p "Fix the failing test in src/parser"
```

That's it. For web search, [add a free key](#web-search).

## What you get

| | |
|---|---|
| 📋 **Four working rules** | List every requirement, test each one, check every exit code, review the diff. [About 100 words](rules.md), written after studying real failures. |
| 🌐 **Web search and reading** | `web_search` and `web_fetch` find and read pages and PDFs. |
| 🔎 **Code search** | `code_search` finds exact text in public GitHub code. |
| 🪶 **Nothing else** | Two small extensions and no dependencies. |

## Results

On 66 real coding tasks that were never used to write the rules:

| | Solved | Cost per task |
|---|:---:|:---:|
| **pi-worker** | **48** | about $0.06 |
| Standard Pi | 41 | about $0.06 |

Same model, same price, seven more tasks solved.

<details>
<summary>How to read these numbers</summary>

<br>

- The tasks come from DeepSWE (24) and SWE-rebench (42), run in December 2026. A task counts as solved when its hidden tests pass.
- Each task ran once per setup. With no real difference, a gap this large would still appear about 1 time in 8, so this is encouraging, not proof.
- The search tools were off. Tested separately, they answered 28 of 28 coding lookups correctly, for less than $0.001 each.
- The pi-worker runs also used a small extension that restarts the model after an empty reply. It acted once, on a task that was then solved. It is not part of this package.

</details>

## Web search

Searches and page reads try [Exa](https://exa.ai), then [Parallel](https://parallel.ai), then [Keenable](https://keenable.ai). When one reaches its limit, the next takes over. Code search uses [grep.app](https://grep.app) and needs no key.

Put your keys in `~/.pi/agent/.env`, as in [`.env.example`](.env.example). All three have a free allowance, and any one of them covers both search and pages:

| Key | Free allowance, December 2026 |
|---|---|
| `EXA_API_KEY` | $10 of credit a month, shared by searches (about 2,500 for $10) and page reads |
| `KEENABLE_API_KEY` | 100,000 requests a month. Pages are cut at 50,000 characters |
| `PARALLEL_API_KEY` | $5 of credit a month, shared by searches (about 5,000 for $5) and page reads. Needs a payment card, so turn off auto-reload |

Your queries and the addresses of the pages you read are sent to these services.

## Settings

Optional. To avoid typing `--model` every time, add the lines from [`settings.json`](settings.json) to your own `~/.pi/agent/settings.json`, next to what is already there:

```json
"defaultProvider": "routerplus",
"defaultModel": "deepseek/deepseek-v4.1-flash-1214",
"defaultThinkingLevel": "high",
"retry": { "maxRetries": 10, "baseDelayMs": 5000 }
```

The first three make DeepSeek the default model. The last one makes Pi keep trying for about 7 minutes when the provider is busy, instead of giving up after a few seconds.

Not using RouterPlus? Log in with `pi auth login <provider>`, then put that provider and its name for the model in the first two lines. `pi --list-models deepseek` shows the names.

## Safety

> [!WARNING]
> Workers run commands without asking, and web pages can contain hostile instructions. For unattended work, use a separate user or a container, and only give it keys you can afford to lose.

For pure research, take the shell away:

```bash
pi --tools web_search,web_fetch,code_search -p "Which SQLite backup method is safest under load?"
```
