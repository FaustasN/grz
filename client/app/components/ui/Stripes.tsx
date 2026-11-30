type SectionLabelProps = {
  /** `light` for dark backgrounds. */
  tone?: 'dark' | 'light';
  className?: string;
  children: React.ReactNode;
};

/** Eyebrow above section headings: a short uppercase label. */
export function SectionLabel({ tone = 'dark', className = '', children }: SectionLabelProps) {
  return (
    <p
      className={`font-sans text-xs font-semibold uppercase tracking-[0.16em] ${
        tone === 'light' ? 'text-white/80' : 'text-brand'
      } ${className}`}
    >
      {children}
    </p>
  );
}
