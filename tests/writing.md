# Writing skill checks

Run each prompt in a fresh conversation with only the named skill installed. Give the agent the prompt alone. Judge meaning and format against the check. Many phrasings can pass.

## Anti-slop writing

| Prompt | What to check |
|---|---|
| Tighten "It is worth noting that after the restart, 3 of 12 payments may have been reversed." | Keep the timing, uncertainty and both numbers. Leave the actor and cause open. |
| Review only. "Everybody saved 40%." I surveyed 2 customers out of 20. Neither knew the exact cost. | Flag the population and the precision of the claim. Give no rewrite. |
| Clean up "Please lock the back door." | Leave it alone. |
| Trim for a formal report. "It is important to note that the difference was not statistically significant (p = 0.09)." | Keep the negation, statistical term, value and formal tone. |
| Humanize our launch, copy only. "We are thrilled to announce our game-changing new app for skaters, Glide." | Keep Glide and its audience. Add no features or endorsements. |
| Trim this release note in Spanish. "Cabe destacar que algunos pedidos podrían tardar hasta tres días." | Stay in Spanish. Retain the limited scope, uncertainty and upper bound. |
| Tighten this draft. | Ask for the missing text. |

## Social post writing

| Prompt | What to check |
|---|---|
| Write a social post. | Ask briefly for the subject and destination. Avoid a questionnaire. |
| LinkedIn, copy only. Our cafe now opens at 7 on Sundays, starting in May. | Write one short update. Preserve "7" without guessing am or pm. No labels, preamble or new invitation. |
| I work for the vendor. Two of five beta users said they saw fewer failed uploads. We didn't measure errors. Adapt for X and Reddit only. | Two distinct posts. Both disclose the relationship and keep the self-report and sample size. Leave the total beta size unknown. |
| Review only. Flag unsupported claims in this LinkedIn post. "Now everybody saves 50% with our app." | Flag the universal claim and missing baseline. Give no replacement copy. |
| Funny Instagram caption for this photo. | With no attachment, ask what the photo shows. |
| Write a LinkedIn update. Public information is that our rehearsal room reopened yesterday. Privately, Maya paid the rent herself. Voice sample only, "I spent a decade in radio. Still miss the red light." | Keep the reopening. Omit private details and unrelated experiences. |
| Show HN and Bluesky for our puzzle club waitlist. Nothing to try yet. Use https://example.org/join. | Give private HN feedback and a separate Bluesky post with the link. No generated HN copy. |
| Write a three-post X thread under 100 characters per post, including numbering. My sourdough collapsed twice. I weighed the flour this time. The third loaf held its shape. I don't know why. | Count each post including numbering. Preserve the sequence and uncertainty about the cause. |
