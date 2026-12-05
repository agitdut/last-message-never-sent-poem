// last-message-never-sent-poem
// Writes one original poem about the last message the writer never sent
// to /output/entry.txt. Node 22, stdlib only, no network, no clock reads,
// no randomness: two runs write byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `Every morning I write it on the mirror,
in the steam, with one fingertip:
three sentences, no punctuation,
gone before the kettle boils.

It says what my mouth never learned to say —
that the last night we had is still
the warmest room in my house,
that I keep setting two cups out
out of habit, out of hope, out of nothing else.

I type it, too, at red lights,
in the notes app, in the margins
of grocery lists: milk, bread, forgive me.
Then I delete it, line by line,
the way you pull a thread
from a sweater you still love wearing.

The words don't die.
They move in. They pay rent
in the small hours, pacing the dark
of a phone I keep face-down now,
afraid the light will wake them
and they will ask me, again,
why I never let them go.`;

// The sealed gate accepts 1 to 1000 characters of UTF-8 text, not only
// whitespace. Fail loudly here if the poem ever drifts outside it.
const text = POEM + "\n";
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(`poem is ${text.length} characters; gate needs 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
