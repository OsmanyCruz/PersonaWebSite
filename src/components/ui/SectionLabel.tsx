"use client";

interface SectionLabelProps {
  label: string;
  number?: string;
}

export default function SectionLabel({ label, number }: SectionLabelProps) {
  return (
    <div className="mb-12 flex items-center gap-3">
      {number && (
        <span className="font-mono text-sm text-accent">{number}</span>
      )}
      <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
