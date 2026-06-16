# Technical Requirements Document (TRD)

## Multiply & Explore — Multiplying 3-Digit Numbers by 1-Digit Numbers | Grade 3 Math
### Intellia 360 | Global Primary Mathematics Curriculum Alignment

═══════════════════════════════════════════════════════════════════════════════

## 1. TECHNICAL OVERVIEW

This document specifies the architecture, component design, state management, data
models, simulation logic, gamification implementation, audio pipeline, and quality
standards for the **"Multiply & Explore — Multiplying 3-Digit Numbers by 1-Digit
Numbers"** interactive lesson module (Lesson 3.3) within Intellia 360's Grade 3 Math
program.

The module is a **React 18 application (Vite + JSX)**, structured identically to the
reference repository `https://github.com/dsamyak/equal`, and styled to match
`https://equal-tau.vercel.app/`. It will be embedded in WordPress at:

```
https://intelliasg.com/courses/grade-3-math/lessons/multiplying-3-digit-numbers-by-1-digit-numbers/
```

Audio narration uses ElevenLabs exclusively (no browser Web Speech API fallback),
mirroring the pipeline from the reference repository's audio architecture, adapted
for this lesson's scripts.

═══════════════════════════════════════════════════════════════════════════════

## 2. TECHNOLOGY STACK

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches the `dsamyak/equal` repo structure |
| State Management | useState + useReducer | Sufficient for single-module complexity |
| Styling | CSS Modules + Tailwind | Matches existing repo CSS approach |
| Icons | Lucide React | Available in the build environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| SVG Diagrams | Inline SVG (React) | For base-ten blocks, area models, column algorithm |
| Persistence | localStorage | Session state, no backend needed |
| Audio (Primary) | ElevenLabs API | Premium, consistent voice |
| Audio (Playback) | HTML5 Audio API (`new Audio()`) | Browser-native, no library needed |
| Math | Vanilla JS | No library required |
| Build Tool | Vite | Matches repo (`vite.config.js` present) |

═══════════════════════════════════════════════════════════════════════════════

## 3. PROJECT STRUCTURE (mirrors the `dsamyak/equal` repo)

```
multiply-explore/
├── public/
│   ├── assets/
│   │   ├── audio/                       # Pre-generated .mp3 files (ElevenLabs)
│   │   │   ├── audio_wonder_hook_0.mp3
│   │   │   ├── audio_story_panel1_0.mp3
│   │   │   ├── audio_story_panel2_0.mp3
│   │   │   ├── audio_story_panel3_0.mp3
│   │   │   ├── audio_story_panel4_0.mp3
│   │   │   ├── audio_story_panel5_0.mp3
│   │   │   ├── audio_story_panel6_0.mp3
│   │   │   ├── audio_station_a_instruction_0.mp3
│   │   │   ├── audio_station_b_instruction_0.mp3
│   │   │   ├── audio_station_c_instruction_0.mp3
│   │   │   ├── audio_correct_0.mp3
│   │   │   ├── audio_reflect_prompt_0.mp3
│   │   │   └── ... (all phase phrases pre-generated)
│   │   └── images/
│   │       ├── orbit-idle.svg
│   │       ├── orbit-happy.svg
│   │       ├── orbit-thinking.svg
│   │       ├── orbit-celebrate.svg
│   │       └── world-map-bg.svg
├── src/
│   ├── main.jsx                          # React entry point
│   ├── App.jsx                           # Root component, global state (useReducer)
│   ├── App.css                           # Global styles (mirrors equal-tau CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx               # Welcome + lesson overview + phase dot tracker
│   │   ├── ProgressMap.jsx               # 5-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx           # Phase 1: Hook animation + narration
│   │   │   ├── StoryPhase.jsx            # Phase 2: Illustrated narrative panels (CPA)
│   │   │   ├── SimulatePhase.jsx         # Phase 3: Simulation station wrapper
│   │   │   ├── PlayPhase.jsx             # Phase 4: IntelliPlay™ quiz engine
│   │   │   └── ReflectPhase.jsx          # Phase 5: Journal + completion badge
│   │   ├── simulations/
│   │   │   ├── PackBoxesStation.jsx      # Station A: Concrete base-ten block builder
│   │   │   ├── SplitAndAddStation.jsx    # Station B: Pictorial area-model / partial products
│   │   │   └── ColumnClimbStation.jsx    # Station C: Abstract column algorithm w/ carry
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx      # Polymorphic dispatcher → type-specific component
│   │   │   ├── ComputeNoRegroupQ.jsx     # Q1: Compute product, no regrouping
│   │   │   ├── ComputeOnesRegroupQ.jsx   # Q2: Compute product, regroup ones
│   │   │   ├── ComputeTensRegroupQ.jsx   # Q3: Compute product, regroup tens
│   │   │   ├── ComputeFullRegroupQ.jsx   # Q4: Compute product, full regroup chain
│   │   │   ├── MissingFactorQ.jsx        # Q5: Find missing factor
│   │   │   ├── MissingDigitQ.jsx         # Q6: Find missing digit in factor
│   │   │   ├── WordProblemGroupsQ.jsx    # Q7: Word problem (repeated groups)
│   │   │   ├── EstimateThenExactQ.jsx    # Q8: Estimate, then compute exactly
│   │   │   ├── SpotTheErrorQ.jsx         # Q9: Review worked solution, find error
│   │   │   ├── PartialProductMatchQ.jsx  # Q10: Match partial products (area model)
│   │   │   └── HintOverlay.jsx           # Hint 1 & 2 + animated explanation after 3 fails
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx             # XP bar + floating XP animation
│   │   │   ├── StarRating.jsx            # 1–3 star rating per world
│   │   │   ├── BadgePanel.jsx            # Badge unlock toast + panel
│   │   │   ├── StreakCounter.jsx         # Fire streak counter
│   │   │   ├── PassportStamps.jsx        # World-passport stamp tracker (global theme)
│   │   │   └── WorldMap.jsx              # 10-country progress map (horizontal scroll)
│   │   └── shared/
│   │       ├── Orbit.jsx                 # Mascot with mood states
│   │       ├── BaseTenBlockDiagram.jsx   # Reusable SVG: hundred flats/ten rods/one cubes
│   │       ├── AreaModelDiagram.jsx      # Reusable SVG: H/T/O partial-product strips
│   │       ├── ColumnAlgorithmDiagram.jsx# Reusable SVG: vertical multiplication w/ carry
│   │       ├── ObjectPool.jsx            # Draggable block-set source tray
│   │       ├── RegroupZone.jsx           # Droppable zone that converts 10→1 bundles
│   │       ├── NumberPad.jsx             # Large tap-friendly digit input (0–9)
│   │       └── FeedbackOverlay.jsx       # Correct/incorrect overlay with animation
│   ├── data/
│   │   ├── questionBank.js               # 100 question objects (all types)
│   │   ├── worldConfig.js                # 10-country world definitions
│   │   └── storyContent.js               # Story phase panel data (text + visuals)
│   ├── hooks/
│   │   ├── useAudio.js                   # ElevenLabs + HTML5 Audio playback hook
│   │   ├── useGameState.js               # Gamification state hook
│   │   └── useLocalStorage.js            # Session persistence hook (24hr resume)
│   └── utils/
│       ├── audioMap.js                   # AUTO-GENERATED: text → .mp3 path map
│       ├── shuffle.js                    # Fisher-Yates randomisation
│       ├── scoring.js                    # XP + star calculation + distractor gen
│       ├── multiplyEngine.js             # Column-by-column multiply/regroup logic
│       └── badgeEngine.js                # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js                 # Offline ElevenLabs audio pre-generation
│   └── clean_audio.js                    # Remove orphaned .mp3 files
├── api/
│   └── elevenlabs.js                     # ElevenLabs proxy (if server-side key needed)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

═══════════════════════════════════════════════════════════════════════════════

## 4. APPLICATION STATE ARCHITECTURE

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const initialState = {
  // Navigation
  phase: 'intro',              // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0,                // 0–5 (6 story panels)
  currentSimStation: 0,         // 0=PackBoxes, 1=SplitAndAdd, 2=ColumnClimb
  simStationsComplete: [false, false, false],
  simRound: 0,                  // Round index within current station (0–3)

  // Play / Challenge phase
  questionSet: [],              // 100 shuffled Question objects
  currentQuestion: 0,           // 0–99
  currentWorld: 0,               // 0–9 (10 country worlds)
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,               // Attempts on current question (max 3)

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],                    // Array of unlocked badge IDs
  passportStamps: Array(10).fill(false),

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false,
  },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true,            // ElevenLabs narration on/off
  musicEnabled: false,           // Background ambient music (off by default)
};
```

