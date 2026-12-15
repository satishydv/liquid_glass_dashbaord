import React, { useId } from 'react';

interface IconProps {
  className?: string;
  active?: boolean;
}

/**
 * Shared silver-metallic / pearly-white gradient palette for sculpted UI icons.
 */
function useMetallicIds(prefix: string) {
  const uid = useId().replace(/:/g, '');
  return {
    primary: `${prefix}-p-${uid}`,
    secondary: `${prefix}-s-${uid}`,
    mask: `${prefix}-m-${uid}`,
  };
}

function MetallicDefs({
  primaryId,
  secondaryId,
  active,
}: {
  primaryId: string;
  secondaryId?: string;
  active?: boolean;
}) {
  return (
    <>
      <linearGradient id={primaryId} x1="0" y1="0" x2="0.25" y2="1">
        {active ? (
          <>
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FFF7F0" />
            <stop offset="100%" stopColor="#FDE2CC" />
          </>
        ) : (
          <>
            <stop offset="0%" stopColor="#E4E7F0" />
            <stop offset="48%" stopColor="#B4B9C8" />
            <stop offset="100%" stopColor="#7C8191" />
          </>
        )}
      </linearGradient>
      {secondaryId && (
        <linearGradient id={secondaryId} x1="0" y1="0" x2="0" y2="1">
          {active ? (
            <>
              <stop offset="0%" stopColor="#FFF0E4" />
              <stop offset="100%" stopColor="#FAD2B4" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#B8BDCC" />
              <stop offset="100%" stopColor="#626675" />
            </>
          )}
        </linearGradient>
      )}
    </>
  );
}

/* ============================================================================
   AI OVERVIEW CARD SCULPTED METALLIC ICONS (Reference Image 1)
   ============================================================================ */

/** AI-derived Comparison -> Warning sculpted metallic alert bubble + warning triangle */
export const MetallicWarningIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => {
  const ids = useMetallicIds('warn');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          {/* Crisp cutout exclamation mark inside speech bubble */}
          <rect x="8.8" y="6.2" width="2.1" height="4.8" rx="1.05" fill="black" />
          <circle cx="9.85" cy="13.05" r="1.1" fill="black" />
          {/* Subtle notch separating bottom-right warning triangle */}
          <path d="M12.4 20.4l4.1-7.4 4.1 7.4z" fill="black" stroke="black" strokeWidth="2.4" strokeLinejoin="round" />
        </mask>
      </defs>
      {/* Main sculpted metallic speech/alert bubble */}
      <path
        d="M5.4 3.5h9.2c1.7 0 3 1.3 3 3v6.8c0 1.7-1.3 3-3 3H8.4l-3.6 2.9c-.6.5-1.4 0-1.4-.7V6.5c0-1.7 1.3-3 2-3z"
        fill={`url(#${ids.primary})`}
        mask={`url(#${ids.mask})`}
      />
      {/* Sculpted metallic mini alert triangle badge bottom-right */}
      <path
        d="M16.5 13.7l3.7 6.5c.3.5-.1 1.2-.7 1.2h-7.4c-.6 0-1-.7-.7-1.2l3.7-6.5c.3-.5 1.1-.5 1.4 0z"
        fill={`url(#${ids.secondary})`}
      />
      <rect x="15.8" y="16.2" width="1.4" height="2.4" rx="0.7" fill="#141418" />
      <circle cx="16.5" cy="19.9" r="0.75" fill="#141418" />
    </svg>
  );
};

/** User Activity Heatmap -> AI forecast sculpted metallic crystal orb + 4-point sparkle */
export const MetallicForecastIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => {
  const ids = useMetallicIds('fcast');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          {/* 4-point AI star cutout inside the crystal orb */}
          <path d="M11.6 6.2l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1 1.1-2.9z" fill="black" />
        </mask>
      </defs>
      {/* Sculpted metallic crystal globe */}
      <circle cx="11.6" cy="10.2" r="6.7" fill={`url(#${ids.primary})`} mask={`url(#${ids.mask})`} />
      {/* Tiny metallic companion sparkle top-right */}
      <path
        d="M19.4 3.4l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"
        fill={`url(#${ids.primary})`}
      />
      {/* Sculpted curved pedestal base */}
      <path
        d="M6.4 18.8c.4-1.3 1.5-2.1 2.9-2.1h4.6c1.4 0 2.5.8 2.9 2.1.2.7-.3 1.4-1.1 1.4H7.5c-.8 0-1.3-.7-1.1-1.4z"
        fill={`url(#${ids.secondary})`}
      />
    </svg>
  );
};

