import { HeadingWithAccent } from './HeadingWithAccent';

interface SectionMarkerProps {
  number: string;
  eyebrowLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  intro?: string;
  align?: 'left' | 'center';
  lightMode?: boolean;
  className?: string;
}

export function SectionMarker({
  number,
  eyebrowLabel,
  titlePrefix,
  titleAccent,
  titleSuffix = '',
  intro,
  align = 'left',
  lightMode = false,
  className = '',
}: SectionMarkerProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const eyebrowColor = lightMode ? 'text-[#6d28d9]' : 'text-[#9b6bff]';
  const titleColor = lightMode ? 'text-[#191422]' : 'text-[#f3eff9]';
  const accentColor = lightMode ? 'text-[#6d28d9]' : 'text-[#b9f34c]';
  const introColor = lightMode ? 'text-[#5d536b]' : 'text-[#b5abc7]';

  return (
    <div className={`flex flex-col ${alignClass} max-w-[66ch] ${className}`}>
      <p className={`eyebrow ${eyebrowColor} mb-4`}>
        {number} — {eyebrowLabel}
      </p>
      <HeadingWithAccent
        as="h2"
        prefix={titlePrefix}
        accent={titleAccent}
        suffix={titleSuffix}
        className={titleColor}
        accentClassName={accentColor}
      />
      {intro && <p className={`mt-5 text-[16px] sm:text-[17px] leading-[1.7] ${introColor}`}>{intro}</p>}
    </div>
  );
}
