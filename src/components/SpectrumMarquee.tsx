interface MarqueeItem {
  text: string;
  color: string;
}

interface SpectrumMarqueeProps {
  items: MarqueeItem[];
  direction?: 'left' | 'right';
  surface?: 'light' | 'dark';
}

export function SpectrumMarquee({
  items,
  direction = 'left',
  surface = 'light',
}: SpectrumMarqueeProps) {
  const repeatedItems = [...items, ...items, ...items, ...items];
  const isDark = surface === 'dark';

  return (
    <div
      className={`marquee-wrapper relative overflow-hidden py-4 border-y ${
        isDark
          ? 'bg-slate-950 border-slate-800 text-slate-100'
          : 'bg-slate-50/90 border-slate-200/80 text-slate-900'
      }`}
      aria-label="Capabilities and industries ticker"
    >
      {/* Edge Fade Masks */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-10 bg-gradient-to-r ${
          isDark ? 'from-slate-950 to-transparent' : 'from-slate-50 to-transparent'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-10 bg-gradient-to-l ${
          isDark ? 'from-slate-950 to-transparent' : 'from-slate-50 to-transparent'
        }`}
        aria-hidden="true"
      />

      <div className={direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}>
        {repeatedItems.map((item, idx) => (
          <div
            key={`${item.text}-${idx}`}
            className="flex items-center gap-6 px-4 whitespace-nowrap shrink-0"
          >
            <span
              className={`font-display text-sm md:text-base font-semibold tracking-tight ${
                isDark ? 'text-white/90 hover:text-white' : item.color
              } transition-opacity`}
            >
              {item.text}
            </span>
            <span
              aria-hidden="true"
              className="w-5 h-[2px] rounded-full spectrum-gradient opacity-80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
