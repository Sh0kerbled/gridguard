import { useI18n } from '../i18n';

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
  hideSubtitleMobile?: boolean;
}

export function Logo({ inverted = false, compact = false, hideSubtitleMobile = false }: LogoProps) {
  const { t } = useI18n();

  return (
    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3 select-none">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
          inverted
            ? 'border-sky-400/30 bg-white/10'
            : 'border-[#0B1F3A]/15 bg-[#0B1F3A]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path
            d="M16 3.5L26.5 8.5V16.2C26.5 22.3 22 26.8 16 28.5C10 26.8 5.5 22.3 5.5 16.2V8.5L16 3.5Z"
            stroke="#38BDF8"
            strokeWidth="1.8"
            fill="rgba(56, 189, 248, 0.14)"
          />
          <path
            d="M17.4 9.5L11.8 16.8H16L14.6 22.5L20.2 15.2H16L17.4 9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
      <div className="min-w-0">
        <div
          className={`text-base font-semibold tracking-tight leading-tight ${
            inverted ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          {t.brand.name}
        </div>
        {!compact && (
          <div
            className={`${
              hideSubtitleMobile ? 'hidden sm:block' : 'block'
            } text-[11px] leading-tight truncate max-w-[240px] lg:max-w-[300px] ${
              inverted ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {t.brand.subtitle}
          </div>
        )}
      </div>
    </div>
  );
}
