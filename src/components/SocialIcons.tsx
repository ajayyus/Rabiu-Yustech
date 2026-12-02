import { Mail } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';

interface IconProps {
  className?: string;
}

export function FiverrIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.25 16.25v-6.5h-4.5V8.9c0-.88.58-1.35 1.55-1.35h1.5V4.5h-2.1C9.92 4.5 8.5 5.95 8.5 8.65v1.1H6.5v3.05h2v6.45h3.25v-6.45h2.7v6.45h3.25c-.96 0-1.45-1.28-1.45-3Z" />
      <circle cx="16.1" cy="6.1" r="1.65" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 8.5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88ZM5.25 19.25h3.38V9.9H5.25v9.35Zm5.5 0h3.36v-4.9c0-1.3.25-2.55 1.85-2.55 1.58 0 1.6 1.48 1.6 2.63v4.82h3.38v-5.3c0-2.6-.56-4.6-3.6-4.6-1.46 0-2.44.8-2.84 1.56h-.04V9.9H10.75v9.35Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.6 5.82A4.48 4.48 0 0 0 19.5 7v2.95a7.27 7.27 0 0 1-3-.75v5.62a5.32 5.32 0 1 1-4.57-5.27v3.04a2.38 2.38 0 1 0 1.62 2.26V3.5h3.05c0 .84.33 1.65 1 2.32Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.56 7.45L3.5 20.5l1.4-4.27A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M9.4 8.9c.2-.45.42-.46.63-.47h.54c.18 0 .42.06.64.55.22.49.75 1.72.81 1.85.07.13.11.28.02.45-.08.18-.13.28-.26.43-.13.15-.27.33-.38.44-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.82 1.15 2.08 1.28.26.13.41.11.56-.06.15-.18.65-.75.82-1.01.18-.26.35-.22.59-.13.24.09 1.53.72 1.79.85.26.13.44.2.5.3.06.11.06.63-.15 1.24-.22.61-1.26 1.17-1.74 1.24-.46.07-1.04.1-1.68-.1-.39-.12-.89-.29-1.53-.57-2.68-1.16-4.43-3.85-4.56-4.03-.13-.18-1.09-1.45-1.09-2.77 0-1.32.69-1.97.94-2.24Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const SOCIAL_ICON_ITEMS = [
  {
    id: 'fiverr',
    label: 'Fiverr',
    href: CONTACT_LINKS.fiverr,
    external: true,
    Icon: FiverrIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: CONTACT_LINKS.linkedin,
    external: true,
    Icon: LinkedInIcon,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: CONTACT_LINKS.tiktok,
    external: true,
    Icon: TikTokIcon,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: CONTACT_LINKS.instagram,
    external: true,
    Icon: InstagramIcon,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: CONTACT_LINKS.whatsapp,
    external: true,
    Icon: WhatsAppIcon,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${CONTACT_LINKS.email}`,
    external: false,
    Icon: Mail,
  },
] as const;

export function SocialIconRow({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="group"
      className="flex flex-wrap items-center gap-2.5"
      aria-label="Social and freelancing profiles"
    >
      {SOCIAL_ICON_ITEMS.map(({ id, label, href, external, Icon }) => (
        <a
          key={id}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          title={label}
          className={`inline-flex items-center justify-center rounded-lg border border-[#d6c6f0]/20 bg-[#171022] text-[#e6ddf4] transition-colors duration-150 hover:border-[#b9f34c] hover:bg-[#b9f34c] hover:text-[#120d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c] ${
            compact ? 'size-9' : 'size-10'
          }`}
        >
          <Icon className={compact ? 'size-4' : 'size-[18px]'} />
        </a>
      ))}
    </div>
  );
}
