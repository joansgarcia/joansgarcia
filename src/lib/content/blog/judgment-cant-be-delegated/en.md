---
title: "Judgment can't be delegated: how I build software with AI agents"
description: 'How I maintain and start projects, what code standards I follow, and why I chose this methodology over others.'
topics: ['Claude Code', 'Agent Skills', 'Methodology', 'Software Lifecycle', 'Implementation']
date: 2026-12-25
---

## Introduction

The fear that AI will wipe out our profession often hides something else: resistance to changing habits. The community is split between those who see the end of a career path and those trying to settle into the new pace. I chose to adapt, and this post is about how I'm doing it.

For a while I clung to the pride of "writing real code", until I remembered that programming was never about memorizing syntax. We've spent years jumping between [GitHub](https://github.com), [StackOverflow](https://stackoverflow.com) and [Sourcegraph](https://sourcegraph.com) to put together pieces we didn't have in our heads. Now that reference arrives instantly.

The real risk is letting go of the wheel. Agents are excellent at telling you you're right; if the repo lacks patterns, paradigms or a clear architecture, they repeat the mess until it becomes unmanageable. On client projects, delegating blindly is a mistake. We went from the browser chat to the terminal and then to the editor. It took me a while to take off that blindfold, but the craft only changed speed. There's no need to chase every weekly release: choose a path, your tools and a workflow you can sustain.

## Software Methodology

