import { describe, it, expect } from 'vitest';
import { analyzeText } from '../src/tools/word-counter.js';

describe('Word Counter', () => {
  it('counts two words', () => {
    expect(analyzeText('Hello world').words).toBe(2);
  });

  it('counts zero words for empty text', () => {
    const result = analyzeText('');
    expect(result.words).toBe(0);
    expect(result.sentences).toBe(0);
    expect(result.paragraphs).toBe(0);
    expect(result.readingTime).toBe(0);
  });

  it('ignores repeated whitespace between words', () => {
    expect(analyzeText('  one   two\n\tthree  ').words).toBe(3);
  });

  it('counts characters with and without spaces', () => {
    const result = analyzeText('ab cd');
    expect(result.characters).toBe(5);
    expect(result.charactersNoSpaces).toBe(4);
  });

  it('counts characters by code point, not UTF-16 units', () => {
    expect(analyzeText('a😀').characters).toBe(2);
  });

  it('counts sentences by end punctuation', () => {
    expect(analyzeText('One. Two! Three?').sentences).toBe(3);
    expect(analyzeText('Really?! Yes.').sentences).toBe(2);
    expect(analyzeText('لا شك؟ نعم.').sentences).toBe(2);
  });

  it('counts paragraphs split by blank lines', () => {
    expect(analyzeText('First para.\n\nSecond para.\n\n\nThird.').paragraphs).toBe(3);
    expect(analyzeText('One line only').paragraphs).toBe(1);
  });

  it('estimates reading time at 200 words per minute', () => {
    const words = (count) => Array.from({ length: count }, () => 'word').join(' ');
    expect(analyzeText('one').readingTime).toBe(1);
    expect(analyzeText(words(200)).readingTime).toBe(1);
    expect(analyzeText(words(201)).readingTime).toBe(2);
    expect(analyzeText(words(401)).readingTime).toBe(3);
  });
});