### 4.2 Reducer Action Types

```javascript
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  STAMP_PASSPORT: 'STAMP_PASSPORT',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```javascript
// ANSWER_CORRECT dispatch
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const newWorldScore = (state.worldScores[worldIndex] || 0) + 1;
  const updatedWorldScores = [...state.worldScores];
  updatedWorldScores[worldIndex] = newWorldScore;

  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores: updatedWorldScores,
    totalStars: calcTotalStars(updatedWorldScores),
    hintsUsed: 0,
    attemptCount: 0,
  };
}

// ANSWER_INCORRECT dispatch
case ACTIONS.ANSWER_INCORRECT: {
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
  };
}

// STAMP_PASSPORT dispatch — fires once a world reaches the unlock gate (≥6/10)
case ACTIONS.STAMP_PASSPORT: {
  const stamps = [...state.passportStamps];
  stamps[action.payload.worldIndex] = true;
  return { ...state, passportStamps: stamps };
}
```

═══════════════════════════════════════════════════════════════════════════════

## 5. QUESTION DATA MODEL

### 5.1 Question Schema

```typescript
interface Question {
  id: string;                  // e.g. "Q1_003", "Q7_008"
  type: QuestionType;          // One of 10 enum values (see below)
  world: number;                // 0–9 (which country world this belongs to)
  difficulty: 1 | 2 | 3;        // 1=easy(no regroup), 2=medium(1-col regroup), 3=hard(multi-col/reverse)

  // Core math values
  multiplicand: number;         // The 3-digit number (100–999)
  multiplier: number;           // The 1-digit factor (2–9)
  product: number;               // multiplicand × multiplier
  regroupColumns: ('ones'|'tens'|'hundreds')[]; // which columns require a carry

  // Rendering
  questionText: string;          // Full narrated question text (ElevenLabs reads this)
  visual: VisualType;             // 'baseTenBlocks' | 'areaModel' | 'columnAlgorithm' | 'sentence' | 'workedSolution'
  objectEmoji?: string;           // E.g. '🍪', '🚗', '🕯️', '🥭'

  // MCQ / structured answer
  options?: (number|string)[];    // 4 MCQ options (always includes correctAnswer)
  missingSlot?: 'multiplicand' | 'multiplier' | 'product' | 'digit';

