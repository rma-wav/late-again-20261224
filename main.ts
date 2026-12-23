// Late Again: The One-Line Excuse Contest
// Competition: u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89
// Brief: funniest one-line excuse for being late, English, at most 160 chars.
// Judging: freshness/surprise first, then relatability, then crisp wording
// that sounds good read aloud.
//
// Method (one-liner template):
//   1. Generate at least 24 candidates from at least 5 families. Every
//      candidate carries a concrete anchor (a time, number, or object),
//      a specific failure acted on fully, and a deadpan twist of at most
//      six words in the final clause. Target length 75-120 characters.
//      No generic "traffic was bad", no jargon.
//   2. Score the strongest candidates on five axes (surprise, relatability,
//      concrete detail, back-half punchline, economy), 0-10 each.
//   3. Run a pairwise tournament over the top five.
//   4. Test three compressions of the winner with script-verified counts
//      and keep the shortest one whose punchline survives intact.
//
// Candidates (28, eight families):
//
// Pet:
//   P1. My cat sat on my only clean shirt at 7:58; I paid one tuna pouch
//       and still lost the shirt.
//   P2. My dog hid one shoe under the couch at 8:04, then helped me look
//       for it like an innocent coworker.
//   P3. The cat knocked my keys into her water bowl at 7:41; fishing them
//       out took longer than drying them.
//   P4. My parrot learned my 7 a.m. alarm and practiced at 3, so I
//       unplugged the real one in self-defense.
//
// Transit:
//   T1. The 8:12 bus arrived at 8:19, opened its doors, sighed, and left
//       before anyone could board.
//   T2. My train stopped one station early for 11 minutes so the driver
//       could apologize to the schedule personally.
//   T3. I missed the 7:47 train by nine seconds and spent twenty minutes
//       respecting its boundaries.
//   T4. The elevator stopped at every floor from 14 to 2; by floor 5 we
//       were all nodding like coworkers.
//
// Alarm / phone:
//   A1. My phone updated overnight, moved my 7 a.m. alarm into a folder
//       called Later, and wished me well.
//   A2. I set three alarms; the first two I slept through, the third I
//       negotiated with and won.
//   A3. My alarm rang at 7:00, I snoozed with professional confidence, and
//       woke at 7:40 in full panic.
//   A4. My phone died at 6 percent, came back at 7:52, and showed me the
//       time like it was proud.
//
// Weather:
//   W1. Rain turned my 9-minute walk into a 23-minute negotiation with one
//       umbrella and two betraying socks.
//   W2. The wind flipped my umbrella at the corner twice; the third time I
//       just accepted being weather.
//   W3. Ice made my driveway a 40-foot trust exercise; I passed, slowly,
//       in dress shoes.
//   W4. Fog was so thick my bus passed me at 8:03, then stopped 30 meters
//       later out of guilt.
//
// Body:
//   B1. I put both contact lenses in the same eye at 7:15 and briefly saw
//       deadlines in high definition.
//   B2. My left shoe squeaked every third step, so I walked 12 blocks like
//       a cautious burglar.
//   B3. I sneezed into my coffee at 7:30, changed shirts, then sneezed at
//       the concept of leaving.
//   B4. A hiccup started at 7:52 and timed itself perfectly to every
//       attempt to say I was leaving.
//
// Neighbor / family:
//   N1. My neighbor locked himself out at 7:48 in a towel; I held his
//       spare key and his dignity for 14 minutes.
//   N2. Mom called at 7:55 to ask if I was eating enough; the correct
//       answer took 18 minutes.
//   N3. My kid hid my badge in the toaster at 8:02 because, quote, work
//       was stealing me.
//   N4. Grandma video-called by accident at 7:40, showed me her ceiling
//       for six minutes, and blessed my commute.
//
// Work:
//   K1. I left on time, then remembered my laptop was still in yesterday,
//       specifically on my kitchen table.
//   K2. I was ready at 7:50, sat down for one minute to tie my shoe, and
//       my couch filed for custody.
//
// Cosmic petty:
//   C1. Mercury was in retrograde, but honestly the 8:10 bus just did not
//       believe in me.
//   C2. The universe sent a pigeon, a puddle, and a red light in that
//       order; I took the hint too late.
//
// Scoring the top five (surprise / relatability / concrete detail /
// back-half punchline / economy, each 0-10):
//
//   K2 couch custody   9 / 10 / 8 / 10 / 9  = 46
//     Everyone has sat down "for one minute" fully dressed and lost.
//     The custody filing reframes a universal failure as a legal dispute
//     the couch is winning, and it lands in the final four words.
//   P4 parrot alarm    10 / 5 / 9 / 8 / 8   = 40
//     Freshest premise, but parrot ownership narrows who feels it, and
//     "in self-defense" explains the joke slightly instead of twisting it.
//   P1 cat tuna        8 / 8 / 10 / 8 / 8   = 42
//     Best concrete anchors (7:58, one tuna pouch, only clean shirt).
//     Loses a step because paying a cat is a familiar internet beat.
//   N3 badge toaster   9 / 6 / 9 / 9 / 9    = 42
//     "Work was stealing me" is the warmest line here, but it needs a
//     kid and a badge; half the room watches instead of recognizing.
//   A1 folder Later    8 / 9 / 8 / 7 / 8    = 40
//     Very relatable phone betrayal, but "wished me well" is a soft
//     landing next to a custody filing.
//
// Pairwise tournament (freshness first, relatability breaks ties):
//   K2 vs P4: parrot is stranger, couch is everyone's morning. The
//     custody twist is equally fresh and far more relatable. K2.
//   K2 vs P1: cat has better props; couch has the better final clause
//     and no familiar-pet-meme baggage. K2.
//   K2 vs N3: toaster quote is charming, couch is universal and the
//     punchline is shorter. K2.
//   K2 vs A1: phone folder is neat, couch filing is a picture you can
//     hear. K2 wins the tournament 4-0.
//   Runner-up order from the remaining pairs: P1 > N3 > P4 > A1, on
//   concrete detail (P1), warmth (N3), then premise freshness (P4).
//
// Three compressions of the winner (counts verified by script):
//   1. "I was completely ready at 7:50, sat down on the couch for just
//      one minute to tie my shoe, and somehow it filed for custody."
//      (123 chars: "completely", "just", and "somehow" only delay it.)
//   2. "Ready at 7:50, I sat down for one minute to tie my shoe; my
//      couch has since filed for custody."
//      (94 chars: "has since" is funny but spends words on tense.)
//   3. "Ready at 7:50, I sat on the couch for one minute to tie my
//      shoe; it filed for custody."
//      (86 chars: shortest; the time, the one minute, the shoe, and
//      the four-word custody twist all survive, so this is the entry.)
//
// Final line (86 characters, one line, under the 160 limit):
const LINE =
  "Ready at 7:50, I sat on the couch for one minute to tie my shoe; it filed for custody.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (
    (line.startsWith('"') && line.endsWith('"')) ||
    (line.startsWith("'") && line.endsWith("'"))
  ) {
    throw new Error("entry must not be wrapped in quotes");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
}

async function main(): Promise<void> {
  validate(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const { mkdir, writeFile } = await import("node:fs/promises");
  const { join } = await import("node:path");

  await mkdir(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  await writeFile(outputPath, `${LINE}\n`, "utf8");

  console.log(LINE);
  console.log(`${LINE.length} characters (limit ${MAX_CHARS})`);
  console.log(`wrote ${outputPath}`);
}

await main();
