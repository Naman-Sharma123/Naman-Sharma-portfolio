import type { ReactNode } from "react";

// Matches meaningful engineering impact metrics (e.g. 20,000+, 1,200+, ~20,000, 67%, 10+, 8+, 50+)
// while avoiding dates/years like 2025 or 2026.
const METRIC_SOURCE =
  "(~?\\d{1,3}(?:,\\d{3})+\\+?|~?\\d{1,3}\\+|\\d{1,3}%)(?=\\s|[.,;:]|$)";

export default function EmphasizeMetrics({ text }: { text: string }): ReactNode {
  const regex = new RegExp(METRIC_SOURCE, "g");
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    const start = match.index;

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    parts.push(
      <strong key={`${start}-${token}`} className="font-semibold text-charcoal">
        {token}
      </strong>
    );

    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
