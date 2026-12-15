const PLATFORMS = [
  {
    name: 'Facebook',
    bg: 'bg-[#1877F2] hover:bg-[#1877F2]/90',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    bg: 'bg-[#25D366] hover:bg-[#25D366]/90',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.2.1.9-.1 1.6z" />
      </svg>
    ),
  },
  {
    name: 'Nextdoor',
    bg: 'bg-[#00B246] hover:bg-[#00B246]/90',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 3 2 10.5l1.8 2.4L6 11.2V20h5v-5.5h2V20h5v-8.8l2.2 1.7L22 10.5 12 3z" />
      </svg>
    ),
  },
  {
    name: 'X',
    bg: 'bg-slate-950 hover:bg-slate-900 border border-white/20',
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M18.2 2H21l-6.5 7.4L22 22h-6l-4.7-6.2L5.8 22H3l7-8L2.6 2h6.1l4.2 5.6L18.2 2zm-1 18h1.7L7.2 3.9H5.4L17.2 20z" />
      </svg>
    ),
  },
];

export function SocialShareIcons({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {PLATFORMS.map((p) => (
        <button
          key={p.name}
          type="button"
          aria-label={`Share on ${p.name}`}
          title={`Share on ${p.name}`}
          className={`w-9 h-9 rounded-full text-white flex items-center justify-center transition-colors shadow-sm ${p.bg}`}
        >
          {p.svg}
        </button>
      ))}
    </div>
  );
}
