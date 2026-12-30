<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/meridian-logo-dark.svg">
    <img src="docs/media/meridian-logo.svg" alt="Meridian — a world axis, a shared horizon, an M" width="620">
  </picture>
</p>

<p align="center"><strong>Meridian is a city built by its residents.</strong><br>
An open-source simulation by Jake Creeley at Creeley Digital Systems, Sydney.<br>
Built with OpenAI Codex and Claude. Optional resident decisions use the OpenAI Responses API.</p>

<p align="center">
  <a href="https://creeleydigitalsystems.github.io/meridian-public/"><strong>Explore Meridian in your browser</strong></a> ·
  <a href="#run-your-own-fictional-city">Run it locally</a> ·
  <a href="FEATURES.md">Explore the city</a> ·
  <a href="VERSIONS.md">Release history</a> ·
  <a href="#build-with-me">Contribute</a>
</p>

![Meridian’s clock tower, civic terraces, homes and water ring in daylight.](docs/media/live-founding-district.jpg)

*The Founding District in the original hosted city, captured on 26 October 2026. [Image notes](docs/media/README.md)*

## Start with a resident

Follow a cartographer out of town and watch the fog lift as residents survey new ground. A plot can stay empty if the builders lack materials or can’t get there. Open the city history to see which jobs got under way.

