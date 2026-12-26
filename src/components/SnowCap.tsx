import { WINTER_THEME_ENABLED } from "@/lib/site";

/**
 * Asymmetrical, natural snow accumulation resting along the top edge of the terminal.
 * Features quiet bare/dusted stretches, low irregular drifts leaning toward corners,
 * soft contours and delicate frost details — avoiding a uniform waveform appearance.
 */
export function TerminalSnowCap() {
  if (!WINTER_THEME_ENABLED) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[10px] left-0 right-0 h-[18px] z-20 overflow-visible"
    >
      <svg
        viewBox="0 0 800 20"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        {/* Subtle frost dusting across the top border */}
        <rect x="0" y="9.4" width="800" height="1.2" fill="#E4E4E7" fillOpacity="0.24" />

        {/* Left corner drift — settles naturally into the edge */}
        <path
          d="M0 10.6 C4 7.8, 12 6.2, 24 6.5 C39 6.8, 52 8.9, 68 9.2 C84 9.5, 96 6.8, 114 7.2 C132 7.6, 146 10.0, 166 10.6 Z"
          fill="#FAFAFA"
          fillOpacity="0.9"
        />
        <path
          d="M6 8.2 C16 6.4, 28 6.4, 38 7.6 C26 7.8, 15 8.0, 6 8.2 Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />

        {/* Thin broken dusting patch */}
        <path
          d="M196 10.6 C210 9.0, 228 8.8, 244 9.6 C258 10.2, 272 9.4, 286 10.6 Z"
          fill="#E4E4E7"
          fillOpacity="0.48"
        />

        {/* Subtle mid-left pillow drift */}
        <path
          d="M324 10.6 C338 8.8, 354 7.4, 376 7.8 C396 8.2, 412 9.8, 434 10.6 Z"
          fill="#FAFAFA"
          fillOpacity="0.78"
        />

        {/* Faint scattered frost */}
        <ellipse cx="486" cy="9.9" rx="22" ry="0.9" fill="#FAFAFA" fillOpacity="0.34" />
        <ellipse cx="534" cy="10.0" rx="12" ry="0.7" fill="#E4E4E7" fillOpacity="0.3" />

        {/* Right shoulder drift — broader, slightly thicker accumulation */}
        <path
          d="M578 10.6 C598 9.6, 616 7.8, 640 7.0 C664 6.2, 686 8.4, 706 8.8 C728 9.2, 744 5.2, 768 5.6 C784 5.9, 794 7.8, 800 10.2 L800 10.8 Z"
          fill="#FAFAFA"
          fillOpacity="0.92"
        />
        <path
          d="M744 6.4 C758 5.0, 774 5.1, 784 6.8 C770 6.5, 756 6.4, 744 6.4 Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
      </svg>

      {/* Delicate upper corner frost */}
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 absolute top-[9px] left-0 opacity-35"
        fill="none"
      >
        <path d="M0 0 L12 0 C7 2, 2.5 6, 0 12 Z" fill="#FAFAFA" fillOpacity="0.28" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 absolute top-[9px] right-0 opacity-35 scale-x-[-1]"
        fill="none"
      >
        <path d="M0 0 L12 0 C7 2, 2.5 6, 0 12 Z" fill="#FAFAFA" fillOpacity="0.28" />
      </svg>
    </div>
  );
}

/**
 * Minimal organic dusting along the top edge of the navbar CTA button.
 */
export function ButtonSnowCap() {
  if (!WINTER_THEME_ENABLED) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 8"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-[4px] left-[4px] right-[4px] h-[5px] w-[calc(100%-8px)]"
      fill="none"
    >
      <path
        d="M0 6.5 C10 3.2, 22 2.6, 36 4.4 C46 5.6, 56 6.2, 68 5.2 C82 4.0, 96 1.8, 110 3.6 C115 4.3, 118 5.4, 120 6.5 Z"
        fill="#FAFAFA"
        fillOpacity="0.9"
      />
    </svg>
  );
}
