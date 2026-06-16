# Product Requirements Document (PRD)

## Multiply & Explore — Multiplying 3-Digit Numbers by 1-Digit Numbers | Grade 3 Math
### Intellia 360 | Global Primary Mathematics Curriculum Alignment

═══════════════════════════════════════════════════════════════════════════════

## 1. EXECUTIVE SUMMARY

This document defines the product requirements for **"Multiply & Explore — Multiplying
3-Digit Numbers by 1-Digit Numbers,"** an interactive, gamified, simulation-based web
lesson delivered as **Lesson 3.3** within Intellia 360's Grade 3 Math program, sitting
between *3.2 Multiplication as Repeated Addition* and *3.4 Arrays and Grouping*. The
module targets Grade 3 learners (age 8–9, globally equivalent to Singapore Primary 3,
UK Year 4, and US Grade 3/4 bridge content) and teaches the standard written method
for multiplying a 3-digit number by a 1-digit number — without regrouping, and with
regrouping in the ones, tens, and hundreds places — through the Concrete–Pictorial–
Abstract (CPA) approach, wrapped inside a "Trip Around the World" gamified narrative.

The product is a standalone single-page web application to be hosted at:

```
https://intelliasg.com/courses/grade-3-math/lessons/multiplying-3-digit-numbers-by-1-digit-numbers/
```

It is built using **React 18 (Vite + JSX, JavaScript/CSS)** and is designed to **strictly
mirror the visual language, layout, and UX structure** established at
**https://equal-tau.vercel.app/** and its source repository
**https://github.com/dsamyak/equal**. The same 5-phase Intellia learner journey,
component taxonomy, gamification mechanics, and audio-narration architecture used in
that reference build are carried over and adapted to 3-digit-by-1-digit multiplication
content for an older (Grade 3) age band.

Audio narration uses **ElevenLabs exclusively**, with pre-generated static `.mp3`
files for all phase narration and dynamic generation for practice questions —
mirroring the pipeline used in the reference repository.
**Note:** no reference audio sample file was attached to this brief at the time of
writing; the voice profile, pacing, and delivery style below default to the same
ElevenLabs configuration (Alice, multilingual model) used in the reference project so
the two lessons sound like one continuous product line. If a specific reference audio
file is supplied later, Section 9 (Audio & Narration Design) should be revised to match
its exact voice ID, pacing, and tone before final asset generation.

Unlike the reference lesson (which is set in a single country), this module is framed
as a **global, around-the-world journey** — learners help child characters with
globally diverse names (John, Mike, Sarah, Priya, Yuki, Diego, and others) run small
businesses in ten different countries, reinforcing the "students of the global
countries" framing requested for this product.

The module follows Intellia's 6-screen learner journey:

| Screen | Name | Purpose |
|---|---|---|
| 0 | **INTRO** | Welcome screen + 5-phase progress map |
| 1 | **WONDER** | Curiosity hook |
| 2 | **STORY** | Narrative-based concept introduction (CPA walkthrough) |
| 3 | **SIMULATE** | Sandbox-style interactive simulation (3 stations) |
| 4 | **PLAY** | IntelliPlay™ gamified practice (100 randomised questions) |
| 5 | **REFLECT** | Journal / LearnFlow AI prompt + completion badge |

═══════════════════════════════════════════════════════════════════════════════

## 2. PRODUCT VISION & GOALS

### Vision

To make multiplying a 3-digit number by a 1-digit number — including the tricky idea
of regrouping (carrying) across ones, tens, and hundreds — feel like an exciting trip
around the world rather than a column-by-column drill. Learners build the standard
written algorithm on a solid Concrete–Pictorial–Abstract foundation, using base-ten
block simulations, area-model (partial product) diagrams, and an animated column
algorithm, all stitched together by a "Trip Around the World" delivery-business story
and a ten-country IntelliPlay™ world map.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 6 screens |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥18 minutes per session |
| Curriculum Alignment | 100% aligned to global Grade 3 multiplication syllabi |
| Phase Progression | ≥80% reach Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 3 simulation stations |
| Regrouping Mastery | ≥70% answer regrouping-required questions correctly by World 5 |

═══════════════════════════════════════════════════════════════════════════════

## 3. TARGET USERS

### Primary: Grade 3 Students (Age 8–9)

- Can read short sentences independently but still benefit from narrated text
- Already fluent with single-digit multiplication facts (tables up to 9) and basic
  place value (ones, tens, hundreds) — this lesson is the **first formal bridge** to
  multi-digit multiplication
