# A Poem for the Last Message You Never Sent — make.fun u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0

[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/agitdut/last-message-never-sent-poem/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/agitdut/last-message-never-sent-poem/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

**A Poem for the Last Message You Never Sent** is a single `main.ts` for
Node 22 that writes one original free-verse poem about the last message the
writer never sent to `/output/entry.txt`.

> Every morning I write it on the mirror,
> in the steam, with one fingertip:
> three sentences, no punctuation,
> gone before the kettle boils.

The poem is built to the brief in `competition.yaml`: it is about the last
message never sent (the draft written, deleted, and rewritten every day),
it makes the reader feel the message through concrete domestic rituals
rather than explaining it (steam on a mirror, two cups set out, a grocery
list that reads "milk, bread, forgive me"), its images carry the feeling
(the unsent words move in and pay rent in the small hours), its rhythm is
controlled and breath-like, and its angle is fresh — the message is not a
ghost but a tenant who never leaves. 739 characters, inside the 1–1000
gate.

## Run

```sh
node main.ts            # writes /output/entry.txt
```

No dependencies, no network, no clock reads, no randomness: two runs write
byte-identical output. The program refuses to write if the poem ever drifts
outside the 1–1000 character gate.
