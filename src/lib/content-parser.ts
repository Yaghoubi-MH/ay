// lib/content-parser.ts
export type PartType = "quran" | "narration" | "translation" | "footer";

export interface ContentPart {
  text: string;
  type: PartType;
}

export interface ContentBlock {
  parts: ContentPart[];
  blockType: "narration" | "translation";
}

function parseBlockParts(text: string, blockType: "narration" | "translation"): ContentPart[] {
  const parts: ContentPart[] = [];
  const regex = /(\$[^$]+\$|@[^@]+@)/g;

  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const before = text.slice(lastIndex, match.index).trim();
    if (before) {
      parts.push({ text: before, type: blockType });
    }

    const [matched] = match;

    if (matched.startsWith("$")) {
      parts.push({ text: matched.slice(1, -1).trim(), type: "quran" });
    } else if (matched.startsWith("@")) {
      parts.push({ text: matched.slice(1, -1).trim(), type: "footer" });
    }

    lastIndex = match.index + matched.length;
  }

  const remaining = text.slice(lastIndex).trim();
  if (remaining) {
    parts.push({ text: remaining, type: blockType });
  }

  return parts;
}

export function parseContent(content: string): ContentBlock[] {
  return content
    .split("ظظظ")
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block, index) => {
      const blockType = index % 2 === 0 ? "narration" : "translation";
      return {
        blockType,
        parts: parseBlockParts(block, blockType),
      };
    });
}

export interface CharPart {
  text: string;
  isDiacritic: boolean;
}

const DIACRITICS = new Set([
  "\u064B",
  "\u064C",
  "\u064D",
  "\u064E",
  "\u064F",
  "\u0650",
  "\u0651",
  "\u0652",
  "\u0653",
  "\u0654",
  "\u0655",
  "\u0656",
  "\u0657",
  "\u0658",
  "\u0659",
  "\u065A",
  "\u065B",
  "\u065C",
  "\u065D",
  "\u065E",
  "\u065F",
  "\u0670",
]);

export function splitWithDiacritics(text: string): CharPart[] {
  return [...text].map((char) => ({
    // ← spread string to split by character
    text: char,
    isDiacritic: DIACRITICS.has(char),
  }));
}