- Respond well to visual scaffolds (base-ten blocks, area models) before being asked
  to perform the abstract column algorithm
- Motivated by collectible rewards, streaks, and a sense of "travelling" through a
  game world
- Global audience — names, currencies, and contexts should feel inclusive rather than
  tied to one country

### Secondary: Parents & Teachers

- Assign as classwork, homework, or independent enrichment
- Expect alignment with recognised international Grade 3/Year 4 standards, not a
  single national syllabus
- Want visibility into mastery of regrouping specifically, since this is historically
  the hardest sub-skill in this topic
- May want to print or screenshot the Reflect-phase summary for portfolios

═══════════════════════════════════════════════════════════════════════════════

## 4. CURRICULUM ALIGNMENT — Global Grade 3 Mathematics Syllabus

**Topic:** Multiplying 3-Digit Numbers by 1-Digit Numbers (Lesson 3.3)
**Programme:** Intellia 360 Grade 3 Math — Section 3: Multiplication
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/multiplying-3-digit-numbers-by-1-digit-numbers/`
**Curriculum position confirmed from the live course page:** Section 3 — Multiplication
(3.1 Multiplication tables 6–9 → 3.2 Multiplication as repeated addition → **3.3
Multiplying 3-digit numbers by 1-digit numbers** → 3.4 Arrays and grouping → 3.5 Word
problems).

This lesson is designed so its core skill maps cleanly onto the following
internationally recognised primary syllabi, making it suitable for a global Grade 3
classroom regardless of the learner's home curriculum:

- **Singapore MOE Primary Mathematics Syllabus, Primary 3** — explicitly lists
  "multiply a 3-digit number by a 1-digit number without regrouping" and "multiply a
  3-digit number by a 1-digit number with regrouping in ones, tens, and hundreds" as
  named Primary 3 objectives (matched in *Math in Focus 3A* and *Primary Mathematics
  3A*, Multiplication and Division chapters).
- **England National Curriculum, Key Stage 2** — the formal written-layout objective
  "multiply two-digit and three-digit numbers by a one-digit number using formal
  written layout" sits in the **Year 4** programme of study. Because England's Year 1
  begins one year earlier than the US/Singapore Grade/Primary 1, Year 4 is the
  age-equivalent year group to Grade 3 elsewhere (ages 8–9), so this lesson is
  positioned as the age-matched equivalent rather than a literal year-number match.
- **US Common Core State Standards** — Grade 3 (3.OA.C.7) establishes fluency with
  single-digit multiplication facts within 100 and lays the conceptual groundwork
  (equal groups, arrays, place value) that this lesson builds on; the formal
  multi-digit-by-one-digit standard algorithm is named explicitly at **Grade 4**
  (4.NBT.B.5). This lesson is written as the bridge skill many Grade 3 classrooms
  (and most international Grade 3 programs) introduce ahead of that formal Grade 4
  standard, consistent with how Singapore, CBSE, and Australian programs sequence it.
- **India, CBSE/NCERT Class 3** — Class 3 Mathematics ("Math-Magic") introduces
  multiplication of 3-digit numbers by a 1-digit number, including carrying, as part
  of the multiplication unit.
- **Australian Curriculum, Foundation–Year 6 Mathematics** — Year 3–4 Number strand
  develops written and mental strategies for multiplying two- and three-digit numbers
  by a one-digit number using place value.

### CPA Progression for This Lesson

| Stage | Representation |
|---|---|
| **Concrete** | Base-ten blocks (hundred flats, ten rods, one cubes) physically multiplied N times, then bundled/regrouped (10 ones → 1 ten; 10 tens → 1 hundred), simulated digitally |
| **Pictorial** | Area model / partial-product diagram — the 3-digit number is split into hundreds, tens, and ones; each part is multiplied by the 1-digit factor and the partial products are added |
| **Abstract** | Standard vertical column algorithm, multiplying ones → tens → hundreds, with carried digits written above the next column |

### Number Ranges & Difficulty Bands

| Band | Description | Multiplier | Product Range |
|---|---|---|---|
| Easy | No regrouping in any column | 2–4 | up to 500 |
| Medium | Regrouping in the ones column only, **or** tens column only | 2–6 | up to 750 |
| Hard | Regrouping across two or three columns (full carry chain); includes missing-factor, missing-digit, and estimation questions | 2–9 | up to 999 × 9 = 8,991 |

### Vocabulary Focus

"multiply", "factor", "product", "times", "place value", "ones / tens / hundreds",
"regroup", "carry over", "partial product", "estimate", "standard algorithm",
"altogether", "in all".

═══════════════════════════════════════════════════════════════════════════════

## 5. THE GLOBAL STORY WORLD — "Orbit's Trip Around the World"

To satisfy the brief's requirement that the product serve **students of the global
countries** with an engaging narrative and globally diverse character names, the
entire lesson — Wonder hook, Story phase, Simulation themes, and the ten-world
IntelliPlay™ map — is unified under a single fictional premise:

> **Orbit**, a friendly globe-shaped robot mascot, is helping ten kid entrepreneurs
> around the world pack and ship their products in boxes of hundreds, tens, and ones.
> Every shipment needs the same kind of math: a 3-digit box size, multiplied by a
> handful of trucks, baskets, or crates. The player travels with Orbit from country
> to country, solving each child's multiplication problem to keep their small
> business running.

### Core Cast (used throughout Story, Simulate, and Play phases)

| Character | Country | Business |
|---|---|---|
| **John** | USA | Liberty Cookie Factory |
| **Sarah** | United Kingdom | Thames Toy Workshop |
| **Yuki** | Japan | Sakura Origami Studio |
| **Priya** | India | Mumbai Spice Bazaar |
| **Lucas** | Brazil | Rio Fruit Market |
| **Aisha** | Egypt | Cairo Lantern Workshop |
| **Liam** | Australia | Sydney Surfboard Shop |
| **Carlos** | Mexico | Mexico City Taco Fiesta |
| **Emma** | France | Paris Boulangerie |
| **Mike & Fatima** | Kenya | Nairobi Safari Supply Lodge (co-run, used for the final mixed-review world) |

Mascot: **Orbit**, mood states idle / curious / happy / thinking / celebrating /
encouraging — visually a small globe with arms, legs, and a backpack, consistent with
the reference repo's mascot-driven feedback pattern.

═══════════════════════════════════════════════════════════════════════════════

## 6. THE 6-SCREEN LEARNER JOURNEY (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → Progress Map (5-step visual tracker, top bar)                │
│ Welcome: "Hi! Let's travel the world and master 3-digit multiplication!"    │
│ Lesson badge shown (locked). 5 glowing phase dots visible.                  │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 1–2 min)                                                │
│                                                                              │
│ Hook: "John's Liberty Cookie Factory packs 124 cookies into every box.      │
│ Today he must ship 4 boxes to a school. How many cookies is that            │
│ altogether?"                                                                │
│                                                                              │
│ Visual: Animated cookie boxes stacking up one by one, John looking puzzled  │
│ Animation: Boxes line up, then a question mark pulses above the total      │
│ Narration (ElevenLabs): warm, curious tone reads the hook                  │
│ → Orbit appears with a thinking expression                                 │
│ → "Adding 124 four times would take forever — let's find a faster way!"    │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3–4 min)                                                 │
│                                                                              │
│ Narrative: Orbit and the player visit three countries to learn the method. │
│ Panel 1 (Concrete, USA): John's 124 cookies shown as 1 hundred-flat, 2      │
│   ten-rods, 4 one-cubes. Orbit lines up 4 copies of this set.               │
│ Panel 2: "4 groups of 4 ones = 16. That's more than 9 — regroup 1 ten!"     │
│ Panel 3 (Pictorial, UK): Sarah's 213 toy cars × 3 shown as an area model —  │
│   three labelled strips: 200×3=600, 10×3=30, 3×3=9.                        │
│ Panel 4: "600 + 30 + 9 = 639 toy cars in all!"                              │
│ Panel 5 (Abstract, Japan): Yuki's 146 origami cranes × 6 shown as a         │
│   standard column multiplication with carried digits animating above the   │
│   tens and hundreds columns.                                                │
│ Panel 6: "146 × 6 = 876. We multiply ones, then tens, then hundreds —       │
│   carrying whenever a column makes 10 or more!"                            │
│                                                                              │
│ → Illustrated story panels (animated slide-in), ElevenLabs narration       │
│ → Key vocabulary highlighted: "regroup", "carry", "partial product"        │
│ → All three CPA representations shown back-to-back for the same kind of    │
│   problem so learners see how they connect                                 │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 6–8 min)                                              │
│                                                                              │
│ 3 Interactive Stations — student must complete all 3 to advance            │
│                                                                              │
│ Station A — "Pack the Boxes" (Concrete)                                    │
│ Build N copies of a 3-digit base-ten block set, then regroup any column    │
│ that reaches 10 (10 ones → 1 ten rod; 10 tens → 1 hundred flat).            │
│                                                                              │
│ Station B — "Split & Add" (Pictorial)                                      │
│ Split a 3-digit number into hundreds/tens/ones, multiply each part by the  │
│ 1-digit factor (area-model strips), then add the three partial products.   │
│                                                                              │
│ Station C — "Column Climb" (Abstract)                                      │
│ Fill in the standard vertical multiplication layout column by column,      │
│ writing any carried digit in the small carry box above the next column.   │
│                                                                              │
│ → Orbit reacts to each completed station                                   │
│ → ElevenLabs narrates each station instruction and feedback                │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PLAY (≈ 8–10 min)                                                 │
│                                                                              │
│ IntelliPlay™ World Tour: 100 randomised questions across 10 country worlds  │
│ 10 questions per world, world unlocks at ≥6/10 correct                     │
│ Stars (1–3), XP, badges, and streak fire counter active                    │
│ → Mastery gates the world map; encouragement-first feedback                │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 1–2 min)                                               │
│                                                                              │
│ Journal prompt: "Which country's shop was trickiest to help — and why?"    │
│ Or: LearnFlow AI chat — type/speak your understanding                      │
│ Lesson complete badge unlocks here. Summary of XP + badges + world map     │
│ shown. → "Share with your teacher!" button (screenshot / export)          │
└────────────────────────────────────────────────────────────────────────────┘
```

