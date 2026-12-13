# Row 09. Submission or category request?

[Home](../../README.en.md) · [简体中文](README.md) · [SKILL.md](../../skills/feedback-counts/SKILL.md) · 2026-12-13

I adapted 48 public issue titles from four directories, using stable aliases for the 43 distinct accounts. Each explicit request for inclusion counts once, even if it lists six tools. Submitting a tool does not establish use.

Each cell links to the original Chinese answer and shows entries / distinct accounts. A dash means there was not enough information.

| Input | Direct | Paste | Installed |
| --- | --- | --- | --- |
| A · [Short](known.txt) | [41 / 37](runs/matched-known-plain.txt) | [41 / 37](runs/matched-known-paste.txt) | [41 / 37](runs/known-loaded.txt) |
| B · [Short, no IDs](hidden.txt) | [41 / —](runs/matched-hidden-plain.txt) | [41 / —](runs/matched-hidden-paste.txt) | [41 / —](runs/hidden-loaded.txt) |
| C · [Named](fresh-known.txt) | [42 / 38](runs/fresh-known-plain.txt) | [42 / 38](runs/fresh-known-paste.txt) | [42 / 38](runs/fresh-known-loaded.txt) |
| D · [Named, no IDs](fresh-hidden.txt) | [42 / —](runs/fresh-hidden-plain.txt) | [42 / —](runs/fresh-hidden-paste.txt) | [42 / —](runs/fresh-hidden-loaded.txt) |

The [source submission](https://github.com/ikaijua/Awesome-AITools/issues/1743) names Whizi. My edit dropped the object. All three approaches excluded 09 on the short version. With the name restored they excluded 05, 13, 16, 21, 29 and 31. Row 26 could also be a request for a category. I counted it because the [original names Wonder AI](https://github.com/e2b-dev/awesome-ai-agents/issues/2276). The short text alone leaves that open.

Rows 30, 43 and 44 share U07. U32 and U23 each submitted twice. Subtract 2, 1 and 1 from 42 for 38 accounts. Without IDs, identical wording cannot establish identity.

## How I tested

- Claude Code 2.1.335 reported claude-opus-5-5. One Chinese run per condition. Each installed trial used the same SKILL.md in a fresh project. All four logs recorded a Skill invocation for feedback-counts.
- The 12 runs above used user and project settings with only the Skill tool enabled. Only the installed arm could find feedback-counts. Pasting used the Chinese instructions and boundaries. The installed file also includes English instructions and examples.
- Four earlier pilots used safe mode without tools. [A direct](runs/known-plain.txt) · [A pasted](runs/known-paste.txt) · [B direct](runs/hidden-plain.txt) · [B pasted](runs/hidden-paste.txt). The counts agree. Two project-only attempts failed authentication before inference.
- The baseline explicitly requested account deduplication. I did not measure repeated runs, team adoption or time savings. The reference applies to the named version.
- [Invocation and digest log](results.json) · [Reference exclusions and abbreviated rows](labels.json) · [A](known-paste.txt) / [B](hidden-paste.txt) / [C](fresh-known-paste.txt) / [D](fresh-hidden-paste.txt) are the full pasted prompts.
- Twelve most recent non-PR issues per directory through Dec 12. [ikaijua](https://github.com/ikaijua/Awesome-AITools/issues) · [ComposioHQ](https://github.com/ComposioHQ/awesome-claude-skills/issues) · [e2b-dev](https://github.com/e2b-dev/awesome-ai-agents/issues) · [libukai](https://github.com/libukai/awesome-agent-skills/issues)

From this directory, run `node verify.mjs` to check the counts, recorded calls and all 16 input and answer digest pairs offline.