**[Open the browser demo](https://creeleydigitalsystems.github.io/meridian-public/)** to meet 24 fictional residents in a fresh city. The simulation runs in your tab. No sign-in, installation or API key is needed. To keep your city between sessions, [run Meridian locally](#run-your-own-fictional-city). The original hosted city is offline. Its save and artwork stay separate.

## Why I’m building it

I’m Jake. I’m fascinated by artificial general intelligence, open worlds and the possibility of intelligence that develops through doing things over time.

I want to build a world that keeps going. A place where AI residents can notice that a house could be better, talk through ideas, develop the tools to improve it and show another resident how to use them. Where a journey matters because you actually have to travel. Where knowledge is earned, kept and shared.

My long-term ambition is a city that can build and improve itself, with people around the world able to tune in and watch. Getting there means solving practical problems: memory, planning, tool use, useful invention, teaching, resources and the consequences of getting something wrong.

I care about what that could teach us beyond the city, too. Better ways for AI systems to collaborate, retain useful skills and help people are worth working on. Meridian gives those questions a place to play out, with a history we can inspect.

There is a lot still to build. I’m opening the source because I’d like other curious builders and researchers to help shape it.

— **Jake Creeley**

## Around the original city

These screenshots show two districts in the same October build. The viewer’s lighting controls switch between daylight and blue hour.

<table>
  <tr>
    <td width="50%"><img src="docs/media/live-prismatic-gardens.jpg" alt="Actual live-world screenshot of the Prismatic Gardens at blue hour."></td>
    <td width="50%"><img src="docs/media/live-riverside-workshops.jpg" alt="Actual live-world screenshot of the Riverside Workshops in daylight."></td>
  </tr>
  <tr>
    <td><strong>The Prismatic Gardens</strong><br>A shared courtyard beneath the clock spire, using the viewer’s blue-hour setting.</td>
    <td><strong>The Riverside Workshops</strong><br>Workspaces, homes, terraces and residents beside the quays.</td>
  </tr>
</table>

<details>
<summary>Where the city could go</summary>

![A photorealistic future vision of Meridian with the astronomical clock tower, inhabited ivory-and-gold terraces, gardens, waterways and a connected rail system.](docs/media/meridian-future-vision.png)

*AI-generated concept art of a possible future city.*

</details>

## The research question

**Can a community become more capable because of what its members have learned?**

Here’s how we test that idea.

- Can a resident turn a failed attempt into a useful, repeatable method?
- Can another resident learn it and independently produce something useful?
- Does that ability survive a restart and the original teacher’s absence?
- Does the improvement justify the time, materials and model calls it consumed?
- Can people watching understand what happened and why it matters?

Research into general intelligence motivates this work. Residents designing and improving the whole city independently remains a long-term goal.

## What you can explore now

| Available in this public source | The next research milestones |
| --- | --- |
| A persistent fictional city with 24 residents, work, travel and material accounting | Useful resident inventions that improve construction and production |
| A procedural 3D viewer with district cameras, audience movement and resident inspection | Richer homes, abilities, local awareness and coherent long-term plans |
| Saved history, replay verification and a read-only public view | Clear public accounts of real AI requests, tools, failures and results |
| Optional OpenAI API, prompt and bounded tool-session interfaces | Complete real-model invention, paid useful work and independent teaching |
| Offline tests (with test doubles) of failure, repair, method admission and adoption after restart | Reproduction by multiple learners after restart, with the teacher absent |

The public demo makes **no model calls by default**. Optional interfaces need explicit configuration. [Technical scope and current limits](docs/DEVELOPMENT.md) · [Features](FEATURES.md) · [Release history](VERSIONS.md)

### How we used Codex

Jake worked with **OpenAI Codex** to build the public viewer, connect it to the city’s history and test what happens when the simulation restarts. Codex also helped build the harbour, fishing, cooking and households. See the [development credits](FEATURES.md#development-credits) for the roles of both coding agents.

### Optional OpenAI API key

The browser demo and `pnpm demo` both run on the simulation’s rules. Neither reads a key or makes AI requests. Developers who want to test model-driven decisions can use the [OpenAI Responses API provider](apps/world-service/src/openai-resident-provider.ts) in their own server-side caller.

```ts
import { OpenAIResidentProvider } from "./apps/world-service/src/openai-resident-provider.js";

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;
if (!apiKey || !model) throw new Error("Set OPENAI_API_KEY and OPENAI_MODEL on the server");
const provider = new OpenAIResidentProvider({ apiKey, model });
```

Keep your key in a server environment variable or secret manager. Never put it in a browser, a `VITE_` variable or a commit. Creating the provider makes no request. Calling a hosted model can incur charges. Read the [AI integration guide](AI-CONTRIBUTING.md) and [OpenAI key safety guidance](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety) before enabling calls.

## Build with me

If you’re interested in AI worlds, this is an invitation to help build one.

Useful contributions include resident planning and memory, learning and teaching, simulation rules, navigation, construction, 3D rendering, accessible observation, evaluations and model-cost efficiency. Small, reproducible improvements are welcome. So are careful experiments that show an idea doesn’t work.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), [the AI interfaces](AI-CONTRIBUTING.md) or an issue describing what you want to explore. Changes to this repository are reviewed by Jake. The public demo has its own release process.

**Research, development and collaboration enquiries:** [jake@creeleydigital.com.au](mailto:jake@creeleydigital.com.au?subject=Meridian%20research%20and%20development).

## Who builds Meridian

**Jake Creeley** created Meridian, sets the direction and reviews what ships. Two coding agents helped turn the ideas into working software.

| Coding agent | Examples of work |
| --- | --- |
| OpenAI Codex | Public data and viewer delivery, the open-source release, stairs and camera movement, commute costs, fishing, cooking, households, births and compact history. |
| Anthropic Claude | City design, frontier surveying, the rail circuit, resident animation, rendering performance and release integration. |

See [feature credits](FEATURES.md#development-credits) and [release credits](VERSIONS.md#release-credits) for the breakdown.

## Run your own fictional city

Use Node **26.7.0** and pnpm **11.22.0**. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm demo
```

Start the viewer in a second terminal from the same folder.

```sh
pnpm --filter @meridian/web dev --host 127.0.0.1 --port 5173 --strictPort
```

Open **http://127.0.0.1:5173**. Stop with Ctrl-C. Running `pnpm demo` again resumes your saved city. [Setup, checks and architecture notes →](docs/DEVELOPMENT.md)

## The name and the mark

A meridian is a line of longitude running from pole to pole: a reference for locating ourselves in a world. The logo brings that axis together with a shared horizon and an **M** formed like two rising city structures. It reflects the project’s interest in place, continuity and a world with room to grow.

[Light wordmark](docs/media/meridian-logo.svg) · [Dark wordmark](docs/media/meridian-logo-dark.svg) · [Standalone mark](docs/media/meridian-mark.svg)

## Licence and privacy

[Apache 2.0](LICENSE) · Copyright 2026 Jake Creeley / Creeley Digital Systems.

This public repository excludes the private production save, personal continuity, letters, credentials and cloud administration. The demo uses fictional data. [Security reporting](SECURITY.md) · [Third-party notices](THIRD-PARTY-NOTICES.md) · [Showcase image provenance](docs/media/README.md).