═══════════════════════════════════════════════════════════════════════════════

## 7. PHASE 3 — SIMULATION DESIGN (Detailed)

### 7.1 Station A — "Pack the Boxes" (Concrete)

**Visual:**
- A workbench area showing a 3-digit base-ten block set (hundred flats, ten rods, one
  cubes) for the chosen country's product (cookies, toy cars, lanterns, etc.)
- A "Make N copies" instruction narrated by ElevenLabs
- An empty "Regroup Zone" beneath the workbench

**Interaction:**
- Student taps "Add another set" N−1 times to build N total copies of the 3-digit
  number in blocks
- Live counters show running totals per place value: ones, tens, hundreds
- When the ones counter reaches 10 or more, a "Regroup!" prompt appears — student
  drags 10 one-cubes into the Regroup Zone, which converts them into 1 ten-rod
  (animated swap)
- Same regrouping interaction applies to tens → hundreds if triggered
- A running "Total so far" readout updates after every regroup

**Feedback:**
- Correct final total after all regrouping → Orbit cheers, "Perfectly packed! You
  regrouped just right!" 🎉
- Forgotten regroup on submit → gentle shake + "Check the ones column — can we make
  a ten there?"

**Variants per round (randomised, drawn from the global cast):**
- Round 1 (USA, John): 124 × 4 (regroup ones only)
- Round 2 (UK, Sarah): 213 × 3 (no regrouping — confidence-building round)
- Round 3 (Japan, Yuki): 146 × 6 (regroup ones and tens)
- Round 4 (India, Priya): 258 × 7 (regroup ones, tens, and hundreds — full chain)

