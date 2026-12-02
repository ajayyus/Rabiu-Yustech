interface HeadingWithAccentProps {
  as?: 'h1' | 'h2' | 'h3';
  prefix: string;
  accent: string;
  suffix?: string;
  className?: string;
  accentClassName?: string;
  delay?: number;
}

export function HeadingWithAccent({
  as = 'h2',
  prefix,
  accent,
  suffix = '',
  className = '',
  accentClassName = 'text-[#b9f34c]',
}: HeadingWithAccentProps) {
  const Tag = as;
  const sizeClass = as === 'h1' ? 'display-h1' : as === 'h2' ? 'display-h2' : 'display-h3';

  return (
    <Tag className={`${sizeClass} ${className}`}>
      {prefix}
      <em className={`italic font-normal ${accentClassName}`}>{accent}</em>
      {suffix}
    </Tag>
  );
}
