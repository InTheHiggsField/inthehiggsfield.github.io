import test from 'node:test';
import assert from 'node:assert/strict';
import { daysBetween, shiftForDay, encryptLeft } from './caesar.ts';

test('daysBetween: counts calendar days', () => {
  assert.equal(daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 1)), 0);
  assert.equal(daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 31, 23, 59)), 30);
  assert.equal(daysBetween(new Date(2024, 1, 28), new Date(2024, 2, 1)), 2); // leap year
  assert.equal(daysBetween(new Date(2026, 0, 1), new Date(2026, 11, 31)), 364); // crosses DST
});

test('shiftForDay: wraps every 26 days, and 0 becomes 9', () => {
  assert.equal(shiftForDay(1), 1);
  assert.equal(shiftForDay(25), 25);
  assert.equal(shiftForDay(26), 9);
  assert.equal(shiftForDay(55), 3);
});

test('encryptLeft: shifts left through the 52-letter alphabet', () => {
  assert.equal(encryptLeft('def', 3), 'abc');
  assert.equal(encryptLeft('DEF', 3), 'ABC');
  assert.equal(encryptLeft('abc', 3), 'XYZ'); // past 'a' lands in the capitals
  assert.equal(encryptLeft('ABC', 3), 'xyz'); // past 'A' lands in lowercase
  assert.equal(encryptLeft('Hi, you.', 1), 'Gh, xnt.');
});

test('encryptLeft: matches the Python version', () => {
  assert.equal(encryptLeft('If you are a Cyber', 8), 'AX qgm SjW S uqTWj');
});

test('encryptLeft: shifting left by 52 - n more gets the message back', () => {
  const msg = 'If you are a Cyber Security Recruiter';
  for (let n = 1; n < 26; n++) {
    assert.notEqual(encryptLeft(msg, n), msg);
    assert.equal(encryptLeft(encryptLeft(msg, n), 52 - n), msg);
  }
});