Between talks and podcasts I came across [Matt Pocock](https://github.com/mattpocock) ([AI Hero](https://aihero.dev)). Before *skills* even existed, he was already defending an uncomfortable idea: agents aren't good on their own; you make them useful with explicit rules and by recording every mistake they make.

I tried alternatives such as RPI and *software factory* setups built around strict determinism, but I don't want to go up to that level yet. I'm interested in the *human in the loop*: staying inside the cycle and setting my own determinism without losing control. On that basis I adapted SDD and the traditional SDLC, leaning on the *skills* from [mattpocock/skills](https://github.com/mattpocock/skills).

### Clarifying the idea (Grill me)

`grill-me` hit hard because forcing the agent to interrogate your idea clears up a lot of ground. The mistake is handing the interview over to it. You're in charge; the agent is a second voice. You decide how far to stretch the scope and where to cut.

Sessions that reach 50 or 60 questions would tire anyone out, but almost nobody asks where the real cutoff was. In the software cycle, this step only defines what you want to build. Confusing it with planning is the first stumble.

### Planning and specifications

The specification (*spec*) summarizes the problem, the user stories and the solution. It isn't a step-by-step technical plan: it clarifies the destination, although *Implementation Decisions* helps narrow down how it will be solved.

My adaptation of `to-spec` is called `writing-specs` and changes two things:

1. **Zero setup dependencies:** it works in any repo with no prior configuration.
2. **No guessing the language or the *tracker*:** it writes the body in the language of the conversation, keeps the headings in English and asks which task manager to use, because GitHub isn't always the destination.

### Splitting into tickets

Breaking the *spec* into small pieces lets you digest the technical decisions the agent makes along the way.

In `to-tickets` I removed the requirement to run `/setup-matt-pocock-skills` and added a step 5 that looks for clues in the repo, summarizes what it found and asks before assuming. I'm not trying to "outdo" Matt's original design —he made it for his own head—, just to adjust mine.

### Implementation

To execute tickets I put together my own version of `implement` from `implement` and `implement-spec` in [mattpocock/skills](https://github.com/mattpocock/skills), adding pieces from [Superpowers](https://github.com/obra/superpowers) (plan execution), the `architect` skill from [Lauren Tan / pstack](https://github.com/cursor/plugins/blob/main/plugins/pstack/skills/architect/SKILL.md) (architectural design) and [ECC](https://github.com/affaan-m/ecc) —specifically [prp-implement.md](https://github.com/affaan-m/ecc/blob/main/commands/prp-implement.md), based on Wirasm's PRPs—.

The changes are aimed squarely at human review:

- **Discovery and reading:** it looks for the *tracker* in `AGENTS.md`, `CLAUDE.md`, `docs/agents/issue-tracker.md` or `git remote` —and if things don't add up, it asks—. It treats tickets as read-only.
- **Work frontier:** in specs or plans with sub-tickets, it first shows the ones with no blockers, proposes a starting point and asks whether to run one or the whole chain.
- **Questions in one round:** it reads the code and the standards before touching anything; it only asks about what the repo doesn't settle and is expensive to reverse (ambiguities, two architectures with their *trade-offs*, or test *seams*).
- **Branches without automatic commits:** if it's on `main`, it opens a branch following the convention (checking with me if there are uncommitted changes). It never *commits* or opens a PR: it leaves the *diff* ready for review.
- **Bounded TDD:** it tests behavior through the public interface at the agreed *seams*, with no tests tied to the implementation and no filler for coverage. If there's no behavior to demonstrate, it skips the test.
- **Wrap-up and report:** once the suite passes, it runs `code-review` (or a clean subagent) against the *spec*, waits to hear which findings to fix and delivers a short report in my language with the branch, tests, decisions made along the way and pending items.

## Anti-slop

It all comes down to judgment. An agent doesn't ship with a solid concept of architecture, patterns or boundaries; if you keep asking for things badly, it will keep writing badly.

> "You're right. And that's how it should be. In this world of constant progress, look for what you like and adapt it to your preferences."
> — Joan Sebastián Castro García, replying to a colleague

Sharing that judgment matters even more if you manage to express what you think.

In a conversation with Matt Pocock ([LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX](http://www.youtube.com/watch?v=MN9dGgmLyso)), Lauren Tan (*poteto*) took the *software factory* debate into a Michelin kitchen: the value isn't in chopping faster, but in sharpening knives, organizing stations and designing the environment.

> As a chef, you're not cooking everything yourself; you're organizing the kitchen, taking care of the ingredients and answering for the final result.
> — Lauren Tan (*poteto*), paraphrased from the conversation with Matt Pocock

Imagine robot cooks throwing peels on the floor or leaving dirty pans around: a 50-page manual won't fix that. You need scales, thermometers, taste tests and separate stations. We've been promoted to chefs: we put down the spatula and stopped slicing tomatoes to decide what goes on the menu, test how customers respond and adjust it. Anyone starting out still needs to understand what happens underneath, practice by building and review with judgment so as not to depend on it blindly.

The Go team also makes this point in [The Go Blog: LLM Era](https://go.dev/blog/llm-era): the value is still in engineering judgment and in the systems that support the code, not in the volume of generated text.

### Coding Standards

My base standard defines what the agent and I keep in mind when writing and reviewing. A file should read like a story with a narrative behind it, not like a puzzle of loose pieces. In the kitchen, these are the separate stations and the thermometers before plating.

- **KISS and DRY:** I prioritize the simplest solution that works, avoid premature optimization and extract real repetition —not speculative abstractions or *copy-paste* that drifts—.
- **Organization:** a single responsibility per file, and splits when size or mixed concerns make it hard to read.
- **File order:** public on top, private at the bottom; methods next to their type, and no interleaving functions with their *helpers*.
  1. *Imports*, grouped and sorted (standard, third-party, internal)
  2. Constants
  3. Types and structures
  4. Public API
  5. Internal *helpers*
- **Comments:** zero filler comments. The code should explain itself through names, types and structure. I only keep a line if something external (library, platform or protocol) forces that behavior, along with licenses or tool directives.

_*NOTE*: This is a base; it's extended per project through the feedback we'll see later on._

### Testing Standards

I lean on [Kent C. Dodds — Write Tests](https://kentcdodds.com/blog/write-tests), but I tighten the practical criteria further. Today I find *unit tests* largely dispensable: agents detect a good share of local failures by themselves, while integration and E2E tests involve the human when validating *features*, *bugs* and *refactors*.

- **The gate:** before writing a test, I name the plausible *bug* it would catch and that types, *linting* or the rest of the tests would miss. Zero new tests is a valid result if it's justified in one line. Coverage is a map, never a goal.
- **Default level:** integration against the public interface and real collaborators; *mocks* only for what can't be controlled (external APIs, payments, email, time or randomness). Unit tests only if there's complex isolated logic that can't feasibly be covered by integration.
- **Valid vs. rejected tests:** a behavior-oriented name, an independent expectation and resistance to *refactoring*. I reject tests that are tautological, coupled to the implementation, merely check presence, redundant or inflated for coverage.

### Rules

Rules bring judgment down to concrete, per-language constraints that shut off bad patterns before the agent repeats them. I maintain that catalog in [joansgarcia/skills — rules](https://github.com/joansgarcia/skills/tree/main/rules).

### Feedback

Real feedback isn't about scolding the agent or inflating `AGENTS.md` with promises nobody reads. If an agent keeps stumbling on the same thing or takes twenty calls to find a file, the fault lies in the environment, not in its goodwill. That's why the `/retro` approach from [Matt Pocock](https://aihero.dev/skills-retro) resonates with me so much: read the log of the difficult session, isolate the concrete friction and propose changes without touching the code blindly.

I only trigger it when the session really hurt —a *bug* that slipped through, endless searches, something the reviewer overlooked— and always under human approval, because aggressive *auto-hooks* break good changes too. In my workflow, the order of the pieces matters:

- **Classify before writing:** what's mechanical goes into a test, *lint*, type or *hook* that actually fails; what's a judgment call goes into the reviewer's standards (`CODING_STANDARDS.md`), never into fattening `CLAUDE.md` or faking memory.
- **Pruning and evidence:** if a rule didn't come from a real moment in the session, it's discarded; if a constraint no longer adds anything, it's deleted.

## Code Review

It still doesn't make sense to stop manually reviewing an agent's code. The base from [Matt Pocock](https://aihero.dev/skills-code-review) separates **Standards** and **Spec** into clean subagents to avoid confirmation bias, adding Fowler's *smells* baseline, the review request from [Superpowers](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) and the approach from [Anthropic](https://github.com/anthropics/knowledge-work-plugins/blob/main/engineering/skills/code-review/SKILL.md).

My adaptation adds a third axis, **Bugs**, because I want to catch failures that would break production before approving a *merge*:

- **Scope limited to the diff:** it pins down the base, touched files and ranges; pre-existing code only counts if the change makes it reachable, and anything the *linter* already enforces is skipped.
- **Three subagents in parallel:** **Standards** (repo rules and *smells*), **Spec** (compliance and *scope creep* against the specification) and **Bugs** (nulls, *races*, *off-by-one*, security, performance and types).
- **Human decision at the end:** a single list grouped by axis and severity, with no invented findings, and I choose what to fix before the tree is touched.

## Conclusion

AI agents don't replace judgment; they expose it. Fundamentals matter more than ever today because the code is the environment the agent works in. Since it has no real memory, a neglected repository accelerates the mess and forces it to repeat the same mistakes.

There's no rigid formula for reading or delegating either. In quick explorations or MVPs it can make sense not to read every line, but when the system grows and you lose the mental model, trying to *prompt* your way out drags you into a spiral that's hard to sustain. That's also why you don't need to buy the hype or the $200 course of the moment: use what works for you, build your own judgment and make something that makes sense for your context.
