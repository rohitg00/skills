# Storyboarding a product launch

## Decide what earns a frame

For a short sequence, combine the action and result in one view. Use a split view only when both states are available and large enough to compare. For a longer set, separate the technical mechanism from the outcome if that distinction matters to buyers.

| Product | Evidence worth showing | Common mistake |
|---|---|---|
| Editor | A real selection, action and saved change | Making up toolbar controls |
| CLI | A short command and its actual first result | Inventing a flag or truncating the command |
| Integration | Data at the source and its destination | Treating a listed integration as enabled by default |
| Database or infrastructure | A trace or architecture boundary with a clear consequence | Equating local operation with zero cost |
| Measured improvement | A scoped before and after from the same benchmark | Comparing different workloads or omitting the baseline |

If a benchmark belongs in the gallery, put its unit and scope beside the value. Keep the source label readable. When the caveat will not fit, choose a different proof point. A known result from a small trial stays a small trial.

## Keep the set consistent

Extract the type, spacing, corner treatment and accent color from approved materials. Without a guide, use a neutral canvas that makes the actual product surface easy to inspect. Keep commands in a monospace face. Use captions outside the UI. Give any semantic color a stable meaning and pair it with a word or shape.

Prefer an unaltered crop for a screenshot. A generated frame may change values or labels even when prompted to preserve them. Compare the final control names, selected states and values with the original. If the tool cannot preserve essential details, use the original capture where possible and flag the limitation.

## Worked sequence

Consider a fictional app called Fold. The supplied captures show a document named "Field notes", a "Saved on device" indicator and the same edit marked "Synced" after reconnecting. The guide says to open a document and choose "Make available offline". No performance or pricing data is available.

For each frame, use the supplied capture, wide canvas, dark blue title above the crop and a light background. Keep all UI labels verbatim. The descriptive instructions belong in the prompt, outside the visible copy.

1. **Cover.** Use the headline "Edit offline with Fold". Place the edited "Field notes" document in the center. Keep the product name and the first edited line visible.
2. **Action.** Use "Save on this device". Crop around the changed line and "Saved on device". Keep enough of the title bar to identify the document.
3. **Evidence.** Use "Reconnect and sync". Show the same line and the "Synced" indicator from the later capture. Avoid any claim about speed or conflict resolution.
4. **First use.** Use "Start with one document". Show the guide's exact action "Make available offline" as a large instruction. If there is no menu capture, use a text panel rather than inventing a menu.

If the later capture and any other evidence of sync are missing, the third frame lacks support. Replace it with another supported step or ask for the missing capture. A title alone cannot verify a sync.

## Technical alternatives

For a terminal-based tool, anchor the sequence on one input and its resulting artifact. Use a documented command on the last frame. Label expected output as expected unless actually observed. Omit optional diagnostic commands if they crowd the first successful action.

For an architecture frame, show only the components needed to answer the reader's question. Label paths and arrow directions. Include external services and optional steps only when verified. Put prerequisites beside the action they affect.
