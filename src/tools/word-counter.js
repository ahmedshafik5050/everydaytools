/**
 * Text statistics for the word counter.
 * Sentence counting follows one rule: a sentence ends at a run of . ! ? ؟
 * that is followed by whitespace or the end of the text. Text with no
 * end punctuation therefore reports zero sentences, which the page states.
 */
export function analyzeText(text) {
  const source = typeof text === 'string' ? text : '';
  const trimmed = source.trim();

  const words = trimmed ? trimmed.split(/\s+/u).length : 0;
  const characters = [...source].length;
  const charactersNoSpaces = [...source.replace(/\s/gu, '')].length;
  const sentenceEnds = source.match(/[.!?؟]+(?=\s|$)/gu);
  const sentences = trimmed ? (sentenceEnds ? sentenceEnds.length : 0) : 0;
  const paragraphs = source
    .split(/\n\s*\n/u)
    .map((block) => block.trim())
    .filter((block) => block.length > 0).length;
  const readingTime = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingTime,
    lines: source === '' ? 0 : source.split(/\r\n|\r|\n/u).length,
  };
}