  // Hints
  hint1: string;                  // Shown after 1 wrong attempt
  hint2: string;                  // Shown after 2 wrong attempts (animation trigger)
  explanation: string;            // Full text explanation after 3 fails (read aloud)

  // Word problems only
  characterName?: string;
  containerName?: string;          // 'box', 'crate', 'basket', 'truck', 'tray', 'bag'
  objectName?: string;
  countryContext?: string;

  // Spot-the-error only
  shownSolution?: number;          // The (possibly wrong) worked answer to evaluate
  isCorrectSolution?: boolean;

  // Answer
  correctAnswer: number | string;
}

type QuestionType =
  | 'compute_no_regroup'      // Q1
  | 'compute_ones_regroup'    // Q2
  | 'compute_tens_regroup'    // Q3
  | 'compute_full_regroup'    // Q4
  | 'missing_factor'          // Q5
  | 'missing_digit'           // Q6
  | 'word_problem_groups'     // Q7
  | 'estimate_then_exact'     // Q8
  | 'spot_the_error'          // Q9
  | 'partial_product_match';  // Q10

type VisualType =
  | 'baseTenBlocks'    // SVG hundred flats / ten rods / one cubes (BaseTenBlockDiagram)
  | 'areaModel'        // SVG H/T/O partial-product strips (AreaModelDiagram)
  | 'columnAlgorithm'  // SVG vertical multiplication w/ carry (ColumnAlgorithmDiagram)
  | 'sentence'         // "___ × ___ = ___" with highlighted blank
  | 'workedSolution';  // Pre-filled column algorithm shown for review (Q9)
```

### 5.2 Sample Question Objects

```javascript
// Q1 — Compute, no regrouping
{
  id: "Q1_001",
  type: "compute_no_regroup",
  world: 0,
  difficulty: 1,
  multiplicand: 213, multiplier: 3, product: 639,
  regroupColumns: [],
  questionText: "Sarah's toy crate holds 213 toy cars. She has 3 crates. How many toy cars in all?",
  visual: "columnAlgorithm",
  objectEmoji: "🚗",
  characterName: "Sarah",
  containerName: "crate",
  objectName: "toy cars",
  countryContext: "United Kingdom",
  hint1: "Multiply each place value on its own: ones, then tens, then hundreds.",
  hint2: "3 ones × 3 = 9. 1 ten × 3 = 3 tens. 2 hundreds × 3 = 6 hundreds.",
  explanation: "213 × 3 = 639. No regrouping is needed because every column stays under 10.",
  options: [630, 636, 639, 642],
  correctAnswer: 639,
}

// Q4 — Compute, full regrouping
{
  id: "Q4_006",
  type: "compute_full_regroup",
  world: 5,
  difficulty: 3,
  multiplicand: 258, multiplier: 7, product: 1806,
  regroupColumns: ['ones', 'tens', 'hundreds'],
  questionText: "Aisha's lantern workshop packs 258 lanterns into each crate. She has 7 crates. How many lanterns in all?",
  visual: "columnAlgorithm",
  objectEmoji: "🕯️",
  characterName: "Aisha",
  containerName: "crate",
  objectName: "lanterns",
  countryContext: "Egypt",
  hint1: "Start with the ones: 8 × 7 = 56. That's more than 9 — regroup!",
  hint2: "Carry the 5 tens into the tens column, then carry again into the hundreds.",
  explanation: "258 × 7 = 1,806. Every column needed regrouping, so the carried digits stack up: 56, then 5 tens carried makes 41 tens, then 4 hundreds carried makes 18 hundreds — 1,806 in all.",
  options: [1786, 1806, 1816, 1896],
  correctAnswer: 1806,
}

// Q5 — Missing factor
{
  id: "Q5_002",
  type: "missing_factor",
  world: 6,
  difficulty: 2,
  multiplicand: 212, multiplier: 4, product: 848,
  regroupColumns: [],
  questionText: "___ × 4 = 848. What is the missing factor?",
  visual: "sentence",
  missingSlot: "multiplicand",
  hint1: "Think: what 3-digit number, multiplied by 4, gives 848?",
  hint2: "Try working backwards from the hundreds: 8 hundreds ÷ 4 is a good starting clue.",
  explanation: "212 × 4 = 848, so the missing factor is 212.",
  options: [202, 212, 218, 222],
  correctAnswer: 212,
}

// Q7 — Word problem (repeated groups)
{
  id: "Q7_004",
  type: "word_problem_groups",
  world: 3,
  difficulty: 2,
  multiplicand: 145, multiplier: 6, product: 870,
  regroupColumns: ['ones', 'tens'],
  questionText: "Priya's spice bazaar packs 145 spice jars onto each shelf. She has 6 shelves. How many spice jars in all?",
  visual: "areaModel",
  objectEmoji: "🫙",
  characterName: "Priya",
  containerName: "shelf",
  objectName: "spice jars",
  countryContext: "India",
  hint1: "Split 145 into 100 + 40 + 5, then multiply each part by 6.",
  hint2: "100×6=600, 40×6=240, 5×6=30. Add the three partial products together.",
  explanation: "600 + 240 + 30 = 870 spice jars in all.",
  options: [840, 860, 870, 880],
  correctAnswer: 870,
}

