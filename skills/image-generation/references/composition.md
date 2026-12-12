# Composition and edit decisions

## Design for the destination

| Situation | Starting point | Check |
|---|---|---|
| Thumbnail or social card | Use a strong silhouette, a quiet background and one large line of type if needed. | Reduce to feed size. Can you identify the subject immediately? |
| Site hero | Reserve the side where the page puts its headline. Keep faces and identifying details inside the shared crop. | Compare wide and narrow crops. Avoid baking page text into the image when the page already supplies it. |
| Product graphic | Use an approved capture as the source. Crop around the action with enough context to recognize the product. | Compare the controls, values, spelling and active states against the original. |
| Poster or reference sheet | Set a reading order with scale and spacing. Use a legend when colors convey meaning. | Check print size or intended screen width. Pair meaningful colors with labels or shapes. |
| Illustration | Pick a medium and a point of view that suit the story. Describe how the light reveals the subject. | Remove decorative details that compete with the focal point. |

When multiple crops are requested, keep the same subject and lighting. Recompose separately if a center crop clips the key detail. When the tool supports only approximate dimensions, inspect the result before promising an exact size.

## Bounded edits

For a cutout, inspect the edge on both light and dark backgrounds. Look through loops, handles and strands. Verify an actual alpha channel and transparent pixels outside the subject. A painted checkerboard fails the check.

For a targeted change, distinguish an object from the light and shadows it casts. Use a mask if supported. If exact preservation is required, compare untouched areas and report whether you could verify pixel equality.

**Example request**

> Remove the price sticker from the jar. Leave the label and kitchen alone.

**Edit instruction**

> Remove only the sticker on the lid. Continue the brushed metal grain and the existing window reflection through its footprint. Keep the glass outline, printed label, counter, camera angle and crop unchanged.

If the sticker hides a word, request a source that shows the word before attempting exact restoration.

## Text and source material

A tight crop around a real control usually communicates more than a synthetic dashboard. Keep captions outside screenshots. Use exact project colors when supplied. Preserve trademark shapes and the original aspect ratio of logos.

For a malformed command or URL, simplify the surrounding design and retry with the exact string. If it still fails, flag the defect. Never describe an unchecked rendition as a working instruction.

**Example prompt-only request**

> Write a 4:5 poster prompt for a repair cafe. The title is "Mend it". No other copy.

**Prompt**

> Make a portrait 4:5 screen-printed poster. A loop of red thread runs from a needle through a torn denim pocket and curls into the bottom margin. Use rough indigo ink on warm paper. Reserve the upper third for the exact words "Mend it" in large dark lettering. Leave out dates, logos and all other text.
