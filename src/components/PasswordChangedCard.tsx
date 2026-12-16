import React, { useId } from 'react';

interface PasswordChangedCardProps {
  onBackToAccount?: () => void;
}

export const PasswordChangedCard: React.FC<PasswordChangedCardProps> = ({
  onBackToAccount,
}) => {
  const uid = useId().replace(/:/g, '');
  const streakGradId = `ray-streak-${uid}`;
  const beamGradId = `ray-beam-${uid}`;

  return (
    <div className="liquid-glass-password-card w-full h-full overflow-hidden rounded-[26px] p-6 text-left select-none flex flex-col justify-between">
      {/* Diagonal Specular Light Rays from Top-Right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 356 290"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={streakGradId} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(210, 255, 242, 0.55)" />
            <stop offset="35%" stopColor="rgba(124, 248, 210, 0.18)" />
            <stop offset="100%" stopColor="rgba(124, 248, 210, 0)" />
          </linearGradient>
          <linearGradient id={beamGradId} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(160, 255, 226, 0.20)" />
            <stop offset="55%" stopColor="rgba(64, 210, 174, 0.05)" />
            <stop offset="100%" stopColor="rgba(64, 210, 174, 0)" />
          </linearGradient>
        </defs>
        <polygon points="278,0 330,0 218,122 184,96" fill={`url(#${beamGradId})`} />
        <polygon points="325,0 356,0 356,42 252,150 228,128" fill={`url(#${beamGradId})`} />
        <line x1="296" y1="0" x2="210" y2="90" stroke={`url(#${streakGradId})`} strokeWidth="0.9" />
        <line x1="336" y1="0" x2="226" y2="112" stroke={`url(#${streakGradId})`} strokeWidth="1" />
        <line x1="356" y1="24" x2="254" y2="128" stroke={`url(#${streakGradId})`} strokeWidth="0.9" />
        <line x1="356" y1="74" x2="288" y2="144" stroke={`url(#${streakGradId})`} strokeWidth="0.85" />
        <line x1="246" y1="52" x2="238" y2="60" stroke="rgba(235, 255, 248, 0.72)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="289" y1="48" x2="281" y2="56" stroke="rgba(235, 255, 248, 0.78)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="312" y1="70" x2="305" y2="77" stroke="rgba(235, 255, 248, 0.72)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="317" y1="114" x2="310" y2="121" stroke="rgba(235, 255, 248, 0.65)" strokeWidth="1.15" strokeLinecap="round" />
      </svg>

      <div className="relative z-10 flex flex-col">
        {/* Top-Left Translucent Emerald-Teal Shield Badge */}
        <div className="liquid-glass-shield-badge w-[54px] h-[54px] rounded-full flex items-center justify-center mb-6">
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path
              d="M12 2.5L4.75 5.65V11.3C4.75 16.12 7.84 20.54 12 21.85C16.16 20.54 19.25 16.12 19.25 11.3V5.65L12 2.5Z"
              fill="#FFFFFF"
            />
            <path
              d="M9.1 12.15L11.05 14.1L15.15 9.85"
              fill="none"
              stroke="#0B2D36"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Two-Line Bold Heading */}
        <h3 className="text-[22px] font-semibold leading-[1.24] tracking-[-0.02em] text-white">
          Your Password
          <br />
          Changed Successfully
        </h3>

        {/* Muted Teal-Sage Subtitle */}
        <p className="mt-2.5 text-[13px] font-normal leading-[1.45] text-[#8BB4BE]">
          You can now login with your new password
        </p>

        {/* Tactile White Cushioned Action Button */}
        <button
          type="button"
          onClick={onBackToAccount}
          className="liquid-glass-white-cta mt-6 w-full h-[50px] rounded-[16px] text-[13.5px] font-medium text-[#111827] cursor-pointer transition-transform duration-150 hover:brightness-[1.02] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2AF5B8]"
        >
          Back to My Account
        </button>
      </div>
    </div>
  );
};
