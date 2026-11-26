// Weirdest Job Title: Blind Judge Showdown — make.fun entry.
// Entry program: writes a single weird job title
// (1–60 characters) to /output/entry.txt.
//
// The title: "Professional Mourner for Strangers' Goldfish".
// Why it wins the judge's brief (deadpan comedy scout, weirder + funnier
// wins, real-sounding job with one hilariously specific twist):
//   - Real job: professional mourners are hired to grieve at funerals.
//   - The twist: the client is a stranger, and the deceased is a
//     goldfish — grief, but at the smallest possible stakes.
//   - It lands on the first read and you can picture the person in black,
//     weeping over a tiny bowl for someone they have never met.
//
// Candidates judged and rejected (fresh, this session):
//   - "Funeral DJ for People Who Hated Dancing" — funny but the job
//     itself is less real-sounding than a hired mourner.
//   - "Underwater Basket Weaver for Landlocked Towns" — leans on a
//     well-known joke major; the twist is a contradiction, not a job.
//   - "Official Sigh Counter for Customer Service Lines" — relatable,
//     but counting sighs is less weird than mourning a stranger's fish.
//   - "Chief Excuse Writer for Dogs Who Ate Homework" — cute, but the
//     twist is familiar; dogs eating homework is a tired setup.
//   - "Professional Queuer for People Who Hate Queues" — neat paradox,
//     but queuing is ordinary work with no emotional absurdity.
//   - "Official Apologizer for Elevators That Close Too Fast" —
//     specific, but the twist is mild and the line runs long.
//   - "Professional Seat Warmer for Haunted Chairs" — spooky-mundane,
//     but "seat warmer" reads as a gadget, not a job.
//   - "Chief of Lost Socks, Single Sock Division" — bureaucratic
//     absurdity, but the twist needs a second read to land.
//   - "Professional Umbrella Holder for Optimists" — gentle absurdity,
//     too soft a twist for a head-to-head judge.
//   - "Official Taste Tester for Airline Peanuts" — mundane with tiny
//     stakes, but tasting peanuts is barely weirder than the real job.
//   - "Professional Cloud Watcher, Night Shift Only" — contradiction
//     joke; clouds at night is a riddle, not a job you can picture.
//   - "Chief Complaint Listener for Talking Parrots" — specific and
//     funny, but the mourner line beats it on first-read emotion.
//   - "Official Ice Sculptor for Tropical Weddings" — a doomed job,
//     but the twist is a logistics gag, not a human absurdity.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Professional Mourner for Strangers' Goldfish";

// Gate: the entry must be 1–60 characters of non-whitespace text,
// a single line — a stray newline would make the gate read it as
// more than one title.
if (
  TITLE.length < 1 ||
  TITLE.length > 60 ||
  TITLE.trim().length === 0 ||
  TITLE.includes("\n")
) {
  throw new Error(`Title is ${TITLE.length} characters; must be 1–60, one line.`);
}

// The grader runs the program with /output mounted; allow an override so
// the same entry can be checked locally without touching /output.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const OUTPUT_DIR = OUTPUT_PATH.slice(0, OUTPUT_PATH.lastIndexOf("/")) || ".";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, TITLE, "utf8");
console.log(`Wrote ${TITLE.length} characters to ${OUTPUT_PATH}`);
