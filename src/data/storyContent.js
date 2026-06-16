// ──────────────────────────────────────────────────
// Story Phase Content (6 Panels)
// ──────────────────────────────────────────────────

export const STORY_PANELS = [
  // Concrete
  {
    id: 0,
    cpa: 'concrete',
    country: 'USA',
    character: 'John',
    visual: 'baseTenBlocks',
    problem: { multiplicand: 124, multiplier: 4 },
    narration: [
      { text: "Here in the USA, John's factory packs one hundred twenty-four cookies per box.", style: 'statement' },
      { text: "He needs four boxes. We can show one hundred twenty-four with base-ten blocks.", style: 'instruction' },
    ],
  },
  {
    id: 1,
    cpa: 'concrete',
    country: 'USA',
    character: 'John',
    visual: 'baseTenBlocksRegroup',
    problem: { multiplicand: 124, multiplier: 4 },
    narration: [
      { text: "Four groups of four ones makes sixteen. That's more than nine, so we must regroup!", style: 'emphasis' },
      { text: "Ten ones become one ten. Now we have four hundred ninety-six cookies in all.", style: 'encouragement' },
    ],
  },
  // Pictorial
  {
    id: 2,
    cpa: 'pictorial',
    country: 'United Kingdom',
    character: 'Sarah',
    visual: 'areaModel',
    problem: { multiplicand: 213, multiplier: 3 },
    narration: [
      { text: "Over in the United Kingdom, Sarah packs two hundred thirteen toy cars in each crate.", style: 'statement' },
      { text: "For three crates, we can split the number into hundreds, tens, and ones.", style: 'thinking' },
    ],
  },
  {
    id: 3,
    cpa: 'pictorial',
    country: 'United Kingdom',
    character: 'Sarah',
    visual: 'areaModelSum',
    problem: { multiplicand: 213, multiplier: 3 },
    narration: [
      { text: "Two hundred times three is six hundred. Ten times three is thirty. Three times three is nine.", style: 'statement' },
      { text: "Six hundred plus thirty plus nine equals six hundred thirty-nine toy cars!", style: 'celebration' },
    ],
  },
  // Abstract
  {
    id: 4,
    cpa: 'abstract',
    country: 'Japan',
    character: 'Yuki',
    visual: 'columnAlgo',
    problem: { multiplicand: 146, multiplier: 6 },
    narration: [
      { text: "In Japan, Yuki makes one hundred forty-six origami cranes a day.", style: 'statement' },
      { text: "How many in six days? Let's use the standard algorithm.", style: 'instruction' },
    ],
  },
  {
    id: 5,
    cpa: 'abstract',
    country: 'Japan',
    character: 'Yuki',
    visual: 'columnAlgoCarry',
    problem: { multiplicand: 146, multiplier: 6 },
    narration: [
      { text: "Multiply ones, then tens, then hundreds. Carry any extra to the next column.", style: 'emphasis' },
      { text: "One hundred forty-six times six is eight hundred seventy-six!", style: 'celebration' },
    ],
  },
];
