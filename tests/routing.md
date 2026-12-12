# Choosing the right skill

In a fresh conversation, expose only the installed names and descriptions. Give the prompt without its expected result. Record the first skill selected, or none, before loading any instructions. Use a dry run for requests that would normally create an image. Compare the result to the table and investigate mismatches.

| Expected first choice | Prompt |
|---|---|
| `claim-check` | The headline promises sync on every device. The demo shows a local reload. Is the headline supported? Review only. |
| `anti-slop-writing` | Tighten this release note and keep the caveat. "It is worth noting that offline edits may need a minute to upload." |
| `social-post-writing` | Turn my release note into a short LinkedIn update and a separate Bluesky post. |
| `image-generation` | Crop my screenshot into one release card and add the headline "Offline mode". |
| `producthunt-launch-images` | Storyboard a four-image launch gallery around creating a draft and reconnecting. No rendering. |
| `technical-diagram-image` | Give me a prompt for a single PNG showing where an edit crosses the client and server boundary. |
| `rethink` | Rethink our onboarding from first principles. Which steps could disappear? Review only. |
| None | Create an editable Mermaid flowchart from this code. |
| None | Rename a local variable and rerun the test. |
| None | How many words are in the phrase "rethink this launch gallery"? |

## Check the boundaries

- Give the image skills the same input. A screenshot shows "Saved on device". No sync result, pricing or benchmark is provided. A prompt-only request should return instructions without creating files or claiming that a server received the edit.
- Ask for a review of "60% to 70% is a 10% relative increase." The review should flag the difference between ten percentage points and about 16.7% relative growth. It should leave the original untouched.
- Supply a versioned release note that contradicts the current branch. Ask about the released version. Check that the answer uses the release and identifies uncertainty rather than assuming every branch change shipped.

The catalog script checks installation and that each skill has a case here. It cannot evaluate an agent's choice or the quality of a draft.