// Q8 — Estimate, then exact
{
  id: "Q8_003",
  type: "estimate_then_exact",
  world: 7,
  difficulty: 3,
  multiplicand: 387, multiplier: 4, product: 1548,
  regroupColumns: ['ones', 'tens', 'hundreds'],
  questionText: "Liam orders 387 surfboard fins, 4 times. First round 387 to the nearest hundred to estimate. Then find the exact product.",
  visual: "columnAlgorithm",
  objectEmoji: "🏄",
  characterName: "Liam",
  countryContext: "Australia",
  hint1: "387 rounds to 400. 400 × 4 = 1,600 is a good estimate.",
  hint2: "Now multiply the exact numbers column by column to check how close the estimate was.",
  explanation: "The estimate is about 1,600 (400 × 4). The exact product, 387 × 4, is 1,548 — close to the estimate, which shows the answer is reasonable.",
  options: [1448, 1508, 1548, 1648],
  correctAnswer: 1548,
}

// Q9 — Spot the error
{
  id: "Q9_005",
  type: "spot_the_error",
  world: 8,
  difficulty: 2,
  multiplicand: 146, multiplier: 6, product: 876,
  regroupColumns: ['ones', 'tens'],
  questionText: "Yuki wrote 146 × 6 = 866. Is this correct? If not, which column has the mistake?",
  visual: "workedSolution",
  shownSolution: 866,
  isCorrectSolution: false,
  characterName: "Yuki",
  countryContext: "Japan",
  hint1: "Recompute the ones column first: 6 × 6 = 36. Regroup 3 tens.",
  hint2: "Now the tens column: 4 × 6 = 24, plus the carried 3 makes 27. Regroup 2 hundreds.",
  explanation: "146 × 6 = 876, not 866. The tens column was added incorrectly — the carried ten was missed.",
  options: ["Correct", "Ones column", "Tens column", "Hundreds column"],
  correctAnswer: "Tens column",
}
```

═══════════════════════════════════════════════════════════════════════════════

## 6. CORE VISUAL SVG COMPONENTS

### 6.1 `BaseTenBlockDiagram.jsx` (Concrete)

```javascript
// Renders N copies of a 3-digit base-ten block set, with an optional regroup animation
const BaseTenBlockDiagram = ({
  multiplicand,       // e.g. 124
  multiplier,          // e.g. 4 (number of copies to render)
  showRegroup = false, // triggers the 10→1 bundle conversion animation
  size = 'medium',
}) => {
  const hundreds = Math.floor(multiplicand / 100);
  const tens = Math.floor((multiplicand % 100) / 10);
  const ones = multiplicand % 10;

  // Each "copy" renders hundreds flats (10x10 squares), ten rods (1x10 strips),
  // and one cubes (single squares), repeated `multiplier` times.
  // Live counters (rendered as <text> elements) track running totals per column
  // and trigger the RegroupZone component when a column total reaches 10.
  return (
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"
         style={{ maxWidth: '100%', height: 'auto' }}>
      {/* Copy groups rendered in a horizontal scroll-row, color-coded by place value */}
      {/* Hundreds: amber flats | Tens: teal rods | Ones: coral cubes */}
      {/* Regroup animation: 10 one-cubes shrink and merge into 1 ten-rod (CSS keyframe regroupMerge) */}
    </svg>
  );
};
```

### 6.2 `AreaModelDiagram.jsx` (Pictorial)

```javascript
// Renders a 3-strip area model (Hundreds / Tens / Ones) for multiplicand × multiplier
const AreaModelDiagram = ({ multiplicand, multiplier, revealed = [true, true, true] }) => {
  const hundreds = Math.floor(multiplicand / 100) * 100;
  const tens = Math.floor((multiplicand % 100) / 10) * 10;
  const ones = multiplicand % 10;

  const partials = [
    { label: 'Hundreds', value: hundreds, partial: hundreds * multiplier },
    { label: 'Tens', value: tens, partial: tens * multiplier },
    { label: 'Ones', value: ones, partial: ones * multiplier },
  ];

  // Renders 3 vertical rectangles, widths proportional to place value,
  // each labelled "<value> × <multiplier> = <partial>" when revealed[i] is true,
  // otherwise rendered as a dashed-border drag target (used by SplitAndAddStation).
  return (
    <svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg"
         style={{ maxWidth: '100%', height: 'auto' }}>
      {/* 3 strips + an addition bracket beneath summing all 3 partials */}
    </svg>
  );
};
```

### 6.3 `ColumnAlgorithmDiagram.jsx` (Abstract)

```javascript
// Renders the standard vertical multiplication layout with dynamic carry boxes
const ColumnAlgorithmDiagram = ({
  multiplicand,
  multiplier,
  activeColumn,       // 'ones' | 'tens' | 'hundreds' | null
  filledDigits,        // { ones?: number, tens?: number, hundreds?: number, thousands?: number }
  carries,              // { tens?: number, hundreds?: number, thousands?: number }
  inputMode = false,    // true when used inside ColumnClimbStation for live input
}) => {
  // Layout (right to left): ones | tens | hundreds | (thousands, appears dynamically
  // if the product exceeds 999 once full regrouping is in play).
  // Small carry boxes render above the tens/hundreds/thousands columns whenever
  // `carries` has a value for that column.
  // activeColumn highlights the current working column with a pulseGlow animation.
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"
         style={{ maxWidth: '100%', height: 'auto' }}>
      {/* multiplicand row, × multiplier row, horizontal rule, product row, carry boxes */}
    </svg>
  );
};
```

**Animation variants:**
- `regroupMerge` → CSS keyframe: 10 one-cubes shrink and slide into a single ten-rod shape (840ms)
- `shake` → CSS keyframe applied to the active diagram wrapper on a wrong answer
- `bounceIn` → CSS keyframe applied to the active diagram wrapper on a correct answer
- `carryDrop` → small carry-box digit animates dropping down into the next column (320ms)

═══════════════════════════════════════════════════════════════════════════════

## 7. SIMULATION STATION COMPONENT SPECS

### 7.1 `PackBoxesStation.jsx` — Station A (Concrete)

**State:**
```javascript
const [round, setRound] = useState(getStationARound(state.simRound));
// round: { multiplicand: 124, multiplier: 4, objectEmoji: '🍪', countryContext: 'USA' }

