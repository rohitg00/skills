---
name: claim-check
description: Checks factual claims against the source material behind a release, README, benchmark, slide or post. Use when asked to verify wording, find unsupported numbers, check whether a demo proves a promise or decide what can be said publicly.
---

# Check a claim before it travels

A real measurement can turn into a false promise in a headline. Find exactly where the wording outruns the evidence.

> $claim-check Does our offline demo support "Never lose a draft"? Review only.

If the demo shows a draft surviving one page reload, that supports recovery on reload in the tested setup. It tells you nothing about closing the browser, deleting site data or switching devices.

## Work from the proposed wording

1. Read the actual copy, including headings, captions and labels. Identify the audience and the version being described. If there is no copy, use the claim in the request. Ask for it only when the subject is unclear.
2. Split statements that could be true independently. Keep the original words for each. Start with the most consequential promises, including numbers, comparisons, availability and guarantees.
3. Trace each claim to the closest available evidence. For behavior, try the documented path in a safe environment. For a reported result, find the original data and method. For a quote, find the original speaker and context. Cite the path and symbol, URL and section, or recording time.
4. Try one case that could disprove a broad statement. Check a different input, a limitation in the docs, a failed run or an excluded group. Respect access limits. Do not publish, spend money or alter production data to test a claim.
5. Compare scope. Check the version, environment, population, time window and units. Recalculate numbers from the inputs. Preserve uncertainty. A plan, a code path and a successful run support different statements.

Use [worked cases](examples.md) when measurements, demos or conflicting versions make the boundary hard to see.

## Decide what the evidence supports

| Finding | Meaning | Next move |
|---|---|---|
| Supported | Direct evidence covers the wording and scope. | Keep the claim and its source. |
| Too broad | The evidence supports only a narrower claim. | Name the missing condition or narrow the wording. |
| Contradicted | Reliable evidence rules out the claim as written. | Show the counterexample and correct the claim. |
| Unverified | Evidence is missing, inaccessible or inconclusive. | Name the smallest check that would settle it. |

If two sources disagree, compare their revisions and measurement methods before choosing. A failed setup leaves the behavior unverified. It does not prove the feature is broken.

## Return a useful decision

For one claim, answer directly and cite the evidence. For several, give one row per claim with the finding, evidence and action. Lead with anything that changes the publishing decision. Identify any material you could not inspect.

For review only, stop at the findings. When revision is requested, give the smallest supported wording. Carry the essential qualification into the headline if readers might see it alone. Keep private evidence and internal links out of public copy.

If the user only wants a style edit, keep the facts intact and skip the audit.
