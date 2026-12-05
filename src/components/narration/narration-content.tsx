"use client";
import { useIsFirefox } from "@/hooks/use-is-firefox";
import { parseContent, splitWithDiacritics, type PartType } from "@/lib/content-parser";
import { type Footnote } from "@/types/narration";
import { useState } from "react";
import Button from "../button/button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover";
interface Props {
  content: string;
  footnotes: Footnote[];
}

const PREVIEW_BLOCKS = 4;

const PART_STYLES: Record<PartType, string> = {
  quran: "text-text-quran",
  narration: "text-text-arabic",
  translation: "text-text-neutral",
  footer: "text-text-diacritic",
};

const DIACRITIC_TYPES: PartType[] = ["quran", "narration"];

export default function NarrationContent({ content, footnotes }: Props) {
  const [expanded, setExpanded] = useState(false);
  const blocks = parseContent(content);
  const visibleBlocks = expanded ? blocks : blocks.slice(0, PREVIEW_BLOCKS);
  const hasMore = blocks.length > PREVIEW_BLOCKS;
  const isFirefox = useIsFirefox();

  const footnoteMap = footnotes.map((f) => [f.explanation]);

  function renderPart(part: { text: string; type: PartType }, partIndex: number) {
    if (part.type === "footer") {
      return (
        <Popover key={partIndex}>
          <PopoverTrigger asChild>
            <span className={`${PART_STYLES.footer} cursor-pointer`}>{part.text} </span>
          </PopoverTrigger>
          <PopoverContent className="">
            {footnoteMap.map((item, index) => (
              <p className="leading-quran" key={index}>
                {item}
              </p>
            ))}
          </PopoverContent>
        </Popover>
      );
    }

    if (DIACRITIC_TYPES.includes(part.type)) {
      const charParts = splitWithDiacritics(part.text);

      if (isFirefox) {
        return (
          <span key={partIndex}>
            {charParts.map((cp, i) => {
              return (
                <span key={i} className={cp.isDiacritic ? "text-red-500" : PART_STYLES[part.type]}>
                  {cp.text}
                </span>
              );
            })}{" "}
          </span>
        );
      }
      return (
        <span key={partIndex}>
          {charParts.map((cp, i) => {
            return (
              <span key={i} className={cp.isDiacritic ? "text-red-500" : PART_STYLES[part.type]}>
                &#8203;
                {cp.text}
              </span>
            );
          })}{" "}
        </span>
      );
    }
    return (
      <span key={partIndex} className={PART_STYLES[part.type]}>
        {part.text}{" "}
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-3 text-body leading-loose">
      {visibleBlocks.map((block, blockIndex) => (
        <p key={blockIndex}>
          {block.parts.map((part, partIndex) => {
            return renderPart(part, partIndex);
          })}
        </p>
      ))}
      {hasMore && (
        <Button variant="link" onClick={() => setExpanded((prev) => !prev)} className="self-start">
          {expanded ? "نمایش کمتر" : "نمایش کامل..."}
        </Button>
      )}
    </div>
  );
}
