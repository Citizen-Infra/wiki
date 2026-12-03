---
title: Public AI
description: AI built and governed as public infrastructure — like libraries, parks, or the power grid — instead of being owned by a handful of private companies.
---

**Public AI is the idea that artificial intelligence can and should be a form of public infrastructure** — closer to libraries, parks, electricity, water, or the internet than to a private product. It's less an organisation than a movement: a growing group of researchers, national labs, and nonprofits who think a powerful general-purpose technology shouldn't be controlled entirely by a few profit-maximising companies.

## Not corporate, not just open-source

The security technologist **Bruce Schneier** draws the sharpest line. If we want to use AI for democracy, he argues, we need *trustworthy* AI, and the market won't supply it on its own. What's needed isn't a corporate model the public is free to use, nor a corporate model licensed by government, nor even an open-source model: it's **a public model built by the public, for the public** — with political accountability, not just market accountability, and free for anyone to build on. The point of government, on this view, is to create the social trust a society runs on; making AI trustworthy is part of that job.

This connects public AI to the wider argument that [knowledge is a commons](/concepts/the-commons/): today's large models are trained on humanity's shared knowledge, so the value they create arguably belongs to the whole of society rather than to whoever [enclosed](/concepts/enclosure/) it.

## What it looks like in practice

- **The Public AI Inference Utility** — a nonprofit platform that hosts public AI models behind a free chat front-end and a developer API, backed by donated compute from partners worldwide. The aim is an option that is publicly accessible, publicly accountable, and *permanent* — "a highway that can't disappear tomorrow." It's fiscally sponsored by [Metagov](/concepts/modular-politics/) and funded by Mozilla, the Future of Life Institute, and the Center for Cultural Innovation.
- **Apertus**, built by the **Swiss AI Initiative** (EPFL, ETH Zurich, and the national supercomputing centre CSCS), is the flagship public model: fully open (weights, data, and training recipe), released under a permissive licence, at 8-billion and 70-billion-parameter sizes. It's deliberately multilingual, with effort spent on low-resource languages like Swiss German and Romansh, and trained only on permissively-licensed data — narrowing what its builders call the "compliance gap," the supposed quality cost of *not* training on copyrighted material.

## Public input on Switzerland's AI