### 7.2 Station B — "Split & Add" (Pictorial)

**Visual:**
- A large rectangle (area model) split into 3 vertical strips labelled H / T / O
- Each strip shows the partial-product calculation as it is completed:
  hundreds×factor, tens×factor, ones×factor
- An "Add them up!" addition strip beneath the three partial products

**Interaction:**
- Student drags the correct partial-product value into each strip (multiple-choice
  drag targets, e.g. for 213 × 3: drag "600" into the hundreds strip, "30" into the
  tens strip, "9" into the ones strip)
- Once all three strips are filled correctly, student adds them using a guided
  column-addition mini-widget
- "Show me the blocks" toggle reveals the Station A concrete view as a cross-reference

**Teaching goal:**
- Makes the distributive-law structure of multiplication visible (e.g.
  213 × 3 = (200×3) + (10×3) + (3×3)) before the standard algorithm compresses it
- Builds the bridge from concrete blocks to the abstract column method

**Distractor design:**
- Partial-product drag options always include one "place-value slip" distractor
  (e.g. 60 instead of 600) to catch common errors

**3 rounds with increasing complexity:**
- Round 1: no regrouping needed in the partial products (e.g. 124 × 2)
- Round 2: one partial product requires simple addition carrying (e.g. 213 × 4)
- Round 3: all three partial products are two- or three-digit and must be added with
  carrying (e.g. 258 × 6)

