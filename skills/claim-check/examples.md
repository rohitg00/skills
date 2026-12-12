# Worked cases

The inputs here are illustrative. Each finding follows only from the material in that case.

## A faster import

**Proposed headline**

> Imports take 40% less time for everyone.

**Evidence**

A benchmark records median times of 50 seconds before the change and 30 seconds after it. Both runs use the same 10,000-row CSV on one laptop. There is no data for other formats or machines.

**Finding**

Too broad. The reduction is (50 - 30) / 50 = 40%. The comparison covers elapsed time under one set of conditions. It does not describe every customer's experience.

**Supported wording if requested**

> Median import time for our 10,000-row CSV fell from 50 to 30 seconds on the test laptop.

## A feature shown in a demo

**Proposed caption**

> Drafts sync across devices while you're offline.

**Evidence**

At 00:18 the presenter disables networking on one laptop. At 00:35 a draft survives a page reload. At 00:50 the presenter reconnects. No other device appears.

**Finding**

Unverified for cross-device sync. The visible result supports local recovery after a reload. Test with a second device and observe the draft before and after reconnecting. Check the same draft ID on both devices.

## A release note that is ahead of the release

**Claim**

> Version 2.1 includes JSON export.

**Evidence**

The default branch has an export command. The tagged 2.1 binary rejects it, the 2.1 help lists only CSV, and the release history first lists JSON in 2.2.

**Finding**

Contradicted for 2.1. The current branch answers a different question. Cite the tested binary version and the release entry for 2.2. A download failure alone would leave this unverified.

## A number without a baseline

**Claim**

> Completion improved by 10%.

**Evidence**

A report gives 60% last quarter and 70% this quarter for comparable cohorts.

**Finding**

The increase is 10 percentage points. Relative to 60%, it is about 16.7%. Prefer the two rates and the period. Do not silently switch between absolute and relative change.
