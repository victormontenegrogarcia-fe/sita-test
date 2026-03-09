/**
 * ALGORITHM ANALYSIS
 * - Complexity: O(1) constant time.
 * - Note: I map the 1-based index 'n' to a 0-based offset 'r = n - 1'.
 * - Logic: Instead of counting plates one by one (iterative), I treat the plate
 * as a sequence of "levels" based on the number of letters. I determine which
 * level the index 'n' falls into and then use direct math (division and modulo)
 * to calculate the exact numeric and alphabetic parts instantly, regardless
 * of the index size.
 */
export function getPlate(n: number): string {
  if (n <= 0) return 'INVALID_INDEX';

  let r = n - 1;

  for (let numLetters = 0; numLetters <= 6; numLetters++) {
    const numDigits = 6 - numLetters;

    const numCombinations = Math.pow(10, numDigits) * Math.pow(26, numLetters);

    if (r < numCombinations) {
      const maxNumericalCombos = Math.pow(10, numDigits);

      const numericPart = r % maxNumericalCombos;
      const alphabeticIndex = Math.floor(r / maxNumericalCombos);

      const digitsStr =
        numDigits > 0 ? numericPart.toString().padStart(numDigits, '0') : '';

      const lettersStr = indexToLetters(alphabeticIndex, numLetters);

      return digitsStr + lettersStr;
    }

    r -= numCombinations;
  }

  return 'EXCEEDED_MAX_PLATES';
}

function indexToLetters(index: number, length: number): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  let tempIndex = index;

  for (let i = 0; i < length; i++) {
    const charIndex = tempIndex % 26;
    result = alphabet[charIndex] + result;
    tempIndex = Math.floor(tempIndex / 26);
  }

  return result;
}

