/* =========================================================================
   FRONTEND NARRATION DIALOGUES & SEMANTIC HELPERS
   Strictly synchronized with UI components across all 6 module phases.
   Existing 21 pre-generated strings are preserved verbatim so existing MP3s
   remain valid; new phase, station, world, and feedback dialogues are ready
   for ElevenLabs generation via `node scripts/generate_audio.js`.
   ========================================================================= */

export function say(text) { return { text, style: 'statement' }; }
export function instruct(text) { return { text, style: 'instruction' }; }
export function ask(text) { return { text, style: 'question' }; }
export function cheer(text) { return { text, style: 'encouragement' }; }
export function emphasize(text) { return { text, style: 'emphasis' }; }
export function think(text) { return { text, style: 'thinking' }; }
export function celebrate(text) { return { text, style: 'celebration' }; }

// ── 1. Intro Phase ──
export const introPhaseNarration = [
  say("Join Orbit on a global world tour to pack, split, and calculate three-digit by one-digit products!"),
  cheer("Ready to multiply big numbers around the world?"),
];

// ── 2. Wonder Phase (Matches existing pre-generated MP3s verbatim) ──
export const wonderPhaseNarration = [
  say("John runs a cookie factory in the USA!"),
  say("Each box holds 124 cookies…"),
  think("He needs to fill 4 boxes for a big order!"),
  think("That's 124 cookies… four times!"),
  ask("We could add 124 + 124 + 124 + 124…"),
  ask("But that's slow! Is there a faster way?"),
  celebrate("Yes! We can multiply: 124 × 4"),
  cheer("Let's learn to multiply big numbers step by step!"),
];

// ── 3. Story Phase (Matches existing pre-generated MP3s verbatim) ──
export const storyPhaseNarration = [
  say("Here in the USA, John's factory packs one hundred twenty-four cookies per box."),
  say("He needs four boxes. We can show one hundred twenty-four with base-ten blocks."),
  emphasize("Four groups of four ones makes sixteen. That's more than nine, so we must regroup!"),
  cheer("Ten ones become one ten. Now we have four hundred ninety-six cookies in all."),
  say("Over in the United Kingdom, Sarah packs two hundred thirteen toy cars in each crate."),
  think("For three crates, we can split the number into hundreds, tens, and ones."),
  say("Two hundred times three is six hundred. Ten times three is thirty. Three times three is nine."),
  celebrate("Six hundred plus thirty plus nine equals six hundred thirty-nine toy cars!"),
  say("In Japan, Yuki makes one hundred forty-six origami cranes a day."),
  say("How many in six days? Let's use the standard algorithm."),
  emphasize("Multiply ones, then tens, then hundreds. Carry any extra to the next column."),
  celebrate("One hundred forty-six times six is eight hundred seventy-six!"),
];

// ── 4. Simulate Phase ──
export const simulatePhaseNarration = [
  say("Practice with three different strategies before your world tour quiz!"),
];

export const simulateStationNarrations = [
  // Station 1: USA Cookie Line (Concrete)
  [
    instruct("Station 1: Liberty Cookie Factory. Select trays, sleeves, and single cookies on the counter to pack one box, then regroup overflows and multiply!"),
  ],
  // Station 2: UK Toy Workshop (Pictorial)
  [
    instruct("Station 2: Thames Toy Workshop. Scan each warehouse bay to split the crate by place value, match the partial shipments, and find the export total!"),
  ],
  // Station 3: Japan Origami Studio (Abstract)
  [
    instruct("Station 3: Sakura Origami Studio. Set the right-to-left column order, then multiply each column and carry extras to the next place value!"),
  ],
];

// ── 5. Play Phase (10 Worlds + Feedback) ──
export const playWorldNarrations = [
  say("Welcome to World 1, the USA! Help John pack boxes at Liberty Cookie Factory using place-value multiplication."),
  say("Welcome to World 2, the United Kingdom! Help Sarah ship toy cars from Thames Toy Workshop."),
  say("Welcome to World 3, Japan! Help Yuki fold origami cranes and regroup the ones column."),
  say("Welcome to World 4, India! Help Priya stock spice jars across shelves at the Mumbai Spice Bazaar."),
  say("Welcome to World 5, Brazil! Help Lucas load mango trucks and regroup from the tens column."),
  say("Welcome to World 6, Egypt! Help Aisha pack brass lanterns with full multi-column regrouping."),
  say("Welcome to World 7, Australia! Help Liam estimate and find missing factors at the Sydney Surfboard Shop."),
  say("Welcome to World 8, Mexico! Help Carlos solve missing digits and estimates for the Taco Fiesta."),
  say("Welcome to World 9, France! Check Emma's bakery calculations at the Paris Boulangerie and spot any mistakes."),
  say("Welcome to World 10, Kenya! Join Mike and Fatima at the Nairobi Safari Supply Lodge to match partial products."),
];

export const playFeedbackNarrations = {
  correct: cheer("Correct! Excellent multiplication!"),
  incorrect: instruct("Not quite! Check each place value carefully."),
  outOfHearts: instruct("Out of hearts! Take a deep breath and retry this country."),
};

// ── 6. Reflect Phase ──
export const reflectPhaseNarration = [
  say("Let's review your three multiplication strategies and unlock your World Tour Scorecard!"),
];

export const reflectCompleteNarration = [
  celebrate("Outstanding reflection! You have mastered multiplying three-digit numbers by one-digit numbers!"),
];

// ── Combined Export for scripts/generate_audio.js ──
export const allNarrations = [
  ...introPhaseNarration,
  ...wonderPhaseNarration,
  ...storyPhaseNarration,
  ...simulatePhaseNarration,
  ...simulateStationNarrations.flat(),
  ...playWorldNarrations,
  playFeedbackNarrations.correct,
  playFeedbackNarrations.incorrect,
  playFeedbackNarrations.outOfHearts,
  ...reflectPhaseNarration,
  ...reflectCompleteNarration,
];