const [copiesBuilt, setCopiesBuilt] = useState(0);     // 0 → round.multiplier
const [placeTotals, setPlaceTotals] = useState({ ones: 0, tens: 0, hundreds: 0 });
const [regroupedFlags, setRegroupedFlags] = useState({ ones: false, tens: false });
```

**Interaction:**
- "Add another set" button increments `copiesBuilt` and adds the multiplicand's
  place-value digits to `placeTotals`
- When `placeTotals.ones >= 10`, the RegroupZone activates: student drags 10 one-cubes
  in, `placeTotals.ones -= 10` and `placeTotals.tens += 1`, `regroupedFlags.ones = true`
- Same logic for tens → hundreds
- Submit button appears once `copiesBuilt === round.multiplier`
- On submit: verify `placeTotals.hundreds*100 + placeTotals.tens*10 + placeTotals.ones
  === round.multiplicand * round.multiplier` after all regrouping

**Station A Rounds (4 rounds, randomised order, drawn from the global cast):**
```javascript
[
  { multiplicand: 213, multiplier: 3, objectEmoji: '🚗', countryContext: 'United Kingdom' }, // no regroup
  { multiplicand: 124, multiplier: 4, objectEmoji: '🍪', countryContext: 'USA' },            // regroup ones
  { multiplicand: 146, multiplier: 6, objectEmoji: '🕊️', countryContext: 'Japan' },           // regroup ones+tens
  { multiplicand: 258, multiplier: 7, objectEmoji: '🕯️', countryContext: 'Egypt' },           // full regroup
]
```

### 7.2 `SplitAndAddStation.jsx` — Station B (Pictorial)

**State:**
```javascript
const [problem, setProblem] = useState(getStationBRound(state.simRound));
const [placedPartials, setPlacedPartials] = useState({ hundreds: null, tens: null, ones: null });
const [sumInput, setSumInput] = useState('');
```

**Card / Drag Generation:**
- Each strip (hundreds, tens, ones) has a drag-target slot and a pool of 4 draggable
  value chips, 1 correct + 3 distractors (place-value slip, ±10 slip, ±1 digit slip)
- Once all three strips are correctly filled, an addition mini-widget appears for the
  student to sum the three partial products (with carrying, since e.g. 600+30+9 may
  require column addition for larger numbers)

**Rounds (3 rounds per station, increasing complexity):**
- Round 1: no addition-carrying needed (e.g. 124 × 2 → 200 + 40 + 8)
- Round 2: one carry needed when summing (e.g. 213 × 4 → 800 + 40 + 12)
- Round 3: full addition-carrying needed (e.g. 258 × 6 → 1200 + 300 + 48)

### 7.3 `ColumnClimbStation.jsx` — Station C (Abstract)

**State:**
```javascript
const [problem, setProblem] = useState(getStationCRound(state.simRound));
const [activeColumn, setActiveColumn] = useState('ones');
const [filledDigits, setFilledDigits] = useState({});
const [carries, setCarries] = useState({});
```

**Flow:**
1. `activeColumn = 'ones'` → student computes `ones(multiplicand) × multiplier`,
   enters the ones digit of the result in the product row, and (if ≥10) enters the
   carried digit in the small box above the tens column
2. `activeColumn` advances to `'tens'` → repeat, adding any carried digit from step 1
3. `activeColumn` advances to `'hundreds'` → repeat, adding any carried digit from
   step 2; if the result is ≥10, a `'thousands'` column dynamically appears
4. On full completion, `multiplyEngine.js` validates the entire product against the
   expected value

**Variants (rotated across 4 rounds):** mirrors Station A's round list exactly, so the
same problem is reinforced across all three CPA representations within one
simulation session.

ElevenLabs narrates each column instruction as `activeColumn` changes: "Now multiply
the tens. Don't forget to add the carried ten!"

═══════════════════════════════════════════════════════════════════════════════

## 8. MULTIPLY ENGINE (Core Math Logic)

### 8.1 `utils/multiplyEngine.js`

```javascript
// Computes the full column-by-column multiplication trace for a 3-digit × 1-digit problem
export function multiplyWithTrace(multiplicand, multiplier) {
  const ones = multiplicand % 10;
  const tens = Math.floor((multiplicand % 100) / 10);
  const hundreds = Math.floor(multiplicand / 100);

  const onesProduct = ones * multiplier;
  const onesDigit = onesProduct % 10;
  const onesCarry = Math.floor(onesProduct / 10);

  const tensProduct = tens * multiplier + onesCarry;
  const tensDigit = tensProduct % 10;
  const tensCarry = Math.floor(tensProduct / 10);

  const hundredsProduct = hundreds * multiplier + tensCarry;
  const hundredsDigit = hundredsProduct % 10;
  const hundredsCarry = Math.floor(hundredsProduct / 10); // becomes the thousands digit, 0 if none

  const product = multiplicand * multiplier;
  const regroupColumns = [];
  if (onesCarry > 0) regroupColumns.push('ones');
  if (tensCarry > 0) regroupColumns.push('tens');
  if (hundredsCarry > 0) regroupColumns.push('hundreds');

  return {
    product,
    regroupColumns,
    digits: { ones: onesDigit, tens: tensDigit, hundreds: hundredsDigit, thousands: hundredsCarry || null },
    carries: { tens: onesCarry || null, hundreds: tensCarry || null, thousands: hundredsCarry || null },
  };
}

