// Généré depuis les maquettes V4. Les numéros de jour sont affichés quand `num` vaut true.
import type { JSX } from 'react'

export type Box = { x: number; y: number; w: number; h: number }
export type Gradient = { x1: number; y1: number; x2: number; y2: number; stops: [number, string][] }
export type MotifProps = { p: string; num: boolean }
export type CaseArt = {
  cell: Box
  bg: Gradient
  dark: boolean
  lockLight: boolean
  anchor: 'top' | 'center' | 'bottom'
  box: Box
  boxNum: Box
  Motif: (props: MotifProps) => JSX.Element
}

export const ART: Record<number, CaseArt> = {
  25: {
    cell: { x: 0, y: 0, w: 150, h: 300 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#1F2237'], [1, '#15172A']] },
    dark: true,
    lockLight: true,
    anchor: 'bottom',
    box: {x: 1, y: 4, w: 148, h: 300},
    boxNum: {x: 1, y: 4, w: 148, h: 300},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}tree25`} x1="0" y1="76" x2="0" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2F7B76" />
            <stop offset="1" stopColor="#1A393E" />
          </linearGradient>
        </defs>
        <circle cx="75" cy="66" r="58" fill="none" stroke="#F5E0C8" strokeWidth="1.2" opacity="0.85" />
        <circle cx="75" cy="66" r="32" fill="none" stroke="#F5E0C8" strokeWidth="1" opacity="0.55" />
        <path d="M75 49L75 18M83.5 51.3L99 24.4M89.7 57.5L116.6 42M92 66L123 66M89.7 74.5L116.6 90M83.5 80.7L99 107.6M75 83L75 114M66.5 80.7L51 107.6M60.3 74.5L33.4 90M58 66L27 66M60.3 57.5L33.4 42M66.5 51.3L51 24.4" stroke="#F5E0C8" strokeWidth="7" strokeLinecap="round" />
        <circle cx="75" cy="66" r="5" fill="#1A1C2E" stroke="#F5E0C8" strokeWidth="2" />
        <path d="M39 186L111 186L145 276L5 276Z" fill={`url(#${p}tree25)`} />
        <path d="M51 128L99 128L129 206L21 206Z" fill={`url(#${p}tree25)`} />
        <path d="M75 76L113 146L37 146Z" fill={`url(#${p}tree25)`} />
        <rect x="67" y="276" width="16" height="24" fill="#10262A" />
        <circle cx="60" cy="122" r="4" fill="#F3A7CA" />
        <circle cx="96" cy="136" r="3.5" fill="#9CCB9E" />
        <circle cx="40" cy="198" r="4" fill="#EE5C3A" />
        <circle cx="112" cy="196" r="4" fill="#F5E0C8" />
        <circle cx="52" cy="246" r="4.5" fill="#9CCB9E" />
        <circle cx="98" cy="252" r="4.5" fill="#F3A7CA" />
        <circle cx="75" cy="228" r="3.5" fill="#EE5C3A" />
        {num && (
          <path d="M75 157A7.5 7.5 0 0 1 87.3 161A7.5 7.5 0 0 1 95 171.5A7.5 7.5 0 0 1 95 184.5A7.5 7.5 0 0 1 87.3 195A7.5 7.5 0 0 1 75 199A7.5 7.5 0 0 1 62.7 195A7.5 7.5 0 0 1 55 184.5A7.5 7.5 0 0 1 55 171.5A7.5 7.5 0 0 1 62.7 161A7.5 7.5 0 0 1 75 157Z" fill="#F3A7CA" />
        )}
        {num && (
          <text x="75" y="185.5" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '21px' }} fill="#1A1C2E">25</text>
        )}
        <circle cx="18" cy="142" r="1.8" fill="#F5E0C8" opacity="0.7" />
        <circle cx="134" cy="152" r="1.5" fill="#F5E0C8" opacity="0.6" />
        <circle cx="14" cy="22" r="1.5" fill="#F5E0C8" opacity="0.6" />
      </>
    ),
  },
  26: {
    cell: { x: 150, y: 0, w: 240, h: 140 },
    bg: { x1: 0, y1: 0, x2: 1, y2: 1, stops: [[0, '#F6B0D0'], [1, '#EF9EC3']] },
    dark: false,
    lockLight: false,
    anchor: 'center',
    box: {x: 110, y: 26, w: 124, h: 110},
    boxNum: {x: 14, y: 14, w: 242, h: 122},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}lid26`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F26A45" />
            <stop offset="1" stopColor="#E64B2C" />
          </linearGradient>
          <clipPath id={`${p}clip26`}>
            <rect x="120" y="64" width="72" height="68" />
          </clipPath>
        </defs>
        <rect x="120" y="64" width="104" height="68" fill="#9CCB9E" />
        <path clipPath={`url(#${p}clip26)`} d="M56 132L124 64M72 132L140 64M88 132L156 64M104 132L172 64M120 132L188 64M136 132L204 64M152 132L220 64M168 132L236 64M184 132L252 64" stroke="#2F6F6E" strokeWidth="7" />
        <rect x="192" y="64" width="32" height="68" fill="#B5DAB5" />
        <path d="M192 64L224 64L192 94Z" fill="#83B887" />
        <rect x="163" y="50" width="10" height="82" fill="#F5E0C8" />
        <rect x="114" y="50" width="116" height="16" rx="2" fill={`url(#${p}lid26)`} />
        <rect x="163" y="50" width="10" height="16" fill="#F5E0C8" />
        <path d="M168 50C160 36 140 30 142 42C143 48 156 50 168 50Z" fill="#F5E0C8" />
        <path d="M168 50C176 36 196 30 194 42C193 48 180 50 168 50Z" fill="#F5E0C8" />
        <circle cx="168" cy="49" r="4.5" fill="#E64B2C" />
        {num && (
          <text x="18" y="64" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '46px' }} fill="#1A1C2E">26</text>
        )}
      </>
    ),
  },
  27: {
    cell: { x: 150, y: 140, w: 120, h: 160 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#F7E5CF'], [1, '#F2D9BD']] },
    dark: false,
    lockLight: false,
    anchor: 'top',
    box: {x: 18, y: -4, w: 84, h: 144},
    boxNum: {x: 18, y: -4, w: 84, h: 144},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}ball27`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3D8E8E" />
            <stop offset="1" stopColor="#22605F" />
          </linearGradient>
        </defs>
        <path d="M60 0V45" stroke="#1A1C2E" strokeWidth="1.2" />
        <circle cx="60" cy="48" r="4" fill="none" stroke="#1A1C2E" strokeWidth="1.6" />
        <rect x="52" y="52" width="16" height="10" rx="2" fill="#EE5C3A" />
        <circle cx="60" cy="98" r="38" fill={`url(#${p}ball27)`} />
        <g fill="#F3A7CA">
          <circle cx="31" cy="86" r="3" />
          <circle cx="89" cy="86" r="3" />
          <circle cx="35" cy="116" r="3" />
          <circle cx="85" cy="116" r="3" />
        </g>
        {num && (
          <path d="M60 80A6.4 6.4 0 0 1 70.6 83.4A6.4 6.4 0 0 1 77.1 92.4A6.4 6.4 0 0 1 77.1 103.6A6.4 6.4 0 0 1 70.6 112.6A6.4 6.4 0 0 1 60 116A6.4 6.4 0 0 1 49.4 112.6A6.4 6.4 0 0 1 42.9 103.6A6.4 6.4 0 0 1 42.9 92.4A6.4 6.4 0 0 1 49.4 83.4A6.4 6.4 0 0 1 60 80Z" fill="#EE5C3A" />
        )}
        {num && (
          <text x="60" y="105" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '19px' }} fill="#1A1C2E">27</text>
        )}
      </>
    ),
  },
  28: {
    cell: { x: 270, y: 140, w: 120, h: 160 },
    bg: { x1: 0, y1: 0, x2: 1, y2: 0, stops: [[0, '#F26A45'], [1, '#E84D2D']] },
    dark: false,
    lockLight: false,
    anchor: 'top',
    box: {x: 9, y: -4, w: 102, h: 150},
    boxNum: {x: 9, y: -4, w: 102, h: 150},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}bell28`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FAEBD8" />
            <stop offset="0.55" stopColor="#F5E0C8" />
            <stop offset="1" stopColor="#E7C6A3" />
          </linearGradient>
        </defs>
        <path d="M60 0V29" stroke="#1A1C2E" strokeWidth="1.2" />
        <circle cx="60" cy="32" r="4" fill="none" stroke="#1A1C2E" strokeWidth="1.6" />
        <rect x="53" y="36" width="14" height="9" rx="2" fill="#1E4E50" />
        <path d="M60 44C44 44 37 58 37 76L37 96C37 104 32 108 27 112L93 112C88 108 83 104 83 96L83 76C83 58 76 44 60 44Z" fill={`url(#${p}bell28)`} />
        <rect x="24" y="110" width="72" height="8" rx="4" fill="#1E4E50" />
        <circle cx="60" cy="125" r="7" fill="#F3A7CA" />
        {num && (
          <text x="60" y="96" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '26px' }} fill="#1A1C2E">28</text>
        )}
        <path d="M22 126L13 134M28 132L22 142M98 126L107 134M92 132L98 142" stroke="#F5E0C8" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  29: {
    cell: { x: 0, y: 300, w: 270, h: 160 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#F6B1D1'], [1, '#F0A0C5']] },
    dark: false,
    lockLight: false,
    anchor: 'bottom',
    box: {x: -2, y: 18, w: 280, h: 146},
    boxNum: {x: -2, y: 18, w: 280, h: 146},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}roof29`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F26A45" />
            <stop offset="1" stopColor="#E64B2C" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="36" r="11" fill="#FFF7EE" />
        <circle cx="205" cy="32" r="10" fill="#F6B0D0" />
        <g fill="#FFF7EE">
          <circle cx="120" cy="30" r="1.8" />
          <circle cx="150" cy="52" r="1.4" />
          <circle cx="96" cy="58" r="1.5" />
          <circle cx="34" cy="28" r="1.6" />
          <circle cx="236" cy="62" r="1.4" />
        </g>
        <g fill="#1E3E43">
          <path d="M26 104L50 146L2 146Z" />
          <path d="M26 82L46 120L6 120Z" />
          <path d="M26 64L42 96L10 96Z" />
        </g>
        <rect x="23" y="146" width="6" height="14" fill="#14292D" />
        <rect x="44" y="64" width="40" height="96" fill="#1A1C2E" />
        <path d="M40 66L64 44L88 66Z" fill="#12141F" />
        <g fill="#F5E0C8">
          <rect x="52" y="78" width="7" height="12" rx="3.5" />
          <rect x="65" y="78" width="7" height="12" rx="3.5" />
          <rect x="52" y="100" width="7" height="12" rx="3.5" />
          <rect x="65" y="100" width="7" height="12" rx="3.5" />
        </g>
        <path d="M58 160V146A6 6 0 0 1 70 146V160Z" fill="#EE5C3A" />
        <rect x="84" y="108" width="76" height="52" fill="#F5E0C8" />
        <rect x="138" y="108" width="22" height="52" fill="#EBD0B0" />
        <path d="M78 110L100 84L142 84L166 110Z" fill={`url(#${p}roof29)`} />
        <g fill="#1A1C2E">
          <rect x="95" y="122" width="7" height="12" rx="3.5" />
          <rect x="107" y="122" width="7" height="12" rx="3.5" />
          <rect x="95" y="140" width="7" height="12" rx="3.5" />
          <rect x="107" y="140" width="7" height="12" rx="3.5" />
        </g>
        <rect x="156" y="106" width="78" height="54" fill="#9CCB9E" />
        <rect x="212" y="106" width="22" height="54" fill="#88BC8C" />
        <path d="M150 108L176 82L214 82L240 108Z" fill="#1A1C2E" />
        {num && (
          <text x="186" y="149" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '30px' }} fill="#1A1C2E">29</text>
        )}
        <g fill="#1E3E43">
          <path d="M252 106L274 150L230 150Z" />
          <path d="M252 86L270 120L234 120Z" />
          <path d="M252 70L266 96L238 96Z" />
        </g>
        <rect x="249" y="150" width="6" height="10" fill="#14292D" />
      </>
    ),
  },
  30: {
    cell: { x: 270, y: 300, w: 120, h: 160 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#1F2237'], [1, '#15172A']] },
    dark: true,
    lockLight: true,
    anchor: 'top',
    box: {x: 12.4, y: -4, w: 93, h: 146},
    boxNum: {x: 12.4, y: -4, w: 93, h: 146},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}wrap30`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F26A45" />
            <stop offset="1" stopColor="#E24A2B" />
          </linearGradient>
          <clipPath id={`${p}clip30`}>
            <rect x="40" y="44" width="40" height="70" rx="10" />
          </clipPath>
        </defs>
        <path d="M60 0V24" stroke="#F5E0C8" strokeWidth="1.2" opacity="0.8" />
        <path d="M34 20Q60 28 86 20L69 40L51 40Z" fill={`url(#${p}wrap30)`} />
        <path d="M55 40L46 23M60 40V25M65 40L74 23" stroke="#C8432A" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="49" y="38" width="22" height="9" rx="3" fill="#C8432A" />
        <rect x="40" y="44" width="40" height="70" rx="10" fill="#9CCB9E" />
        <g clipPath={`url(#${p}clip30)`}>
          <rect x="44" y="44" width="6" height="70" fill="#F3A7CA" />
          <rect x="57" y="44" width="6" height="70" fill="#F3A7CA" />
          <rect x="70" y="44" width="6" height="70" fill="#F3A7CA" />
          <rect x="52" y="44" width="2" height="70" fill="#F5E0C8" />
          <rect x="65" y="44" width="2" height="70" fill="#F5E0C8" />
        </g>
        <rect x="49" y="111" width="22" height="9" rx="3" fill="#C8432A" />
        <path d="M51 118L69 118L86 138Q60 130 34 138Z" fill={`url(#${p}wrap30)`} />
        <path d="M55 118L46 135M60 118V133M65 118L74 135" stroke="#C8432A" strokeWidth="1.6" strokeLinecap="round" />
        {num && (
          <path d="M60 63A5.7 5.7 0 0 1 69.4 66.1A5.7 5.7 0 0 1 75.2 74.1A5.7 5.7 0 0 1 75.2 83.9A5.7 5.7 0 0 1 69.4 91.9A5.7 5.7 0 0 1 60 95A5.7 5.7 0 0 1 50.6 91.9A5.7 5.7 0 0 1 44.8 83.9A5.7 5.7 0 0 1 44.8 74.1A5.7 5.7 0 0 1 50.6 66.1A5.7 5.7 0 0 1 60 63Z" fill="#F5E0C8" />
        )}
        {num && (
          <text x="60" y="85" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '17px' }} fill="#1A1C2E">30</text>
        )}
        <circle cx="18" cy="122" r="1.6" fill="#F5E0C8" opacity="0.6" />
        <circle cx="100" cy="62" r="1.4" fill="#F5E0C8" opacity="0.5" />
      </>
    ),
  },
  31: {
    cell: { x: 0, y: 460, w: 130, h: 188 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#1F2237'], [1, '#15172A']] },
    dark: true,
    lockLight: true,
    anchor: 'center',
    box: {x: 7, y: 16, w: 109, h: 150},
    boxNum: {x: 7, y: 16, w: 109, h: 173},
    Motif: ({ num }) => (
      <>
        <circle cx="66" cy="66" r="46" fill="none" stroke="#F5E0C8" strokeWidth="1" opacity="0.45" />
        <path d="M66 54L66 32M72 55.6L83 36.6M76.4 60L95.4 49M78 66L100 66M76.4 72L95.4 83M72 76.4L83 95.4M66 78L66 100M60 76.4L49 95.4M55.6 72L36.6 83M54 66L32 66M55.6 60L36.6 49M60 55.6L49 36.6" stroke="#F5E0C8" strokeWidth="3" strokeLinecap="round" />
        <path d="M70.9 47.6L73 39.9M79.4 52.6L85.1 46.9M84.4 61.1L92.1 59M84.4 70.9L92.1 73M79.4 79.4L85.1 85.1M70.9 84.4L73 92.1M61.1 84.4L59 92.1M52.6 79.4L46.9 85.1M47.6 70.9L39.9 73M47.6 61.1L39.9 59M52.6 52.6L46.9 46.9M61.1 47.6L59 39.9" stroke="#EE5C3A" strokeWidth="2.4" strokeLinecap="round" />
        <g fill="#F3A7CA">
          <circle cx="76.4" cy="27.4" r="2.2" />
          <circle cx="94.3" cy="37.7" r="2.2" />
          <circle cx="104.6" cy="55.6" r="2.2" />
          <circle cx="104.6" cy="76.4" r="2.2" />
          <circle cx="94.3" cy="94.3" r="2.2" />
          <circle cx="76.4" cy="104.6" r="2.2" />
          <circle cx="55.6" cy="104.6" r="2.2" />
          <circle cx="37.7" cy="94.3" r="2.2" />
          <circle cx="27.4" cy="76.4" r="2.2" />
          <circle cx="27.4" cy="55.6" r="2.2" />
          <circle cx="37.7" cy="37.7" r="2.2" />
          <circle cx="55.6" cy="27.4" r="2.2" />
        </g>
        <circle cx="66" cy="66" r="4.5" fill="#EE5C3A" />
        <path d="M22 114L22 107M24.8 115.2L29.8 110.2M26 118L33 118M24.8 120.8L29.8 125.8M22 122L22 129M19.2 120.8L14.2 125.8M18 118L11 118M19.2 115.2L14.2 110.2" stroke="#9CCB9E" strokeWidth="2" strokeLinecap="round" />
        <path d="M101.9 145.4L105 138M104.6 148.1L112 145M104.6 151.9L112 155M101.9 154.6L105 162M98.1 154.6L95 162M95.4 151.9L88 155M95.4 148.1L88 145M98.1 145.4L95 138" stroke="#F3A7CA" strokeWidth="2" strokeLinecap="round" />
        {num && (
          <text x="14" y="174" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '44px' }} fill="#F5E0C8">31</text>
        )}
      </>
    ),
  },
  1: {
    cell: { x: 130, y: 460, w: 140, h: 188 },
    bg: { x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#368584'], [1, '#276A6B']] },
    dark: true,
    lockLight: false,
    anchor: 'center',
    box: {x: 16, y: 34, w: 108, h: 138},
    boxNum: {x: 16, y: 34, w: 108, h: 138},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}globe1`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FBEBD7" />
            <stop offset="1" stopColor="#EFD5B6" />
          </linearGradient>
        </defs>
        <circle cx="70" cy="88" r="50" fill={`url(#${p}globe1)`} />
        <g fill="#F3A7CA">
          <circle cx="44" cy="64" r="2" />
          <circle cx="98" cy="58" r="1.6" />
          <circle cx="104" cy="98" r="2" />
          <circle cx="38" cy="104" r="1.6" />
        </g>
        <g fill="#9CCB9E">
          <circle cx="80" cy="46" r="1.8" />
          <circle cx="52" cy="122" r="1.6" />
          <circle cx="92" cy="120" r="1.8" />
        </g>
        {num && (
          <text x="70" y="112" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '66px' }} fill="#D9462A">1</text>
        )}
        <path d="M30 130L110 130L120 168L20 168Z" fill="#1A1C2E" />
        <path d="M27 147H113" stroke="#9CCB9E" strokeWidth="2.5" />
      </>
    ),
  },
  2: {
    cell: { x: 270, y: 460, w: 120, h: 188 },
    bg: { x1: 0, y1: 0, x2: 1, y2: 0, stops: [[0, '#F26A45'], [1, '#E84D2D']] },
    dark: false,
    lockLight: false,
    anchor: 'bottom',
    box: {x: 8, y: 10, w: 92, h: 182},
    boxNum: {x: 8, y: 10, w: 92, h: 182},
    Motif: ({ p, num }) => (
      <>
        <defs>
          <linearGradient id={`${p}candle2`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F8B9D5" />
            <stop offset="1" stopColor="#EC97BE" />
          </linearGradient>
        </defs>
        <circle cx="54" cy="56" r="28" fill="none" stroke="#F5E0C8" strokeWidth="1.2" opacity="0.85" />
        <circle cx="54" cy="56" r="42" fill="none" stroke="#F5E0C8" strokeWidth="1" opacity="0.5" />
        <path d="M54 72V84" stroke="#1A1C2E" strokeWidth="2" />
        <rect x="38" y="84" width="32" height="104" fill={`url(#${p}candle2)`} />
        <rect x="38" y="84" width="32" height="6" fill="#F5E0C8" />
        <rect x="42" y="86" width="6" height="14" rx="3" fill="#F5E0C8" />
        <rect x="55" y="86" width="6" height="20" rx="3" fill="#F5E0C8" />
        <rect x="63" y="86" width="5" height="10" rx="2.5" fill="#F5E0C8" />
        <rect x="80" y="134" width="16" height="54" fill="#1A1C2E" />
        <path d="M80 150L96 140M80 164L96 154M80 178L96 168" stroke="#F5E0C8" strokeWidth="2.5" />
        <path d="M88 128V134" stroke="#1A1C2E" strokeWidth="1.5" />
        <circle cx="88" cy="125" r="5" fill="#F5E0C8" />
        {num && (
          <path d="M54 39A6 6 0 0 1 64 42.2A6 6 0 0 1 70.2 50.7A6 6 0 0 1 70.2 61.3A6 6 0 0 1 64 69.8A6 6 0 0 1 54 73A6 6 0 0 1 44 69.8A6 6 0 0 1 37.8 61.3A6 6 0 0 1 37.8 50.7A6 6 0 0 1 44 42.2A6 6 0 0 1 54 39Z" fill="#F5E0C8" />
        )}
        {num && (
          <text x="54" y="63.5" textAnchor="middle" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '21px' }} fill="#1A1C2E">2</text>
        )}
      </>
    ),
  },
}
