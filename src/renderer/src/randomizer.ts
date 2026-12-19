import {
  LETTERS_LOWERCASE,
  LETTERS_UPPERCASE,
  NUMBERS,
  SYMBOLS,
} from './globalConstants';

export interface IRandomizerConfig {
  passwordLength: number;
  useLetters: boolean;
  useUppercaseChars: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
}

const UINT32_RANGE = 0x1_0000_0000;

// Uniform random integer in [0, max) from the platform CSPRNG. Values at or
// above the largest multiple of `max` are rejected so the modulo is unbiased.
const secureRandomIndex = (max: number): number => {
  const limit = Math.floor(UINT32_RANGE / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
};

export const generateRandomPassword = ({
  passwordLength,
  useLetters,
  useNumbers,
  useSymbols,
  useUppercaseChars,
}: IRandomizerConfig): string => {
  let dataset: string[] = [];

  if (useLetters) {
    dataset = [...dataset, ...LETTERS_LOWERCASE];
  }

  if (useUppercaseChars) {
    dataset = [...dataset, ...LETTERS_UPPERCASE];
  }

  if (useNumbers) {
    dataset = [...dataset, ...NUMBERS];
  }

  if (useSymbols) {
    dataset = [...dataset, ...SYMBOLS];
  }

  if (dataset.length === 0) {
    return '';
  }

  return Array.from(
    { length: passwordLength },
    () => dataset[secureRandomIndex(dataset.length)]
  ).join('');
};
