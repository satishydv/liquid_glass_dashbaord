import React, { useId, useState } from 'react';
import { X, Images } from 'lucide-react';

interface BauhausPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  palette: [string, string, string];
}

const BAUHAUS_COLLECTION: BauhausPhotoItem[] = [
  {
    id: 'bh-1',
    title: 'Wassily Armchair Study',
    subtitle: 'Chrome & yellow canvas · 1925',
    palette: ['#F7F2E4', '#E6CA4E', '#7A4E2D'],
  },
  {
    id: 'bh-2',
    title: 'Glass Block Atrium',
    subtitle: 'Dessau daylight study · North wing',
    palette: ['#E2E6EB', '#9CA3AF', '#4B5563'],
  },
  {
    id: 'bh-3',
    title: 'Cantilever Form No. 4',
    subtitle: 'Tubular steel geometry',
    palette: ['#EDEAE0', '#3B82F6', '#1E3A8A'],
  },
  {
    id: 'bh-4',
    title: 'Primary Plane Composition',
    subtitle: 'Exhibition hall · Gallery II',
    palette: ['#F5F0E6', '#EF4444', '#FACC15'],
  },
];

export const BauhausFolderCard: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [openGallery, setOpenGallery] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenGallery(true)}
        aria-label="Open Bauhaus folder with 32 photos"
        className="group relative w-[184px] h-[184px] shrink-0 rounded-[40px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.985] select-none"
        style={{
          boxShadow:
            '0 18px 38px rgba(8, 36, 128, 0.42), 0 6px 16px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Outer Squircle Royal Blue Folder Back */}
        <div
          className="absolute inset-0 rounded-[40px] overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #0D4EE2 0%, #0A40C4 58%, #0733A6 100%)',
            boxShadow:
              'inset 0 1.5px 1.5px rgba(178, 212, 255, 0.45), inset 0 -2px 4px rgba(3, 18, 72, 0.5)',
          }}
        >
          {/* Right / Back Photo (Architectural Glass Block Grid) */}
          <div
            className="absolute right-[13px] top-[34px] w-[90px] h-[94px] rounded-[15px] bg-white p-[3px] shadow-[0_6px_16px_rgba(4,16,64,0.35)] transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[3px]"
            style={{ transform: 'rotate(8deg)' }}
          >
            <div className="w-full h-full rounded-[12px] overflow-hidden bg-[#D5D9DF] relative">
              <svg viewBox="0 0 90 94" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id={`wall-gray-${uid}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ECEEF1" />
                    <stop offset="55%" stopColor="#B8BEC6" />
                    <stop offset="100%" stopColor="#6D747E" />
                  </linearGradient>
                </defs>
                <rect width="90" height="94" fill={`url(#wall-gray-${uid})`} />
                {/* Architectural glass-block window grid */}
                <g transform="translate(8, 8)">
                  <rect width="68" height="42" rx="1.5" fill="#9CA3AE" />
                  {Array.from({ length: 5 }, (_, r) =>
                    Array.from({ length: 8 }, (_, c) => (
                      <rect
                        key={`${r}-${c}`}
                        x={2 + c * 8.1}
                        y={2 + r * 7.8}
                        width="6.5"
                        height="6.2"
                        rx="0.8"
                        fill={r < 3 ? '#F4F7FA' : '#DCE1E7'}
                        opacity={0.85 - r * 0.08}
                      />
                    ))
                  )}
                </g>
                {/* Angled sunlit interior wall shadow */}
                <polygon points="0,48 90,62 90,94 0,94" fill="#828892" opacity="0.72" />
              </svg>
            </div>
          </div>

          {/* Left / Front Photo (Bauhaus Yellow Wassily Chair) */}
          <div
            className="absolute left-[18px] top-[23px] w-[104px] h-[106px] rounded-[16px] bg-white p-[3.5px] shadow-[0_10px_22px_rgba(4,16,64,0.42)] transition-transform duration-200 group-hover:-translate-y-[4px] group-hover:-translate-x-[1px]"
            style={{ transform: 'rotate(-8deg)' }}
          >
            <div className="w-full h-full rounded-[12.5px] overflow-hidden bg-[#F5F0E2] relative">
              <svg viewBox="0 0 104 106" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id={`room-bg-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stopColor="#FBF8EE" />
                    <stop offset="68%" stopColor="#EDE6D3" />
                    <stop offset="100%" stopColor="#DDD4BC" />
                  </linearGradient>
                  <linearGradient id={`wood-cab-${uid}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7E4C29" />
                    <stop offset="100%" stopColor="#4F2D15" />
                  </linearGradient>
                </defs>

                {/* Gallery Wall & Floor */}
                <rect width="104" height="106" fill={`url(#room-bg-${uid})`} />
                <line x1="65" y1="0" x2="65" y2="66" stroke="#D5CCB6" strokeWidth="1" />
                <polygon points="0,82 65,64 104,74 104,106 0,106" fill="#E6DEC8" />

                {/* Walnut Cabinet Edge on Right */}
                <polygon points="81,12 104,16 104,54 81,51" fill={`url(#wood-cab-${uid})`} />
                <line x1="81" y1="12" x2="81" y2="51" stroke="#3F210D" strokeWidth="1.2" />

                {/* Floor Shadow under Chair */}
                <ellipse cx="48" cy="86" rx="26" ry="7" fill="rgba(120, 108, 82, 0.24)" />

                {/* Wassily Chair — Back Chrome Frame */}
                <g stroke="#8E949E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M22 44 L22 79" />
                  <path d="M62 39 L62 73" />
                  <path d="M22 44 L62 39" />
                  <path d="M22 79 L44 86 L74 78 L62 73" />
                </g>

                {/* Yellow Canvas Backrest & Seat Slings */}
                <polygon points="24,42 60,37 61,51 25,56" fill="#E3C747" stroke="#C5A72B" strokeWidth="0.7" />
                <polygon points="24,60 66,54 72,66 31,73" fill="#DEC13E" stroke="#C1A328" strokeWidth="0.7" />
                {/* Left & Right Yellow Arm Straps */}
                <polygon points="20,52 46,48 48,54 22,58" fill="#EED359" />
                <polygon points="50,47 75,43 76,49 51,53" fill="#E7CA4C" />

                {/* Wassily Chair — Front Tubular Chrome Arms & Legs */}
                <g stroke="#B8BFC9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M20 51 L48 47 L48 84" />
                  <path d="M74 44 L74 78" />
                  <path d="M48 47 L74 44" />
                  <path d="M30 73 L72 66" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Front Translucent Frosted Liquid-Glass Blue Folder Pocket */}
        <svg
          viewBox="0 0 184 184"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`pocket-fill-${uid}`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#3B7CFA" stopOpacity="0.88" />
              <stop offset="48%" stopColor="#1D5CEB" stopOpacity="0.93" />
              <stop offset="100%" stopColor="#0E46D4" stopOpacity="0.98" />
            </linearGradient>
            <radialGradient id={`pocket-glow-${uid}`} cx="28%" cy="68%" r="48%">
              <stop offset="0%" stopColor="#94BFFF" stopOpacity="0.52" />
              <stop offset="55%" stopColor="#4F8BFF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1D5CEB" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`pocket-glow-r-${uid}`} cx="74%" cy="76%" r="38%">
              <stop offset="0%" stopColor="#6BA3FF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0E46D4" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`pocket-rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(218, 236, 255, 0.88)" />
              <stop offset="40%" stopColor="rgba(162, 204, 255, 0.42)" />
              <stop offset="100%" stopColor="rgba(196, 224, 255, 0.72)" />
            </linearGradient>
            <clipPath id={`squircle-clip-${uid}`}>
              <rect x="0" y="0" width="184" height="184" rx="40" />
            </clipPath>
          </defs>

          <g clipPath={`url(#squircle-clip-${uid})`}>
            {/* Sculpted Folder Tab Pocket Shape */}
            <path
              d="M 0 92 C 0 84 6 80 14 80 L 42 80 C 52 80 57 84 63 91 C 70 99 76 104 88 104 L 172 104 C 179 104 184 109 184 116 L 184 184 L 0 184 Z"
              fill={`url(#pocket-fill-${uid})`}
            />
            {/* Soft Frosted Acrylic Caustic Glows inside Pocket */}
            <path
              d="M 0 92 C 0 84 6 80 14 80 L 42 80 C 52 80 57 84 63 91 C 70 99 76 104 88 104 L 172 104 C 179 104 184 109 184 116 L 184 184 L 0 184 Z"
              fill={`url(#pocket-glow-${uid})`}
            />
            <path
              d="M 0 92 C 0 84 6 80 14 80 L 42 80 C 52 80 57 84 63 91 C 70 99 76 104 88 104 L 172 104 C 179 104 184 109 184 116 L 184 184 L 0 184 Z"
              fill={`url(#pocket-glow-r-${uid})`}
            />
            {/* Specular Glass Edge along Folder Tab Curve */}
            <path
              d="M 1 92 C 1 84.5 6.5 80.5 14 80.5 L 42 80.5 C 51.5 80.5 56.5 84.5 62.5 91.5 C 69.5 99.5 76 104.5 88 104.5 L 172 104.5 C 178.5 104.5 183.5 109.5 183.5 116"
              fill="none"
              stroke={`url(#pocket-rim-${uid})`}
              strokeWidth="1.5"
            />
          </g>
        </svg>

        {/* Centered Label ("Bauhaus") + Frosted Pill ("32 photos") */}
        <div className="absolute inset-x-0 bottom-[18px] flex flex-col items-center justify-center z-10 pointer-events-none">
          <span className="text-[18.5px] font-semibold tracking-[-0.015em] text-white leading-tight [text-shadow:0_1px_4px_rgba(4,18,74,0.45)]">
            Bauhaus
          </span>
          <span className="mt-1.5 inline-flex items-center justify-center rounded-full bg-white/22 backdrop-blur-xs border border-white/20 px-3 py-[2.5px] text-[11.5px] font-medium text-white/95 tabular-nums shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.28)]">
            32 photos
          </span>
        </div>
      </button>

      {/* Interactive Liquid-Glass Collection Preview Modal */}
      {openGallery && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setOpenGallery(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-modal w-full max-w-[440px] rounded-[26px] p-5 text-white"
          >
            <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="liquid-glass-pill-blue w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Images className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-white leading-tight">
                    Bauhaus
                  </h3>
                  <p className="text-[11.5px] text-white/55 tabular-nums">
                    32 photos · Curated Archive
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close Bauhaus folder"
                onClick={() => setOpenGallery(false)}
                className="liquid-glass-circle-btn w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 mt-4">
              {BAUHAUS_COLLECTION.map((photo) => (
                <div
                  key={photo.id}
                  className="liquid-glass-modal-section rounded-[16px] p-2.5 space-y-2"
                >
                  <div
                    className="h-24 rounded-[11px] overflow-hidden flex items-end p-2"
                    style={{
                      background: `linear-gradient(135deg, ${photo.palette[0]} 0%, ${photo.palette[1]} 65%, ${photo.palette[2]} 100%)`,
                    }}
                  >
                    <span className="px-2 py-0.5 rounded-md bg-black/45 backdrop-blur-xs text-[10px] font-medium text-white tabular-nums">
                      #{photo.id.toUpperCase()}
                    </span>
                  </div>
                  <div className="px-0.5">
                    <p className="text-[12.5px] font-semibold text-white truncate">
                      {photo.title}
                    </p>
                    <p className="text-[10.5px] text-white/55 truncate mt-0.5">
                      {photo.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