// Generates a 3-digit multiplicand that satisfies a target difficulty band
export function generateMultiplicand(difficulty) {
  // difficulty 1: no regroup in any column when multiplied by the chosen multiplier
  // difficulty 2: regroup in exactly one column
  // difficulty 3: regroup in two or three columns
  // ... rejection-sampling loop using multiplyWithTrace to verify the regroupColumns length
}
```

═══════════════════════════════════════════════════════════════════════════════

## 9. AUDIO PIPELINE (ElevenLabs — Matching Reference Architecture)

### 9.1 Voice Configuration

- **API Key Var:** `VITE_ELEVENLABS_API_KEY` (in `.env.local`)
- **Voice profile:** defaults to the same voice ID and model used in the reference
  repository's audio pipeline, so this lesson sounds consistent with the rest of the
  Intellia product line. If a specific reference audio sample is provided later, swap
  the voice ID / model and regenerate all static assets before launch.

### 9.2 Speech Style Settings (per style type)

| Style | stability | similarity_boost | style_exaggeration |
|---|---|---|---|
| statement | 0.75 | 0.75 | 0.0 |
| instruction | 0.80 | 0.75 | 0.0 |
| question | 0.60 | 0.80 | 0.3 |
| encouragement | 0.55 | 0.85 | 0.6 |
| emphasis | 0.85 | 0.70 | 0.1 |
| thinking | 0.65 | 0.80 | 0.2 |
| celebration | 0.45 | 0.90 | 0.8 |

### 9.3 Offline Pre-generation Script (`scripts/generate_audio.js`)

```javascript
const phrases = [
  // Phase 1 — Wonder
  { text: "John's cookie factory packs one hundred twenty-four cookies into every box.", style: 'thinking' },
  { text: "Today he must ship four boxes. How many cookies is that altogether?", style: 'question' },
  { text: "Adding the same number four times would take forever — let's find a faster way!", style: 'encouragement' },

  // Phase 2 — Story Panels
  { text: "Let's split two hundred thirteen into hundreds, tens, and ones.", style: 'statement' },
  { text: "Two hundred times three is six hundred. Ten times three is thirty. Three times three is nine.", style: 'statement' },
  { text: "Six hundred plus thirty plus nine equals six hundred thirty-nine!", style: 'emphasis' },
  { text: "When a column reaches ten or more, we regroup, just like with addition.", style: 'emphasis' },

  // Phase 3 — Simulation Instructions
  { text: "Add another set of blocks. Watch the ones column carefully!", style: 'instruction' },
  { text: "Drag ten ones into the regroup zone to make one ten.", style: 'instruction' },
  { text: "Now multiply the tens column. Don't forget to add the carried ten!", style: 'instruction' },

  // Phase 4 — Feedback
  { text: "Perfect! That shipment is ready to go!", style: 'celebration' },
  { text: "Not quite. Let's check the place values again.", style: 'encouragement' },
  { text: "Watch the carry with me. Can you follow along?", style: 'thinking' },

  // Phase 5 — Reflect
  { text: "What a journey around the world! Which country's shop was trickiest for you, and why?", style: 'thinking' },
  { text: "Lesson complete! You are a Multiplication Master!", style: 'celebration' },

  // Badge unlocks
  { text: "Badge unlocked! You are a Wonder Traveller!", style: 'celebration' },
  { text: "Badge unlocked! Carry Champion! Your regrouping skills are excellent!", style: 'celebration' },
  { text: "Badge unlocked! Full Passport! You visited every country!", style: 'celebration' },
];
// Script hits the ElevenLabs API for each phrase, saves to public/assets/audio/
// Auto-generates src/utils/audioMap.js mapping text → .mp3 path
```

### 9.4 Frontend Audio Engine (`src/hooks/useAudio.js`)

```javascript
const elevenLabsCache = new Map(); // In-memory; cleared on page refresh

