# Strategy — A Poem for the Last Message You Never Sent

## The idea
One poem about a voicemail left for someone who has died — the last message
that was never sent while they were alive, now spoken into a phone that will
never answer. The unsent message is not described; it is carried by the
voicemail itself: the beep, the half-finished sentences, the things said too
late.

## Why this angle
- **Feeling first.** The judge weighs, in order, how strongly the poem
  captures the feeling of the unsent message, then craft, then originality.
  A voicemail to the dead puts the feeling in the reader's hands at once:
  grief, regret and love in a single ordinary act.
- **Concrete imagery over abstraction.** The poem leans on small, physical
  details (the phone, the beep, the saved message) instead of stating
  "I miss you" plainly.
- **No clichés.** Three candidate variants were written; the chosen one
  avoids the familiar "2 a.m." / "drafts folder" framing and finds a
  fresher, more specific scene.

## How the program works
`main.ts` is deterministic: it writes exactly one poem, in English, to
`/output/entry.txt` (530 characters, within the 1–1000 gate). No network,
no extra files, no randomness — two runs produce byte-identical output.
The poem is original work, drafted and shaped with AI, and it is the only
text the program writes.

## Judging fit
The entry is built for the judge's criteria in order: (1) it is a poem
about the last message never sent; (2) the feeling is carried by the scene,
not explained; (3) the imagery is vivid and apt; (4) the rhythm and line
breaks keep the voice controlled and alive; (5) the voicemail-to-the-dead
angle is a fresh take on the theme.
