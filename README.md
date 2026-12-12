# Agent skills

Use these skills to review a project, explain how it works or prepare images for a launch. Each skill is a folder you can read before you install it.

## Try one skill

From your project directory, install [Rethink](skills/rethink/SKILL.md) for Codex.

```sh
npx skills add rohitg00/skills --skill rethink --agent codex
```

Open the project in Codex and try this prompt.

> $rethink our onboarding flow. Where can a new user get stuck before their first successful run? Review only.

Rethink reads the project history it can access, flags missing evidence and compares possible changes. **Review only** asks for an assessment without edits. The [examples](skills/rethink/EXAMPLES.md) show how to test a change before applying it across a project.

## Choose a skill

| Skill | Location | Purpose |
|---|---|---|
| [Anti-Slop Writing](skills/anti-slop-writing/SKILL.md) | `skills/anti-slop-writing` | [Edit a draft](skills/anti-slop-writing/references/examples.md) for clarity while keeping the author's voice, facts and caveats. |
| Image Generation | `skills/image-generation` | General source-grounded image generation and verification workflow. |
| Product Hunt Launch Images | `skills/producthunt-launch-images` | 4-5 image launch carousel for developer tools and open-source projects. |
| [Social Post Writing](skills/social-post-writing/SKILL.md) | `skills/social-post-writing` | [Adapt one story](skills/social-post-writing/references/examples.md) for different audiences or review a post before publishing. |
| Technical Diagram Image | `skills/technical-diagram-image` | Dense technical architecture/reference diagram image for software projects. |
| Rethink | `skills/rethink` | Recover the original goal and test a simpler way to reach it. |

Run `npx skills add rohitg00/skills --list` to see what the installer finds. Omit `--list` to choose skills and agents interactively.

### Try the image skills

Use an agent with an image generation tool. These prompts use the same project for three different audiences.

**[Release image](skills/image-generation/SKILL.md) for current users**

> $image-generation Make a 16:9 release image from the attached screenshot. Use the headline "Offline mode" and keep the sync controls legible.

**[Launch carousel](skills/producthunt-launch-images/SKILL.md) for new users**

> $producthunt-launch-images Show how to save a document offline, make an edit and reconnect. Use the demo and README to check each step.

**[Architecture diagram](skills/technical-diagram-image/SKILL.md) for contributors**

> $technical-diagram-image Trace one offline edit from local storage to the server. Label the retry path and verify the component names against the repository.

The diagram skill produces a single bitmap. If contributors need to edit the diagram as code, ask for Mermaid instead.

## Research and coding workflows

Two larger projects have their own installation instructions. This repository tracks specific revisions of both as Git submodules.

| Project | Use it when |
|---|---|
| [Internet Research](https://github.com/rohitg00/internet-skill) | You need to search the web and check claims against sources. |
| [Pro Workflow](https://github.com/rohitg00/pro-workflow) | You want to save coding decisions, search project notes or hand work to another session. |

To get the pinned revisions in `external/`, clone with submodules.

```sh
git clone --recurse-submodules https://github.com/rohitg00/skills.git
```

In an existing clone, run `git submodule update --init --recursive`. You can install the skills in [`skills/`](skills/) independently.

## Add a skill

Put the instructions in `skills/<name>/SKILL.md`. Use the folder name as the skill name. Keep examples beside the instructions and link to them with relative paths. Test discovery with `npx skills add . --list` before opening a pull request.

[License](LICENSE) · [Project support](SPONSORS.md)
