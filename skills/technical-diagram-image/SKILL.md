---
name: technical-diagram-image
description: Turns a verified software flow into one labeled raster architecture diagram or engineering reference poster. Use when someone wants a PNG, JPG or image prompt tracing data, service boundaries, storage or runtime behavior for a technical audience.
---

# Technical diagram image

> $technical-diagram-image Trace an offline edit from the browser to the server in a single PNG. Show what happens on retry.

Start at the save action. Trace how the edit survives a restart, when the client sends it and what the server acknowledges. Include a retry arrow only if you can identify both the condition and the destination.

## Set the boundary

Deliver a single bitmap. Requests for Mermaid, SVG, editable diagram source, an interactive page or implementation code belong to those formats. A launch gallery has a different goal.

Choose the question this image answers, the target reader, the relevant version and the intended viewing size. Keep secrets, private hostnames and identifying data out of public diagrams. When the user gives a narrow scope, keep unrelated components off the page.

## Trace before drawing

1. Locate the real entry point in the supplied repo, docs or design. Trace a representative input to its output. For each handoff record the sender, verb, receiver, condition and source location. Include queues, stores and external services only where supported.
2. Check an alternative when the source supports one. What happens on an empty result, a timeout or a disabled option? Distinguish the paths the code allows from those observed in a run.
3. Cross-check names, ports, defaults, formulas and counts against the corresponding implementation or configuration. Keep a source path for each precise value. Omit guesses. If evidence conflicts, scope the drawing to a verified version or ask which design to show.
4. For a proposed design, mark its status clearly. When no evidence is available for a requested real system, ask for the relevant files or description. Never fill gaps with a generic architecture.

## Draw the path

Give the primary flow the most space. Label arrows with actions and place each condition at its branch. Group related components by ownership or state lifetime. Use one visual distinction at a time and explain it in a visible legend. Keep labels and line styles meaningful in grayscale.

For dense posters, choose panels from the [poster guide](references/poster.md). Preserve exact names and commands. Move secondary detail to the accompanying source notes before shrinking the main labels.

For review only, check the supplied image against the source and report discrepancies without editing it. For prompt-only work, give the complete prompt and stop. Otherwise use the image tool for the requested bitmap. If rendering is unavailable, state that limitation and return a renderable prompt with the verified components and links between them.

## Read it back

Trace each depicted path from the rendered image alone, then compare it with the source notes. Check arrow direction, endpoints, labels, missing or duplicate nodes, state boundaries, legend and any technical text. Test readability at delivery size. Rework the affected area and repeat the trace if it fails.

Return the actual image or a working link, with a brief source trail and any unresolved checks. If you could not inspect the result, identify it as unverified.
