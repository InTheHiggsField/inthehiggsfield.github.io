// A Caesar cipher whose shift changes every day.
// Port of ShiftingCeaser.py; the matching Python is shown beside each step.
// Check it with: node --test src/lib/caesar.test.ts

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Python: letters = list(string.ascii_letters)
// The order is part of the puzzle: one step left of 'a' is 'Z'.
const LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Whole calendar days from `start` to `today`. */
export function daysBetween(start: Date, today: Date): number {
  // Python: days = (dt.date.today() - past).days
  // JavaScript dates also carry a clock time, so keep only year, month and day.
  // Using UTC stops daylight saving from making a day 23 or 25 hours long.
  const from = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const to = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return (to - from) / MS_PER_DAY;
}

/** Turn a day count into a shift from 1 to 25. */
export function shiftForDay(days: number): number {
  // Python: shift = days % 26
  const shift = days % 26;
  // Python: if shift == 0: shift = 9
  if (shift === 0) {
    return 9;
  }
  return shift;
}

/** Shift every letter left through LETTERS. Leave spaces and punctuation alone. */
export function encryptLeft(text: string, shift: number): string {
  let result = '';
  // Python: for i in range(0, len(array))
  for (const ch of text) {
    // Python: letters.index(letter), except indexOf gives -1 for a non-letter.
    const index = LETTERS.indexOf(ch);
    if (index === -1) {
      result += ch;
    } else {
      // Python: letters[index - shift]
      // Python counts back from the end when the index is negative. JavaScript
      // doesn't, so add 52 first, then % 52 brings it back into range.
      result += LETTERS[(index - shift + LETTERS.length) % LETTERS.length];
    }
  }
  return result;
}