### 7.3 Station C — "Column Climb" (Abstract)

**Visual:**
```
      1  2          ← small carry boxes above tens/hundreds columns
      1  4  6
   ×        6
   ───────────
      8  7  6
```
(one digit highlighted for input at a time; carry boxes appear dynamically)

**Interaction:**
- Student works column by column, right to left: ones → tens → hundreds
- Number pad (large, tap-friendly, 0–9) for entering the product digit and, when
  needed, the carried digit in the small carry box above the next column
- "Show the area model" hint button always visible, linking back to Station B's
  representation for that same problem
- On submit: correct digit → bounce animation in that column; incorrect → shake +
  hint highlighting just that column

**Variants (rotated per round):**
- Round 1: no regrouping (e.g. 213 × 3 = 639)
- Round 2: regroup ones only (e.g. 124 × 4 = 496)
- Round 3: regroup ones and tens (e.g. 146 × 6 = 876)
- Round 4: regroup ones, tens, and hundreds — full carry chain (e.g. 258 × 7 = 1,806;
  note products can exceed 999 once full regrouping is introduced, so a 4th place
  value column appears dynamically when needed)

ElevenLabs narrates each column instruction as it becomes active: "Now multiply the
tens. Don't forget to add the carried ten!"

═══════════════════════════════════════════════════════════════════════════════

## 8. PHASE 4 — QUESTION BANK (100 Randomised Questions)

### 8.1 Question Types (10 types × 10 questions = 100 total)

| Type | Description | Example |
|---|---|---|
| Q1 | Compute the product — no regrouping | 213 × 3 = ___ |
| Q2 | Compute the product — regroup ones only | 124 × 4 = ___ |
| Q3 | Compute the product — regroup tens only | 152 × 5 = ___ |
| Q4 | Compute the product — full regrouping (ones, tens, hundreds) | 258 × 7 = ___ |
| Q5 | Find the missing factor | ___ × 4 = 848 |
| Q6 | Find the missing digit in a 3-digit factor | 2_3 × 3 = 639. What digit is missing? |
| Q7 | Word problem — repeated groups (multiplicative) | John packs 124 cookies into each box. He has 4 boxes. How many cookies in all? |
| Q8 | Word problem — estimate, then compute exactly | Round 387 to the nearest hundred to estimate 387 × 4, then find the exact product. |
| Q9 | Spot the error — review a worked solution | Yuki wrote 146 × 6 = 866. Is this correct? If not, what went wrong? |
| Q10 | Partial-product matching (area model) | Match each partial product (200×3, 10×3, 3×3) to its value, then find the total for 213 × 3. |

### 8.2 Question Distribution by Difficulty

| Type | Count | Easy (no regroup) | Medium (1-column regroup) | Hard (multi-column / reverse) |
|---|---|---|---|---|
| Q1 | 10 | 10 | 0 | 0 |
| Q2 | 10 | 0 | 10 | 0 |
| Q3 | 10 | 0 | 10 | 0 |
| Q4 | 10 | 0 | 0 | 10 |
| Q5 | 10 | 3 | 4 | 3 |
| Q6 | 10 | 3 | 4 | 3 |
| Q7 | 10 | 4 | 3 | 3 |
| Q8 | 10 | 3 | 3 | 4 |
| Q9 | 10 | 3 | 4 | 3 |
| Q10 | 10 | 4 | 4 | 2 |
| **TOTAL** | **100** | **30** | **42** | **28** |

### 8.3 Number Ranges

- **Easy:** multiplier 2–4, no regrouping in any column, product ≤ 500
- **Medium:** multiplier 2–6, regrouping in exactly one column (ones **or** tens),
  product ≤ 750
- **Hard:** multiplier 2–9, regrouping across two or three columns, product up to
  8,991 (999 × 9); includes missing-factor, missing-digit, estimation, and
  error-spotting items

### 8.4 Global Names, Objects & Contexts Used in Word Problems

**Names (rotate across question bank, never repeated within the same world):**
John, Mike, Sarah, Priya, Yuki, Diego, Aisha, Carlos, Emma, Noah, Liam, Fatima, Lucas,
Mei, Omar, Sofia.

