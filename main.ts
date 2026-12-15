// Technically True: The Late Excuse Open
//
// One line: the funniest excuse for being late that is also technically
// true, in 180 characters or fewer.
//
// Approach: a bank of twelve original candidate excuses, each scored
// against the judge's published criteria, in the judge's own order:
//   1. a single-line excuse for being late whose claim is technically true
//   2. literal content that survives scrutiny (could really happen,
//      nothing a lie dressed up as a joke)
//   3. a real laugh with an unexpected turn (no stock traffic/alarm lines)
//   4. every word pulls weight; snaps shut on the final word
//   5. sayable at the door with a straight face
// Truth outranks funny: the weights below follow that order, and any
// candidate leaning on a cliche takes a penalty. The winner is written
// to /output/entry.txt. Deterministic, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  // Sub-scores, 0..10, one per judge criterion, in criterion order.
  truth: number; // 1+2: technically true claim, survives scrutiny
  excuse: number; // 1: plainly an excuse for being late
  laugh: number; // 3: unexpected turn, real laugh
  snap: number; // 4: no padding, lands on the final word
  straightFace: number; // 5: sayable at the door
  cliche: number; // penalty: stock traffic/alarm territory
}

const CANDIDATES: Candidate[] = [
  {
    // Gravitational time dilation: a clock lower down really does tick
    // slower, so less time genuinely passed for the person downstairs
    // than for the people waiting upstairs. Causality points the right
    // way, which most relativity excuses get backwards. Revised from a
    // tighter draft ("downstairs, time runs slower...") that never
    // actually said he was downstairs; saying so costs a few characters
    // and buys excuse-clarity and straight-face sayability.
    line: "Sorry I'm late — I was downstairs, where time runs slower, so less of it passed for me than for you.",
    truth: 10, excuse: 10, laugh: 8, snap: 8, straightFace: 10, cliche: 0,
  },
  {
    // Also true physics (head higher, ages faster), but the scheduling
    // clause is figurative and the causality is murkier.
    line: "Sorry I'm late — my head ages faster than my feet, and my head does all my scheduling.",
    truth: 8, excuse: 8, laugh: 9, snap: 8, straightFace: 8, cliche: 0,
  },
  {
    // Special relativity, correct direction: the travelling watch ticks
    // slower, so it honestly reads early. Slightly more setup to land.
    line: "Sorry I'm late — I travelled here at speed, and moving clocks run slow, so by my watch I'm early.",
    truth: 9, excuse: 9, laugh: 7, snap: 8, straightFace: 8, cliche: 0,
  },
  {
    // Plain and genuinely true wordplay; no factual claim to lean on,
    // so it loses criterion 1 to a line resting on a real fact.
    line: "Sorry I'm late — I wasn't late leaving, only late arriving, which is a completely different department.",
    truth: 7, excuse: 9, laugh: 8, snap: 8, straightFace: 9, cliche: 0,
  },
  {
    // Charming scenario, but transport-adjacent and the truth is just
    // that two timetables missed each other.
    line: "Sorry I'm late — the bus was on time and so was I; we just never managed it in the same place.",
    truth: 7, excuse: 9, laugh: 8, snap: 8, straightFace: 9, cliche: 2,
  },
  {
    // The caesium fact is exact, but nobody counts 9.1 billion
    // vibrations by hand; the scenario stretches criterion 2.
    line: "Sorry I'm late — I was counting the 9,192,631,770 caesium vibrations that make one second. I lost count twice.",
    truth: 6, excuse: 8, laugh: 9, snap: 7, straightFace: 6, cliche: 0,
  },
  {
    // Sunlight really does take about eight minutes to arrive, but the
    // excuse logic (waking at a delayed sunrise) is backwards.
    line: "Sorry I'm late — I woke at sunrise, but that sunrise left the sun eight minutes before it reached me.",
    truth: 7, excuse: 8, laugh: 7, snap: 7, straightFace: 8, cliche: 0,
  },
  {
    // True that 9 a.m. exists somewhere almost always; the shrug is
    // funny, but it barely pretends to explain anything.
    line: "Sorry I'm late — the invite said nine, and somewhere on Earth it still is.",
    truth: 8, excuse: 7, laugh: 7, snap: 9, straightFace: 8, cliche: 0,
  },
  {
    // Earth's rotation really is slowing (tidal braking), but a longer
    // day should give him more morning, not less. Causality inverted.
    line: "Sorry I'm late — the Earth is rotating slower than it used to, so my morning ran long.",
    truth: 6, excuse: 8, laugh: 7, snap: 8, straightFace: 8, cliche: 0,
  },
  {
    // Walking west really does stretch the solar day. True, but the
    // link from a longer day to a late arrival is hand-waved.
    line: "Sorry I'm late — I walked west this morning, which genuinely made my day longer.",
    truth: 8, excuse: 7, laugh: 7, snap: 8, straightFace: 8, cliche: 0,
  },
  {
    // Bureaucrat-true and sayable, but it is a confession wearing an
    // excuse's coat; no technically-true claim carries it.
    line: "Sorry I'm late — my calendar reminded me at nine. It never said 'leave before nine.' I followed instructions exactly.",
    truth: 6, excuse: 8, laugh: 8, snap: 6, straightFace: 8, cliche: 1,
  },
  {
    // Light from the clock really does arrive late (nanoseconds), but
    // the line needs a physics lecture to land at the door.
    line: "Sorry I'm late — light from the clock reached me late, so I read the time as it was, not as it is.",
    truth: 8, excuse: 7, laugh: 6, snap: 8, straightFace: 6, cliche: 0,
  },
];

// Weights follow the judge's order: truth first and heaviest, then the
// excuse itself, then the laugh, then economy, then sayability.
const WEIGHTS = {
  truth: 40,
  excuse: 20,
  laugh: 20,
  snap: 10,
  straightFace: 10,
  cliche: -15,
} as const;

function score(c: Candidate): number {
  return (
    c.truth * WEIGHTS.truth +
    c.excuse * WEIGHTS.excuse +
    c.laugh * WEIGHTS.laugh +
    c.snap * WEIGHTS.snap +
    c.straightFace * WEIGHTS.straightFace +
    c.cliche * WEIGHTS.cliche
  );
}

function valid(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 180 &&
    line.trim().length > 0 &&
    !line.includes("\n")
  );
}

const ranked = CANDIDATES.filter((c) => valid(c.line)).sort((a, b) => {
  const byScore = score(b) - score(a);
  if (byScore !== 0) return byScore;
  return a.line.length - b.line.length; // tie-break: the tighter line
});

const winner = ranked[0];
if (!winner) throw new Error("no valid candidate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.line + "\n", "utf8");
console.log(winner.line);
