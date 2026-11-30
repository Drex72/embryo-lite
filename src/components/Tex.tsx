"use client";
import katex from "katex";

export function Tex({ tex, display }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { throwOnError: false, strict: "ignore", displayMode: display });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// Text with inline $...$ maths (AI replies).
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\$[^$]+\$)/g).map((part, i) =>
        part.startsWith("$") && part.endsWith("$") && part.length > 2 ? <Tex key={i} tex={part.slice(1, -1)} /> : <span key={i}>{part}</span>,
      )}
    </>
  );
}
