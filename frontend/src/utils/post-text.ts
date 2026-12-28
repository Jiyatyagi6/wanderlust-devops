// Turns the text of a post into parts. A line that starts with "## " is a heading.
export type PostPart = { type: 'heading' | 'paragraph'; text: string; id: string };

// A very long paragraph is hard to read: start a new one after every four sentences
function shortParagraphs(line: string) {
  if (line.startsWith('## ') || line.length < 700) return [line];
  const sentences = line.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += 4) {
    paragraphs.push(sentences.slice(i, i + 4).join(' '));
  }
  return paragraphs;
}

export function splitPost(text: string): PostPart[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap(shortParagraphs)
    .map((line, index) => {
      const isHeading = line.startsWith('## ');
      return {
        type: isHeading ? 'heading' : 'paragraph',
        text: isHeading ? line.slice(3) : line,
        id: `part-${index}`,
      };
    });
}

// Most people read about 200 words in a minute
export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
}
