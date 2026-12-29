# Post ideas

The only list of ideas for posts, with a short description when there is one. Titles are working titles.

- **New idea:** add it under "Ideas", one line is enough.
- **When it gets a draft:** move it to the table of its section, with the PR or the file.
- **When it's published or dropped:** remove it in the same PR.

## Drafts with an open PR

Full first drafts, each in its own PR. They don't depend on each other. The order is the one I would publish them in.

| Post | Idea | PR |
| :--- | :--- | :--- |
| My NAS Is a Git Repo | A home server should be rebuilt from a repo and a backup, not from memory | #459 |
| 19 Containers on a Small NAS | A map of the containers: what each one does, how they connect and how much memory they use | #458 |
| How to Keep the Hard Drives of a NAS Asleep | Telling the apps not to touch the disks isn't enough: don't give them the disk outside a window | #460 |
| Two Disks and No RAID | With two disks at home, a daily copy protects against more real problems than a mirror | #461 |
| Passwords in Git, Encrypted | For a home server, SOPS and age are enough: no need for a secrets server | #462 |
| A Server Can't Tell You It Is Dead | The alert that matters most is the one that you get when nothing arrives | #463 |
| Filing 1,800 Documents With an AI Agent | It worked because the rules were written, the tool enforced the important ones, and the agent could say "I don't know" | #464 |
| My Linux Setup Is a Script | A setup script that you never run is probably broken: test it on a clean machine in every change | #465 |
| One Config for All My AI Agents | Personal rules for agents belong in one private repo, linked into every tool | #466 |

## Drafts in `main`

In `src/content/blog/`, with `draft: true`. The hero agent posts are a series, in this order.

| Post | Idea | File |
| :--- | :--- | :--- |
| Building a Data Engineering Hero Agent | The vision: automate the on-call work, and gain autonomy in stages | `9999-de-hero-agent-vision` |
| The Hero Agent, Stage 1 | A small FastAPI service that receives the failures and never loses one | `9999-de-hero-agent-stage-1` |
| The Hero Agent: Bedrock | From a raw traceback to a summary, a likely cause and a suggested fix | `9999-de-hero-agent-bedrock-summarization` |
| The Hero Agent: Resolution | Track how each failure was solved, and resolve it alone when a rerun works | `9999-de-hero-resolution` |
| Hard Deletes | An incremental extraction never sees a deleted row: three ways to catch them | `9999-hard-deletes` |
| The Value of a Data Engineer When AI Writes the Code | What a data engineer still adds when agents write most of the code | `9999-value-of-a-data-engineer` |
| Be Nice to AI, for Your Own Sake | How we treat AI matters for who we become, not for the AI | `9999-be-nice-to-ai` |

## Started in an old branch

Only an outline or notes, from 2025.

| Post | Idea | Branch |
| :--- | :--- | :--- |
| Delta Lake | How the table format works inside, its features and its maintenance | `f/iceberg_and_delta` |
| Apache Iceberg | The same for Iceberg | `f/iceberg_and_delta` |
| Buying a home in Spain | The timeline, how to compare mortgages, and the taxes | `f/mortgage` |

## Ideas

- **Lightdash instead of Metabase:** dashboards as code, published from Prefect. Most of the material is in `vtasks`.
- **Reviewing the code of agents:** when agents write most of the code, reviewing is most of the work, and it's tiring.
  Promised as a future post in the draft of "The Value of a Data Engineer".
