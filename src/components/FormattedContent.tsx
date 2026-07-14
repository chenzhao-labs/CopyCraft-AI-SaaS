"use client";

import { useId } from "react";
import type { ReactNode } from "react";

// ---------------------------------------------------------------------------
// Shared markdown-to-JSX renderer
// Supports: headings (h1-h3), bold, links, unordered & ordered lists,
//           blockquotes, horizontal rules, paragraphs.
// ---------------------------------------------------------------------------

function FormattedContent({ content }: { content: string }) {
  const idPrefix = useId();
  const lines = content.split("\n");
  const elements: ReactNode[] = [];

  let elIdx = 0;

  const nextKey = (tag: string) => `${idPrefix}-${tag}-${elIdx++}`;

  const processInline = (text: string): ReactNode[] => {
    const parts: ReactNode[] = [];
    const boldRegex = /\*\*(.*?)\*\*/g;
    const remaining = text;
    let match: RegExpExecArray | null;

    const boldSegments: Array<{ type: "text" | "bold"; value: string }> = [];
    let lastIdx = 0;
    while ((match = boldRegex.exec(remaining)) !== null) {
      if (match.index > lastIdx) {
        boldSegments.push({ type: "text", value: remaining.slice(lastIdx, match.index) });
      }
      boldSegments.push({ type: "bold", value: match[1] });
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < remaining.length) {
      boldSegments.push({ type: "text", value: remaining.slice(lastIdx) });
    }

    boldSegments.forEach((seg, si) => {
      if (seg.type === "text") {
        const linkRemaining = seg.value;
        let linkLastIdx = 0;
        const linkRegexFresh = /\[([^\]]+)\]\(([^)]+)\)/g;
        while ((match = linkRegexFresh.exec(linkRemaining)) !== null) {
          if (match.index > linkLastIdx) {
            parts.push(
              <span key={`i-t-${si}-${linkLastIdx}`}>{linkRemaining.slice(linkLastIdx, match.index)}</span>
            );
          }
          parts.push(
            <a
              key={`i-l-${si}-${match.index}`}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 underline underline-offset-2 hover:text-brand-700 transition-colors"
            >
              {match[1]}
            </a>
          );
          linkLastIdx = match.index + match[0].length;
        }
        if (linkLastIdx < linkRemaining.length) {
          parts.push(<span key={`i-t-${si}-${linkLastIdx}`}>{linkRemaining.slice(linkLastIdx)}</span>);
        }
      } else {
        parts.push(
          <strong key={`i-b-${si}`} className="font-semibold text-slate-900">
            {seg.value}
          </strong>
        );
      }
    });

    return parts;
  };

  const paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];
  let orderedListBuffer: string[] = [];
  let inList = false;
  let inOrderedList = false;

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      const text = paragraphBuffer.join(" ").trim();
      if (text) {
        elements.push(
          <p key={nextKey("p")} className="text-slate-700 leading-relaxed">
            {processInline(text)}
          </p>
        );
      }
      paragraphBuffer.length = 0;
    }
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      const listKey = nextKey("ul");
      elements.push(
        <ul key={listKey} className="space-y-1.5 mt-2 mb-4">
          {listBuffer.map((item, idx) => (
            <li key={`${listKey}-li-${idx}`} className="flex items-start gap-2 text-slate-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
              <span>{processInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
    inList = false;
  };

  const flushOrderedList = () => {
    if (orderedListBuffer.length > 0) {
      const listKey = nextKey("ol");
      elements.push(
        <ol key={listKey} className="space-y-1.5 mt-2 mb-4 list-decimal list-inside">
          {orderedListBuffer.map((item, idx) => (
            <li key={`${listKey}-li-${idx}`} className="text-slate-700 pl-1">
              <span>{processInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      orderedListBuffer = [];
    }
    inOrderedList = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Horizontal rule
    if (/^---\s*$/.test(line)) {
      flushParagraph();
      flushList();
      flushOrderedList();
      elements.push(<hr key={nextKey("hr")} className="my-6 border-slate-200" />);
      continue;
    }

    // Heading
    if (/^#{1,3}\s/.test(line)) {
      flushParagraph();
      flushList();
      flushOrderedList();
      const hLevel = line.match(/^(#{1,3})/)![1].length;
      const hText = line.replace(/^#{1,3}\s*/, "");
      const Tag = `h${hLevel}` as "h1" | "h2" | "h3";
      const cls = {
        h1: "text-xl font-bold text-slate-900 mb-3",
        h2: "text-lg font-semibold text-slate-900 mb-2",
        h3: "text-base font-semibold text-slate-800 mb-1.5",
      }[Tag];
      elements.push(
        <Tag key={nextKey(Tag)} className={cls}>
          {processInline(hText)}
        </Tag>
      );
      continue;
    }

    // Blockquote
    if (/^>\s/.test(line)) {
      flushParagraph();
      flushList();
      flushOrderedList();
      const qText = line.replace(/^>\s*/, "");
      elements.push(
        <blockquote
          key={nextKey("bq")}
          className="border-l-4 border-brand-400 pl-4 py-1 my-3 text-slate-600 italic bg-brand-50/50 rounded-r-lg"
        >
          {processInline(qText)}
        </blockquote>
      );
      continue;
    }

    // Ordered list item
    if (/^\d+\.\s/.test(line)) {
      if (!inOrderedList) {
        flushParagraph();
        flushList();
        inOrderedList = true;
      }
      orderedListBuffer.push(line.replace(/^\d+\.\s*/, ""));
      continue;
    }

    // Unordered list item
    if (/^-\s/.test(line)) {
      if (!inList) {
        flushParagraph();
        flushOrderedList();
        inList = true;
      }
      listBuffer.push(line.replace(/^-\s*/, ""));
      continue;
    }

    // Empty line
    if (/^\s*$/.test(line)) {
      if (inList) flushList();
      else if (inOrderedList) flushOrderedList();
      else flushParagraph();
      continue;
    }

    // Regular text
    if (inList) flushList();
    if (inOrderedList) flushOrderedList();
    paragraphBuffer.push(line);
  }

  flushOrderedList();
  flushList();
  flushParagraph();

  return (
    <div className="space-y-4" suppressHydrationWarning>
      {elements}
    </div>
  );
}

export { FormattedContent };
