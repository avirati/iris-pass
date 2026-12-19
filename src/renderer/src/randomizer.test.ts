/**
 * @jest-environment node
 */
import {
  LETTERS_LOWERCASE,
  LETTERS_UPPERCASE,
  NUMBERS,
  SYMBOLS,
} from './globalConstants';
import { generateRandomPassword, IRandomizerConfig } from './randomizer';

const ALL_SETS: IRandomizerConfig = {
  passwordLength: 20,
  useLetters: true,
  useUppercaseChars: true,
  useNumbers: true,
  useSymbols: true,
};

describe('generateRandomPassword', () => {
  it('returns the requested length, even beyond the size of the character set', () => {
    const config = { ...ALL_SETS, useUppercaseChars: false, useSymbols: false };

    // 36 characters available, so this needs characters to repeat
    expect(
      generateRandomPassword({ ...config, passwordLength: 100 })
    ).toHaveLength(100);
    expect(
      generateRandomPassword({ ...config, passwordLength: 8 })
    ).toHaveLength(8);
  });

  it('only uses characters from the enabled sets', () => {
    const cases: [Partial<IRandomizerConfig>, string[]][] = [
      [{ useLetters: true }, LETTERS_LOWERCASE],
      [{ useUppercaseChars: true }, LETTERS_UPPERCASE],
      [{ useNumbers: true }, NUMBERS],
      [{ useSymbols: true }, SYMBOLS],
    ];

    cases.forEach(([enabled, allowed]) => {
      const password = generateRandomPassword({
        passwordLength: 100,
        useLetters: false,
        useUppercaseChars: false,
        useNumbers: false,
        useSymbols: false,
        ...enabled,
      });

      expect(password).toHaveLength(100);
      [...password].forEach((char) => expect(allowed).toContain(char));
    });
  });

  it('returns an empty string when no character set is enabled', () => {
    expect(
      generateRandomPassword({
        passwordLength: 20,
        useLetters: false,
        useUppercaseChars: false,
        useNumbers: false,
        useSymbols: false,
      })
    ).toBe('');
  });

  it('does not depend on the current time', () => {
    const spy = jest.spyOn(Date, 'now').mockReturnValue(1_700_000_000_000);

    const passwords = new Set(
      Array.from({ length: 50 }, () => generateRandomPassword(ALL_SETS))
    );
    spy.mockRestore();

    expect(passwords.size).toBe(50);
  });

  it('can produce every character in the enabled sets', () => {
    const seen = new Set(
      generateRandomPassword({ ...ALL_SETS, passwordLength: 5000 })
    );
    const all = [
      ...LETTERS_LOWERCASE,
      ...LETTERS_UPPERCASE,
      ...NUMBERS,
      ...SYMBOLS,
    ];

    all.forEach((char) => expect(seen).toContain(char));
  });
});