/** Insights Card & Sidebar AI Overview -> Detailed sculpted solid radiating lightbulb */
export const MetallicInsightsBulbIcon: React.FC<IconProps> = ({
  className = 'w-[18px] h-[18px]',
  active = false,
}) => {
  const ids = useMetallicIds('bulb');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
      </defs>
      {/* 5 crisp radiating light rays */}
      <g stroke={`url(#${ids.primary})`} strokeWidth="1.9" strokeLinecap="round">
        <line x1="12" y1="2.2" x2="12" y2="4.1" />
        <line x1="5.1" y1="5.1" x2="6.5" y2="6.5" />
        <line x1="18.9" y1="5.1" x2="17.5" y2="6.5" />
        <line x1="2.4" y1="11.8" x2="4.3" y2="11.8" />
        <line x1="19.7" y1="11.8" x2="21.6" y2="11.8" />
      </g>
      {/* Solid sculpted bulb dome */}
      <path
        d="M12 6.2c-3.1 0-5.6 2.5-5.6 5.5 0 2 1.1 3.7 2.6 4.7.4.3.7.8.7 1.3v.3h4.6v-.3c0-.5.3-1 .7-1.3 1.5-1 2.6-2.7 2.6-4.7 0-3-2.5-5.5-5.6-5.5z"
        fill={`url(#${ids.primary})`}
      />
      {/* Sculpted two-tier screw base */}
      <rect x="9.4" y="19.1" width="5.2" height="1.5" rx="0.75" fill={`url(#${ids.secondary})`} />
      <path d="M10.4 21.4h3.2c-.3.7-.9 1.1-1.6 1.1s-1.3-.4-1.6-1.1z" fill={`url(#${ids.secondary})`} />
    </svg>
  );
};

/** Audience Card -> AI note sculpted metallic info orb with notched AI sparkle */
export const MetallicAiNoteIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => {
  const ids = useMetallicIds('note');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          {/* Crisp cutout "i" glyph */}
          <circle cx="11.2" cy="9.1" r="1.25" fill="black" />
          <rect x="10.05" y="11.6" width="2.3" height="5.6" rx="1.15" fill="black" />
          {/* Halo cutout for upper-right sparkle */}
          <path d="M18.2 2.4l1.1 2.7 2.7 1.1-2.7 1.1-1.1 2.7-1.1-2.7-2.7-1.1 2.7-1.1 1.1-2.7z" fill="black" stroke="black" strokeWidth="1.6" />
        </mask>
      </defs>
      {/* Solid sculpted silver info sphere */}
      <circle cx="11.2" cy="12.8" r="8.1" fill={`url(#${ids.primary})`} mask={`url(#${ids.mask})`} />
      {/* Sculpted metallic 4-point AI sparkle star top-right */}
      <path
        d="M18.2 2.4l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1 1-2.6z"
        fill={`url(#${ids.primary})`}
      />
    </svg>
  );
};

/* ============================================================================
   SIDEBAR & MOBILE ISLAND SCULPTED METALLIC NAV ICONS (Reference Image 2)
   ============================================================================ */

/** Overview — Exact 2x2 geometric cluster from Reference Image 2 (square, circle, 4-pt star, triangle) */
export const NavOverviewIcon: React.FC<IconProps> = ({
  className = 'w-[20px] h-[20px]',
  active = false,
}) => {
  const ids = useMetallicIds('nav-ov');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
      </defs>
      {/* Top-left: solid rounded square */}
      <rect x="3.5" y="3.5" width="7.4" height="7.4" rx="2.1" fill={`url(#${ids.primary})`} />
      {/* Top-right: solid circle */}
      <circle cx="16.8" cy="7.2" r="3.7" fill={`url(#${ids.primary})`} />
      {/* Bottom-left: solid 4-point star / diamond plus */}
      <path
        d="M7.2 12.6l1.35 2.85 2.85 1.35-2.85 1.35L7.2 21l-1.35-2.85L3 16.8l2.85-1.35L7.2 12.6z"
        fill={`url(#${ids.secondary})`}
      />
      {/* Bottom-right: solid rounded triangle */}
      <path
        d="M16.8 13.3l3.6 6.2c.35.6-.08 1.35-.78 1.35h-5.64c-.7 0-1.13-.75-.78-1.35l3.6-6.2z"
        fill={`url(#${ids.secondary})`}
      />
    </svg>
  );
};