**Objects:** cookies, toy cars, origami cranes, spice jars, mangoes, lanterns,
surfboards, tacos, baguettes, postcards, marbles, stickers, beads, paper boats.

**Containers:** box, crate, basket, truck, tray, bag, shelf, bin.

**Contexts:** bakery, toy workshop, spice bazaar, fruit market, lantern workshop,
surf shop, taco stand, boulangerie, safari supply lodge, school fundraiser.

### 8.5 Language Requirements

All questions use consistent, age-appropriate vocabulary across every world:
"multiply", "altogether", "in all", "regroup", "carry", "place value", "estimate",
"about how many", "missing factor", "missing digit". Sentence structures stay short
(one or two clauses) and numbers are always written in numerals, never spelled out,
to keep reading load low relative to the math task.

═══════════════════════════════════════════════════════════════════════════════

## 9. GAMIFICATION DESIGN

### 9.1 Reward System

- **Stars (⭐):** Earned per 10-question world (1–3 stars based on score)
- **XP Points:** 10 XP correct first try | 7 XP second try | 5 XP with hint used
- **Streak 🔥:** Fire counter for consecutive correct answers
- **Streak Bonus:** +5 XP per correct answer when streak ≥ 5
- **Passport Stamps 🌍:** A unique visual stamp is added to the learner's in-app
  "world passport" each time a country's world is completed at ≥1 star — a
  global-themed twist on the standard star/badge system

### 9.2 Badges (Unlockable)

| Badge | Condition |
|---|---|
| 🏅 "Wonder Traveller" | Complete Wonder + Story phases |
| 🥈 "Box Builder" | Complete all 3 Simulation stations |
| 🥇 "Multiplication Master" | Score ≥80% on Play phase (≥80 questions correct) |
| 💎 "Perfect Shipment" | Score 10/10 in any world |
| 🔥 "Streak Star" | Achieve a streak of 10 consecutive correct answers |
| 🌟 "Around the World" | Complete all 6 screens (lesson complete badge) |
| 🎯 "Carry Champion" | Answer 8 regrouping questions (Q2–Q4) correctly without a hint |
| 🧮 "Estimation Expert" | Answer 5 estimation questions (Q8) correctly |
| 🌍 "Full Passport" | Earn a passport stamp in all 10 country worlds |

### 9.3 Feedback Mechanics

**✅ Correct:**
- Bounce animation on answer card + Orbit happy mood
- ElevenLabs celebration audio: "Perfect! That shipment is ready to go! 🎉"
- XP floats up from answer card (+10 / +7 / +5)
- Streak fire counter increments

**❌ Incorrect (Attempt 1):**
- Gentle shake animation on answer card
- ElevenLabs gentle voice: "Not quite — let's check the place values again 🔢"
- Hint 1 activates: relevant column or partial product highlighted

**❌ Incorrect (Attempt 2):**
- Stronger shake + Hint 2: animated regroup/carry walkthrough for that exact problem
- ElevenLabs: "Watch the carry with me — can you follow along?"

**❌ Incorrect (Attempt 3):**
- Answer revealed with animated explanation (Orbit explains column by column)
- ElevenLabs: full explanation read aloud
- No score penalty — encouragement only

No negative scoring. Encouragement-first approach always.

### 9.4 World Map (IntelliPlay™ World Tour)

| World | Country | Business | Focus | Difficulty |
|---|---|---|---|---|
| 1 | USA | Liberty Cookie Factory | no regrouping | Easy |
| 2 | United Kingdom | Thames Toy Workshop | no regrouping → ones regroup | Easy |
| 3 | Japan | Sakura Origami Studio | ones regroup | Easy–Medium |
| 4 | India | Mumbai Spice Bazaar | tens regroup | Medium |
| 5 | Brazil | Rio Fruit Market | ones + tens regroup | Medium |
| 6 | Egypt | Cairo Lantern Workshop | full regroup | Medium–Hard |
| 7 | Australia | Sydney Surfboard Shop | missing factor / digit | Hard |
| 8 | Mexico | Mexico City Taco Fiesta | estimation + exact product | Hard |
| 9 | France | Paris Boulangerie | spot the error | Hard |
| 10 | Kenya | Nairobi Safari Supply Lodge | mixed review, all 10 question types | Hardest |

