export function say(text) { return { text, style: 'statement' }; }
export function ask(text) { return { text, style: 'question' }; }
export function cheer(text) { return { text, style: 'encouragement' }; }
export function emphasize(text) { return { text, style: 'emphasis' }; }
export function think(text) { return { text, style: 'thinking' }; }
export function celebrate(text) { return { text, style: 'celebration' }; }

export const wonderPhaseNarration = [
  say("John runs a cookie factory in the USA!"),
  say("Each box holds 124 cookies…"),
  think("He needs to fill 4 boxes for a big order!"),
  think("That's 124 cookies… four times!"),
  ask("We could add 124 + 124 + 124 + 124…"),
  ask("But that's slow! Is there a faster way?"),
  celebrate("Yes! We can multiply: 124 × 4"),
  cheer("Let's learn to multiply big numbers step by step!")
];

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
  celebrate("One hundred forty-six times six is eight hundred seventy-six!")
];

export const simulatePhaseNarration = [
  say("Practice with three different strategies before your world tour quiz!")
];

export const allNarrations = [
  ...wonderPhaseNarration,
  ...storyPhaseNarration,
  ...simulatePhaseNarration
];