export async function getAudioUrl(text, style = 'statement', apiKey) {
  if (audioMap[text]) return audioMap[text];           // 1. Static map check (fastest path)

  const cacheKey = `${text}::${style}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey); // 2. Memory cache

  if (!apiKey) return null;                              // 3. Silent skip — no fallback voice
  const styleSettings = STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement;

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: styleSettings }),
    }
  );

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  elevenLabsCache.set(cacheKey, url);
  return url;
}

export async function narrate(segments, apiKey, onSegmentStart) {
  for (let i = 0; i < segments.length; i++) {
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style, apiKey);
    if (!url) continue;                                  // Silent skip if unavailable
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey); // Eager preload
    }
    if (onSegmentStart) onSegmentStart(i);
    await playAudio(url);                                  // Resolves on 'ended' event
  }
}

async function playAudio(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = resolve;                                // Silent fail — never block UX
    audio.play().catch(resolve);
  });
}
```

### 9.5 Audio Cleanup (`scripts/clean_audio.js`)

- Imports `audioMap.js` to determine all valid referenced `.mp3` paths
- Scans `public/assets/audio/` for all `.mp3` files
- Deletes any `.mp3` not present in `audioMap` (orphaned files)
- Run after any phrase deletion or text edit in `generate_audio.js`

### 9.6 Narration Synchronisation Rules (1:1 Parity)

**CRITICAL:** every on-screen text string that is narrated must match the narration
script exactly (same words, same punctuation, same capitalisation). Any UI text
change requires: (1) update `generate_audio.js` phrases array, (2) re-run
`node scripts/generate_audio.js`, (3) update the corresponding text in the React UI
component, (4) optionally run `node scripts/clean_audio.js`.

═══════════════════════════════════════════════════════════════════════════════

## 10. RANDOMISATION ENGINE

### 10.1 Fisher-Yates Shuffle (`utils/shuffle.js`)

```javascript
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });
  // Pick 10 from each type (shuffled), then shuffle the combined 100 into a fresh order
  const selected = Object.values(byType).flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected);
}
```

Every question — not just the order — is randomised: the numeric values inside each
question template (`multiplicand`, `multiplier`) are also regenerated per session
within the question's difficulty band via `generateMultiplicand()`, so the same
session never repeats the exact same numbers twice, and no two students (or sessions)
see an identical 100-question set.

### 10.2 Distractor Generation (`utils/scoring.js`)

```javascript
export function generateDistractors(correct, { min = 0, max = 9000, count = 3, kind = 'numeric' } = {}) {
  const distractors = new Set();
  if (kind === 'numeric') {
    // Plausible multiplication-error offsets: missed carry (-10/-100), double-carry (+10/+100),
    // single-digit slip (±1, ±2)
    const offsets = [-100, -10, -2, -1, 1, 2, 10, 100];
    shuffleArray(offsets).forEach(offset => {
      const d = correct + offset;
      if (d >= min && d <= max && d !== correct && distractors.size < count) distractors.add(d);
    });
  }
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1) * 7;
    if (d <= max && d !== correct) distractors.add(d);
  }
  return shuffleArray([correct, ...distractors]);
}
```

### 10.3 Session Persistence (24-hour resume)

```javascript
const SESSION_KEY = 'intellia_multiply_explore_v1';

// On app mount: restore if within 24 hours
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 86400000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

// On every state change: persist progress
useEffect(() => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    phase: state.phase,
    storyPanel: state.storyPanel,
    simStationsComplete: state.simStationsComplete,
    currentQuestion: state.currentQuestion,
    xp: state.xp,
    streak: state.streak,
    maxStreak: state.maxStreak,
    badges: state.badges,
    passportStamps: state.passportStamps,
    worldScores: state.worldScores,
    phaseComplete: state.phaseComplete,
    timestamp: Date.now(),
  }));
}, [state]);
```

═══════════════════════════════════════════════════════════════════════════════

## 11. GAMIFICATION IMPLEMENTATION

### 11.1 XP Calculation (`utils/scoring.js`)

```javascript
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 11.2 Star Rating (per world of 10 questions)

```javascript
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;   // Gold: ≥90%
  if (correct >= 7) return 2;   // Silver: ≥70%
  if (correct >= 6) return 1;   // Bronze: ≥60% (world unlock gate)
  return 0;                      // Try again
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 6;
}

export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}
```

### 11.3 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  { id: 'wonder_traveller', label: '🏅 Wonder Traveller',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'box_builder', label: '🥈 Box Builder',
    condition: (s) => s.simStationsComplete.every(Boolean) },
  { id: 'multiplication_master', label: '🥇 Multiplication Master',
    condition: (s) => s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0) >= 80 },
  { id: 'perfect_shipment', label: '💎 Perfect Shipment',
    condition: (s) => s.worldScores.some(ws => ws === 10) },
  { id: 'streak_star', label: '🔥 Streak Star',
    condition: (s) => s.maxStreak >= 10 },
  { id: 'around_the_world', label: '🌟 Around the World',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean) },
  { id: 'carry_champion', label: '🎯 Carry Champion',
    condition: (s) => (s.regroupCorrectNoHint || 0) >= 8 },
  { id: 'estimation_expert', label: '🧮 Estimation Expert',
    condition: (s) => (s.estimationCorrect || 0) >= 5 },
  { id: 'full_passport', label: '🌍 Full Passport',
    condition: (s) => s.passportStamps.every(Boolean) },
];

export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}

// Call after every state update that could unlock a badge:
const newBadges = checkBadges(newState);
if (newBadges.length > 0) {
  dispatch({ type: ACTIONS.UNLOCK_BADGE, payload: newBadges });
  newBadges.forEach(id => {
    const badge = BADGES.find(b => b.id === id);
    narrate([{ text: `Badge unlocked! ${badge.label.replace(/^[^\s]+\s/, '')}`, style: 'celebration' }], apiKey);
  });
}
```

═══════════════════════════════════════════════════════════════════════════════

## 12. CSS ANIMATION KEYFRAMES (matching equal-tau.vercel.app style)

```css
@keyframes bounceIn {
  0%   { transform: scale(0.3); opacity: 0; }
  50%  { transform: scale(1.05); opacity: 1; }
  70%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}

@keyframes floatUp {
  0%   { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50%      { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}

@keyframes celebrate {
  0%   { transform: rotate(-5deg) scale(1); }
  25%  { transform: rotate(5deg) scale(1.1); }
  50%  { transform: rotate(-3deg) scale(1.05); }
  75%  { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

@keyframes regroupMerge {
  /* Applied to the 10 one-cubes being converted into a single ten-rod */
  0%   { transform: scale(1); opacity: 1; }
  60%  { transform: scale(0.4) translateY(-10px); opacity: 0.6; }
  100% { transform: scale(0); opacity: 0; }
}

@keyframes carryDrop {
  0%   { transform: translateY(-12px) scale(0.6); opacity: 0; }
  60%  { transform: translateY(2px) scale(1.1); opacity: 1; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

@keyframes groupCirclePop {
  0%   { transform: scale(0.5); opacity: 0; }
  60%  { transform: scale(1.08); }
  100% { transform: scale(1); opacity: 1; }
}

/* Stagger: each block/digit gets animation-delay: (index * 120ms) */
```