The **[Swiss National AI Dialogue](https://dialogue.publicai.ch/)** invites people in Switzerland to share what they find useful or concerning about AI and what they want its builders to know. Its homepage connects that input to Apertus and promises an open public report. Change.org and Metagov, doing business as Public AI, operate the dialogue; its terms name the Swiss National AI Initiative, Collective Intelligence Project and Swiss {ai} Weeks as deliberation partners.

Participation is open to adults aged 18 or over and does not require an account. The optional AI interviewer runs on Apertus. This is an experimental engagement exercise, not a government project or a binding vote: the [participation terms](https://dialogue.publicai.ch/swiss-national-ai-dialogue/terms) do not guarantee any governmental action. The promised report and any resulting changes to AI development should be assessed separately.

The site's “anonymous” label needs a practical qualification. Submissions may be publicly visible with a participant's canton. The privacy notice describes browser identifiers, technical data, research-partner sharing and possible international processing. Avoid putting personal details into an answer, and read the notice before participating. The [toolkit](/toolkit/decide-together/) links to the dialogue.

## The bet, and the objection

As models get small enough to run on a laptop or phone, why build a shared utility at all? The honest answer is that *most people won't* self-host, just as most people don't run a web server from their phone even though they could. So a genuinely public, non-terrible option has to exist — and stay public — or the default falls back to corporate control. Public AI is meant as a counterbalance: infrastructure whose direction is set by [democratic governance](/concepts/democratising-ai/), not only by an expansionist market logic.

"Public" can also mean ownership rather than infrastructure: holding governing equity in the big private labs through democratic institutions, the route One Project's [Global AI Assembly](/concepts/democratising-ai/) proposal takes. The two senses converge — a public option you can use, and a public stake in the systems you can't avoid.

For the case that this counterbalance is urgent — that the current design of AI actively [weakens democratic institutions](/concepts/does-ai-weaken-institutions/) — see the critique. For the different things "democratising AI" can mean, see [democratising AI](/concepts/democratising-ai/).

## Ownership, design and the ability to leave

Georg Diez and Felix Beer argue that public ownership alone cannot make an information system democratic. Its categories, permissions and workflows also shape what officials can see and which decisions people can challenge. Moving the same architecture into public hands—or hosting it domestically—does not by itself change those choices.

They distinguish three dimensions of public infrastructure:

- **Architecture:** what becomes visible, which options appear and where people exercise discretion.
- **Governance:** who sets the purpose, inspects or changes the system, answers for it and hears challenges.
- **Ownership:** who holds the assets and rights, where dependencies form and whether alternatives and exit remain possible.

Their proposed starting point is the democratic capacity people need: to know, deliberate, decide, act, contest and learn. Different jobs and institutions may need different designs. This is an argument for making alternatives possible and comparable, rather than a validated blueprint for one public-AI system.

Supplier dependence is one practical question within that argument. In a comment on the essay, **Peter McCann Strain** proposes checking, before a contract is signed, whether an institution can export its records, reproduce past decisions, preserve appeal rights and keep a service running while changing suppliers. These are a reader's proposed tests, not evidence that a particular procurement meets them. Tang's [planned hand-back](/concepts/six-pack-of-care/#invite-it-hold-it-accountable-retire-it) applies a related principle at community scale.

## Fund participation alongside the infrastructure

The Citizens' Track on AI's report from September 2026 roundtables in San Francisco and New York argues that **public AI and public participation need support together**. Tim Davies describes work with Iswe Foundation bringing organisations and funders into discussion about participatory, democratic and community-led AI governance. The report connects local capacity-building with public voice in emerging international AI-governance forums.

Its five messages include a growing field of participation experiments, the need to fund participation alongside public-interest technology, and the importance of treating AI governance as part of wider democratic organising. It also calls for funders and communities to learn together which approaches build public agency, while democratic norms are still being established. These are the report's arguments and proposals, not an evaluation proving that a particular funding strategy has changed AI governance. Its warning about capture connects to the distinction between [eliciting preferences and sharing control](/concepts/democratising-ai/#preferences-are-not-control).

## Mapping the alternatives, layer by layer

Public AI is one answer among several to the concentration of AI. The Decentralization Research Center's [*Alternatives to Concentrated AI*](https://thedrcenter.org/research/alternatives-to-concentrated-ai) (Samuel Vance-Law and Kyle Bligen, October 2026) maps the others. Drawing on 36 interviews held between April and August 2026, it walks the AI "stack" one layer at a time and pairs each layer with alternatives, from open designs to working systems:

| Layer | Where power concentrates | Alternatives the report maps |
|---|---|---|
| Hardware | Fabrication and advanced packaging | Open instruction sets and accelerator designs |
| Compute | Capital, scarce chips, energy | Distributed training, federated learning, public compute |
| Data | Access and governance | Community licences, data stewardship, cooperatives |
| Models | Closed weights | Open weights, fully open construction, models for underserved languages |
| Inference and access | Who may study, audit or build on systems | Privacy-preserving access; cooperative and public provision |
| Agents | Identity, accountability, coordination | Verifiable identity, open standards |
| Governance | Who sets the rules, for whom | Subsidiary and plural governance |

Its four findings: concentration need not be the endpoint of a general-purpose technology; the alternatives do not need to match the frontier to be useful; chip manufacturing and frontier-scale training remain concentrated, but working systems exist at every other layer; and most of the alternative sits outside the safety debate about a few frontier systems. It includes three case studies written by their builders: OpenMined, the Ethereum Foundation's work on an open trust layer for AI agents, and Civic AI (see the [6-Pack of Care](/concepts/six-pack-of-care/)). The DRC advocates for decentralisation, and the report says it is not a case for open frontier weights; policy recommendations are promised in a separate 2027 report.

## Sources

- Tim Davies, [*Accelerating inclusive, democratic and community-led governance of AI: Mobilising Resources and Coordinating Action*](https://citizens-track.org/2026/10/05/mobilising-resources-for-democratic-ai.html), Citizens' Track on AI (5 October 2026). Five messages from September roundtables with Iswe Foundation.
- Georg Diez and Felix Beer, [*The Infrastructural Transformation of the Public*](https://informationaldemocracy.substack.com/p/infrastructural-transformation-public), Informational Democracy (22 August 2026), including [Peter McCann Strain's comment](https://informationaldemocracy.substack.com/p/infrastructural-transformation-public/comment/326944819).
- Bruce Schneier, remarks on public AI and trust — Collective Intelligence Project "Democratic AI" panel, 2024: [youtube.com/watch?v=OQxMGMB5kL8](https://www.youtube.com/watch?v=OQxMGMB5kL8)
- Public AI Inference Utility & Apertus community Q&A, 2025: [youtube.com/watch?v=vgFB9opxRKs](https://www.youtube.com/watch?v=vgFB9opxRKs)
- "Apertus: a fully open, transparent, multilingual language model" — ETH Zurich / EPFL / CSCS, September 2025: [ethz.ch](https://ethz.ch/en/news-and-events/eth-news/news/2025/09/press-release-apertus-a-fully-open-transparent-multilingual-language-model.html)
- [publicai.co](https://publicai.co/)
- [Swiss National AI Dialogue](https://dialogue.publicai.ch/) and its [Terms of Use and Privacy Notice](https://dialogue.publicai.ch/swiss-national-ai-dialogue/terms) — public input on AI in Switzerland; participation rules, data use and limits on official influence.
- Samuel Vance-Law and Kyle Bligen, [*Alternatives to Concentrated AI: A Layer-by-Layer Map of What Is Being Built*](https://thedrcenter.org/research/alternatives-to-concentrated-ai), Decentralization Research Center (October 2026).
