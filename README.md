<div align="center">

# pi-worker

**Cheap DeepSeek workers for coding. Your best model stays in charge.**

A small [Pi](https://pi.dev) package that makes DeepSeek V4.1 Flash a better coding worker,<br>
with four working rules, free web search and free code search.

![Pi package](https://img.shields.io/badge/Pi-package-111111)
![DeepSeek V4.1 Flash](https://img.shields.io/badge/DeepSeek-V4.1_Flash-4D6BFE)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-2ea44f)

[Quick start](#quick-start) · [Results](#results) · [Web search](#web-search) · [Run on a server](#run-on-a-server) · [Safety](#safety)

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

You need [Pi](https://pi.dev) and an [OpenCode Go](https://opencode.ai/docs/go/) key.

```bash
pi install git:github.com/r-witz/pi-worker
pi auth login opencode-go
```

Give it a job:

```bash
pi --model opencode-go/deepseek-v4.1-flash:high -p "Fix the failing test in src/parser"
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

## Run on a server

Give the workers their own user on another machine, and they keep going after you disconnect.

**1. Set up the worker user.** After the quick start, make DeepSeek the default model and let Pi wait through rate limits. This replaces the user's Pi settings:

```bash
cp ~/.pi/agent/git/github.com/r-witz/pi-worker/settings.json ~/.pi/agent/settings.json
pi install git:github.com/r-witz/pi-worker
sudo loginctl enable-linger "$USER"   # or run it as root for this user
```

**2. Start a job.** It returns at once and runs in the background:

```bash
systemd-run --user --collect --unit=job-parser \
  --working-directory="$HOME/my-project" \
  -p RuntimeMaxSec=40min \
  -p StandardOutput=truncate:"$HOME/parser.out" \
  -p StandardError=truncate:"$HOME/parser.log" \
  pi --session-id parser -p "Fix the failing test in src/parser"
```

**3. Come back later.** The answer is in `parser.out`. If that file is empty, the job failed and `parser.log` may say why.

**4. Send corrections.** Run the same command with a new message. The same `--session-id` and directory continue the job with everything the worker already knows.

> [!TIP]
> Give each job its own copy of the project. On OpenCode Go, about 12 workers at once is a safe limit.

<details>
<summary>Use another provider</summary>

<br>

Log in with `pi auth login <provider>`, then change both `defaultProvider` and `defaultModel` in `~/.pi/agent/settings.json`. The same model can have another name there: `pi --list-models deepseek` shows them all.

Always keep `defaultProvider`. Without it, Pi ignores the model you chose and picks its own.

</details>

## Safety

> [!WARNING]
> Workers run commands without asking, and web pages can contain hostile instructions. For unattended work, use a separate user or a container, and only give it keys you can afford to lose.

For pure research, take the shell away:

```bash
pi --tools web_search,web_fetch,code_search -p "Which SQLite backup method is safest under load?"
```