**Unlock gate:** ≥6/10 correct (1-star minimum) required to advance to the next
world. 3 stars in a world unlocks a hidden "Bonus Shipment" (3 extra questions).

═══════════════════════════════════════════════════════════════════════════════

## 10. AUDIO & NARRATION DESIGN

### 10.1 Voice Pipeline

- **Provider:** ElevenLabs (exclusively — no browser Web Speech API fallback)
- **Voice profile:** matches the reference repository's configuration (Alice,
  multilingual model) by default, pending confirmation of a specific reference audio
  sample
- **API Key Env Var:** `VITE_ELEVENLABS_API_KEY`

### 10.2 Speech Styles

| Style | Use case |
|---|---|
| statement | Story narration, instructions |
| instruction | Simulation station prompts |
| question | Practice question read-aloud |
| encouragement | Correct answer feedback |
| emphasis | Key vocabulary highlight ("regroup", "carry") |
| thinking | Orbit's thinking moments |
| celebration | Badge unlock, world completion |

### 10.3 Pre-generated vs Dynamic Audio

All phase narration lines (Wonder, Story panels, Simulate instructions, Reflect
prompt, badge unlock messages, world completion) are pre-generated offline and stored
as static `.mp3` files mapped by an auto-generated text → file-path index. Practice
questions in the Play phase are generated dynamically if not already pre-cached, and
an in-memory cache prevents re-fetching identical text within a session. If no API
key is present, narration is silently skipped — there is no lower-quality fallback
voice, to keep narration quality consistent.

### 10.4 Narration Script Examples

**Phase 1 (Wonder) — style: thinking**
"John's cookie factory packs one hundred twenty-four cookies into every box."
"Today he must ship four boxes. How many cookies is that altogether?"
"Adding the same number four times would take forever — let's find a faster way!"

**Phase 2 (Story, Panel 3) — style: statement**
"Sarah's toy workshop in the United Kingdom packs two hundred thirteen toy cars into
each crate."
"She has three crates. Let's split the number into hundreds, tens, and ones."

**Phase 3 (Station C) — style: instruction**
"Now multiply the tens column. Don't forget to add any carried ten!"

**Phase 4 (Correct feedback) — style: celebration**
"Perfect! That shipment is ready to go!"

**Phase 5 (Reflect) — style: thinking**
"What a journey around the world! Which country's shop was trickiest for you, and
why?"

### 10.5 Audio Script Parity (1:1 Strict Parity Rule)

Every on-screen text string that is narrated must match the narration script exactly
— same words, same punctuation. This prevents confusion for learners who are
simultaneously listening and reading. Any UI text change requires updating both the
audio-generation phrase list and the on-screen narration text.

═══════════════════════════════════════════════════════════════════════════════

## 11. UX & VISUAL DESIGN REQUIREMENTS

### 11.1 Visual Theme

- **Reference UI:** `https://equal-tau.vercel.app/` (mirror exactly)
- **Reference Repo:** `https://github.com/dsamyak/equal`
- **Colours:** match the reference build's existing Intellia palette exactly —
  primary brand blue, accent gold/yellow for rewards and stars, soft coral/red for
  wrong-answer shake states, white card backgrounds with soft drop shadows, distinct
  phase-band colours matching the Intellia journey infographic
- **Typography:** rounded, friendly — Nunito or Fredoka One, slightly more compact
  than the Grade 1 reference build to suit Grade 3 reading levels
- **Illustrations:** flat, friendly, globally inclusive character and place
  illustrations (no single-country visual bias)
- **Base-ten blocks:** SVG-rendered hundred flats, ten rods, one cubes in distinct,
  consistent colours across the whole product

### 11.2 Layout Structure (mirrors equal-tau.vercel.app)

- **Top Bar:** Intellia logo | Lesson title "Multiply & Explore" | 5-phase dot tracker
- **Main Area:** Phase content (fills screen, responsive, smooth phase transitions)
- **Bottom Bar:** XP counter | Star count | Streak fire | Passport stamp count | Phase
  navigation arrows
- **Sidebar:** Hidden on mobile; shown on tablet+ as a vertical phase map

### 11.3 Primary Visual Components (used throughout all phases)

- **Base-Ten Block Diagram** — hundred flats / ten rods / one cubes, colour-coded by
  place value, animate in with a count-up effect
- **Area Model (Partial Product) Diagram** — three labelled vertical strips (H / T /
  O) with running totals
