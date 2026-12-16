// Lightweight inline SVG icons (no icon library = faster page loads).
type P = { className?: string };

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
);
export const MailIcon = ({ className }: P) => (
  <svg {...base} className={className}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.6 3.6 0 0 0-1.1 2.6 6.2 6.2 0 0 0 1.3 3.3 14.2 14.2 0 0 0 5.5 4.8c2 .9 2.8 1 3.8.8a3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.4zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 12 23.7 11.8 11.8 0 0 0 20.4 3.6z" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);
export const StarIcon = ({ className }: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
);
export const ArrowIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
);
export const SmileIcon = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg>
);
export const AwardIcon = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="8" r="6" /><path d="M15.5 13 17 22l-5-3-5 3 1.5-9" /></svg>
);
export const SupportIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" /></svg>
);
export const HotelIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 21V7l9-4 9 4v14" /><path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" /><path d="M2 21h20" /></svg>
);
export const CarIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 17H3v-5l2-5h11l3 5h2v5h-2" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="16.5" cy="17.5" r="2.5" /><path d="M10 17h4M5 12h14" /></svg>
);
export const DriverIcon = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="2.5" /><path d="M12 14.5V22M9.6 11.3 2.5 9M14.4 11.3l7.1-2.3" /></svg>
);
export const CompassIcon = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="10" /><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z" /></svg>
);
export const JeepIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 16V10l2-4h9l2 4h4l1 3v3h-2" /><circle cx="7" cy="16.5" r="2.5" /><circle cx="17" cy="16.5" r="2.5" /><path d="M9.5 16.5h5M8 6v4M3 10h17" /></svg>
);
export const CalendarIcon = ({ className }: P) => (
  <svg {...base} className={className}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
);
export const CheckIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M20 6 9 17l-5-5" /></svg>
);
export const QuoteIcon = ({ className }: P) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}><path d="M9.6 6C6 7.6 4 10.4 4 14.2 4 16.6 5.4 18 7.2 18c1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.6-2.8-.3 0-.6 0-.8.1.4-1.7 1.8-3.3 3.8-4.4zm9 0C15 7.6 13 10.4 13 14.2c0 2.4 1.4 3.8 3.2 3.8 1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.6-2.8-.3 0-.6 0-.8.1.4-1.7 1.8-3.3 3.8-4.4z" /></svg>
);
export const MenuIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);
export const CloseIcon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const SunIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
export const MoonIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