/** Analytics — Exact sculpted Report Sheet with cutout ascending bars from Reference Image 2 */
export const NavAnalyticsIcon: React.FC<IconProps> = ({
  className = 'w-[20px] h-[20px]',
  active = false,
}) => {
  const ids = useMetallicIds('nav-an');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          {/* Ascending bar chart cutouts */}
          <rect x="7.8" y="14.2" width="2.1" height="4" rx="0.9" fill="black" />
          <rect x="11" y="11.4" width="2.1" height="6.8" rx="0.9" fill="black" />
          <rect x="14.2" y="8.6" width="2.1" height="9.6" rx="0.9" fill="black" />
        </mask>
      </defs>
      {/* Main sculpted document body with folded corner */}
      <path
        d="M6.8 3h6.8l5.4 5.4v10.2c0 1.3-1.1 2.4-2.4 2.4H6.8c-1.3 0-2.4-1.1-2.4-2.4V5.4C4.4 4.1 5.5 3 6.8 3z"
        fill={`url(#${ids.primary})`}
        mask={`url(#${ids.mask})`}
      />
      {/* Folded metallic top-right corner accent */}
      <path d="M13.6 3v3.8c0 .9.7 1.6 1.6 1.6H19L13.6 3z" fill={`url(#${ids.secondary})`} opacity="0.7" />
    </svg>
  );
};

/** Schedule — Sculpted solid metallic calendar with raised binder rings and masked date grid */
export const NavScheduleIcon: React.FC<IconProps> = ({
  className = 'w-[20px] h-[20px]',
  active = false,
}) => {
  const ids = useMetallicIds('nav-sc');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          {/* Header divider groove */}
          <rect x="3.5" y="9.1" width="17" height="1.4" fill="black" />
          {/* 2x2 sculpted date tile cutouts */}
          <rect x="7.2" y="12.2" width="2.6" height="2.4" rx="0.7" fill="black" />
          <rect x="11.2" y="12.2" width="2.6" height="2.4" rx="0.7" fill="black" />
          <rect x="15.2" y="12.2" width="2.2" height="2.4" rx="0.7" fill="black" />
          <rect x="7.2" y="16" width="2.6" height="2.4" rx="0.7" fill="black" />
          <rect x="11.2" y="16" width="2.6" height="2.4" rx="0.7" fill="black" />
        </mask>
      </defs>
      {/* Dual binder pins */}
      <rect x="7.2" y="2.6" width="2.2" height="4.2" rx="1.1" fill={`url(#${ids.primary})`} />
      <rect x="14.6" y="2.6" width="2.2" height="4.2" rx="1.1" fill={`url(#${ids.primary})`} />
      {/* Solid sculpted calendar body */}
      <rect
        x="3.6"
        y="5.2"
        width="16.8"
        height="15.8"
        rx="3.4"
        fill={`url(#${ids.primary})`}
        mask={`url(#${ids.mask})`}
      />
    </svg>
  );
};

/** Diet & Progress — Sculpted solid metallic pie chart with detached raised top-right wedge */
export const NavNutritionIcon: React.FC<IconProps> = ({
  className = 'w-[20px] h-[20px]',
  active = false,
}) => {
  const ids = useMetallicIds('nav-nu');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
      </defs>
      {/* Main 3/4 solid pie body */}
      <path
        d="M11 4.2a8.2 8.2 0 1 0 8.8 8.8c0-.5-.4-.9-.9-.9h-6.1c-.5 0-.9-.4-.9-.9V5.1c0-.5-.4-.9-.9-.9z"
        fill={`url(#${ids.secondary})`}
      />
      {/* Detached raised glossy top-right quadrant slice */}
      <path
        d="M13.6 3.2c-.5 0-.9.4-.9.9v5.9c0 .5.4.9.9.9h5.9c.5 0 .9-.4.9-.9a7.7 7.7 0 0 0-6.8-6.8z"
        fill={`url(#${ids.primary})`}
      />
    </svg>
  );
};

/** Settings — Sculpted solid 8-tooth precision metallic gear with masked center aperture */
export const NavSettingsIcon: React.FC<IconProps> = ({
  className = 'w-[20px] h-[20px]',
  active = false,
}) => {
  const ids = useMetallicIds('nav-st');
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <MetallicDefs primaryId={ids.primary} secondaryId={ids.secondary} active={active} />
        <mask id={ids.mask}>
          <rect width="24" height="24" fill="white" />
          <circle cx="12" cy="12" r="3.4" fill="black" />
        </mask>
      </defs>
      <path
        d="M10.4 2.8h3.2l.6 2.2c.6.2 1.2.4 1.8.8l2-1.1 2.3 2.3-1.1 2c.3.5.6 1.1.8 1.8l2.2.6v3.2l-2.2.6c-.2.6-.4 1.2-.8 1.8l1.1 2-2.3 2.3-2-1.1c-.5.3-1.1.6-1.8.8l-.6 2.2h-3.2l-.6-2.2c-.6-.2-1.2-.4-1.8-.8l-2 1.1-2.3-2.3 1.1-2c-.3-.5-.6-1.1-.8-1.8l-2.2-.6v-3.2l2.2-.6c.2-.6.4-1.2.8-1.8l-1.1-2L6 4.7l2 1.1c.5-.3 1.1-.6 1.8-.8l.6-2.2z"
        fill={`url(#${ids.primary})`}
        mask={`url(#${ids.mask})`}
      />
    </svg>
  );
};