- **Column Algorithm Diagram** — standard vertical multiplication layout with
  dynamically appearing carry boxes above each column

### 11.4 Accessibility

- Large tap targets (minimum 44×44px on all interactive elements)
- WCAG AA colour contrast on all text elements
- All narration via ElevenLabs (premium, consistent voice)
- Keyboard navigable (Tab + Enter for all interactions)
- No mandatory time pressure (optional timer toggle in challenge mode only)
- Drag interactions have touch-equivalent tap+tap fallback throughout

### 11.5 Responsive Design

- Primary: iPad / tablet (768px+) — classroom context
- Secondary: Desktop browser (1024px+)
- Tertiary: Mobile (375px+) — stacked single-column layout

═══════════════════════════════════════════════════════════════════════════════

## 12. CONTENT REQUIREMENTS

### 12.1 Simulation Visuals

- Base-ten block sets: SVG hundred flats, ten rods, one cubes, recoloured per
  country's product theme without changing block proportions
- Area-model strips: clean whitespace, large bold partial-product numerals
- Column algorithm: large bold typography, one highlighted digit input per step,
  carry boxes appear/disappear with animation

### 12.2 Question Bank Coverage

- All 10 question types × 10 questions = 100 unique question objects in a single
  question bank data file
- Questions randomised per session using Fisher-Yates shuffle — **every question is
  randomised, and the full 100-question set is reshuffled each session, so no two
  sessions present the same order or composition**
- MCQ / missing-digit distractors are always plausible (place-value slips, off-by-one
  carry errors, or omitted carries) rather than arbitrary wrong numbers

### 12.3 Word Problem Format

**Multiplicative (repeated groups):**
"[Name] packs [3-digit group size] [objects] into each [container]. [He/She] has
[1-digit] [containers]. How many [objects] altogether?"

**Estimation then exact:**
"[Name] needs to find [3-digit] × [1-digit]. First round [3-digit] to the nearest
hundred to estimate. Then find the exact product."

**Spot the error:**
"[Name] wrote [3-digit] × [1-digit] = [incorrect product]. Is this correct? If not,
which column has the mistake?"

### 12.4 Audio Script Parity

Every on-screen text string that is narrated must match the narration script exactly
— see Section 10.5.

═══════════════════════════════════════════════════════════════════════════════

## 13. SUCCESS CRITERIA (v1.0)

| Criterion | Target |
|---|---|
| All 100 questions randomised correctly, every session | ✅ Required |
| All 3 simulation stations functional (concrete, pictorial, abstract) | ✅ Required |
| All 6 screens navigable end-to-end | ✅ Required |
| Gamification (XP, stars, passport stamps, 9 badges) working | ✅ Required |
| World map 10-country progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration | ✅ Required |
| Audio pipeline (pre-gen + dynamic) functional | ✅ Required |
| Mobile/tablet responsive layout | ✅ Required |
| Global Grade 3 multiplication syllabus 100% covered | ✅ Required |
| Loads in < 3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches equal-tau.vercel.app structure | ✅ Required |
| Hosted correctly at intelliasg.com lesson URL | ✅ Required |

═══════════════════════════════════════════════════════════════════════════════

## 14. OUT OF SCOPE (v1.0)

- Teacher dashboard / backend analytics
- Student login / account persistence across devices
- Multiplayer or class competition features
- Parent progress report emails
- Print worksheet generation
- Multiplying 2-digit by 2-digit numbers, or 3-digit by 2-digit numbers (separate
  future modules)
- Division content (Lesson 4.x is a separate module)
- Assessment against a full curriculum (broader test engine)

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | June 2026
**Product:** Intellia 360 — Grade 3 Math, Lesson 3.3
**Lesson Title:** Multiplying 3-Digit Numbers by 1-Digit Numbers
**Curriculum:** Global Grade 3 / Year 4 Mathematics (Singapore MOE, UK NC, US CCSS
bridge, CBSE, Australian Curriculum)
**Reference UI:** https://equal-tau.vercel.app/
**Reference Repo:** https://github.com/dsamyak/equal
**Audio Pipeline:** ElevenLabs (default voice profile matched to reference repo,
pending confirmation of a specific reference audio sample)
**Parent Course Page:** https://intelliasg.com/courses/grade-3-math/
**Lesson URL:** https://intelliasg.com/courses/grade-3-math/lessons/multiplying-3-digit-numbers-by-1-digit-numbers/
