import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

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
  delay = 0,
}: HeadingWithAccentProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;
  const sizeClass = as === 'h1' ? 'display-h1' : as === 'h2' ? 'display-h2' : 'display-h3';

  if (reducedMotion) {
    return (
      <Tag className={`${sizeClass} ${className}`}>
        {prefix}
        <em className={`italic font-normal ${accentClassName}`}>{accent}</em>
        {suffix}
      </Tag>
    );
  }

  return (
    <Tag className={`${sizeClass} overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {prefix}
        <em className={`italic font-normal ${accentClassName}`}>{accent}</em>
        {suffix}
      </motion.span>
    </Tag>
  );
}