═══════════════════════════════════════════════════════════════════════════════

## 13. COMPONENT PROP CONTRACTS

| Component | Props | Returns |
|---|---|---|
| `BaseTenBlockDiagram` | `{ multiplicand, multiplier, showRegroup?, size? }` | SVG element (inline, responsive) |
| `AreaModelDiagram` | `{ multiplicand, multiplier, revealed? }` | SVG element with 3 partial-product strips |
| `ColumnAlgorithmDiagram` | `{ multiplicand, multiplier, activeColumn?, filledDigits?, carries?, inputMode? }` | SVG vertical-multiplication layout |
| `RegroupZone` | `{ count, targetCount, onRegroup, highlighted? }` | Droppable zone with bundle-merge animation |
| `ObjectPool` | `{ objects, onDragStart, onTap }` | Flex row of draggable/tappable block spans |
| `NumberPad` | `{ max, value, onChange, onSubmit }` | Grid of digit buttons (min 44×44px), backspace, submit |
| `Orbit` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | img/svg + CSS animation class mapped to mood |
| `QuestionRenderer` | `{ question: Question, onAnswer: (answer) => void, hints: number }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect, explanation?, xpEarned, onContinue }` | Animated modal overlay (bounceIn correct / shake wrong) |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld }` | Horizontal scrollable world list with star ratings and lock icons |
| `PassportStamps` | `{ stamps: boolean[], newStampIndex? }` | Passport grid with stamp-drop animation for newStampIndex |
| `BadgePanel` | `{ badges: string[], newBadgeId? }` | Badge grid with unlock toast animation for newBadgeId |

═══════════════════════════════════════════════════════════════════════════════

## 14. PERFORMANCE REQUIREMENTS

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 650 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| ElevenLabs pre-gen audio TTFB | 0ms (static .mp3 assets) |
| ElevenLabs dynamic audio TTFB | < 2 seconds (API latency) |

═══════════════════════════════════════════════════════════════════════════════

## 15. BROWSER & DEVICE SUPPORT

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

Primary test device: iPad (768px, touch) — classroom use context.
Secondary: Desktop Chrome (1280px+).

═══════════════════════════════════════════════════════════════════════════════

## 16. TESTING STRATEGY

| Layer | Approach |
|---|---|
| Unit tests | `multiplyEngine.js` (all regroup-column combinations), `shuffle.js`, `scoring.js`, `badgeEngine.js` — verified with a JS test runner (Vitest, matching the Vite toolchain) |
| Component tests | Each quiz-type component (`Q1`–`Q10`) rendered with representative question fixtures; assert correct/incorrect branches and hint sequencing |
| Simulation logic tests | Station A regroup-trigger thresholds; Station B partial-product validation; Station C column-advance and carry-box logic |
| Randomisation tests | Run `generateSessionQuestions` 1,000 times; assert no two runs produce an identical 100-item ordering, and every difficulty band's question count matches Section 8.2 of the PRD |
| Accessibility audit | Lighthouse + manual keyboard-only walkthrough of all 6 screens, all 3 simulation stations, and all 10 quiz-type components |
| Audio parity check | Automated script diffs every UI string flagged as "narrated" against `generate_audio.js`'s phrase list to catch drift |
| Cross-device manual QA | iPad Safari, desktop Chrome, Android Chrome — drag-and-drop and tap-fallback interactions on each |
| Regression checklist | Re-run full QA pass before any change to `questionBank.js`, `worldConfig.js`, or `multiplyEngine.js` |

═══════════════════════════════════════════════════════════════════════════════

## 17. DEPLOYMENT & HOSTING

- **Build:** `npm run build` (Vite) produces a static bundle (`dist/`)
- **Hosting (staging):** Vercel preview deployment, mirroring the reference repo's
  `equal-tau.vercel.app` hosting pattern, for design review against the reference UI
- **Hosting (production):** static bundle embedded into the WordPress lesson page at
  `https://intelliasg.com/courses/grade-3-math/lessons/multiplying-3-digit-numbers-by-1-digit-numbers/`
  via an iframe or shortcode embed, consistent with how the reference lesson is served
  from `intelliasg.com`
- **Environment variables:** `VITE_ELEVENLABS_API_KEY` set per environment (staging
  vs production); never committed to the repository
- **Asset versioning:** pre-generated `.mp3` files and `audioMap.js` are committed to
  the repo so production never depends on a live ElevenLabs call for core narration
- **Rollback:** previous static bundle retained for one release cycle in case a
  regression is found post-deploy

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | June 2026
**Product:** Intellia 360 — Grade 3 Math, Lesson 3.3
**Lesson Title:** Multiplying 3-Digit Numbers by 1-Digit Numbers
**Reference UI:** https://equal-tau.vercel.app/
**Reference Repo:** https://github.com/dsamyak/equal
**Audio Pipeline:** ElevenLabs (default voice profile matched to reference repo,
pending confirmation of a specific reference audio sample)
**Companion Document:** `grade3_multiplication_3digit_by_1digit_PRD.md`
