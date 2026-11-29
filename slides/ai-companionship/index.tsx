import { useIsActivePage, useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#FFF4D6', text: '#1B1B2F', accent: '#FF4D8D' },
  fonts: {
    display: "'Fredoka', 'Nunito', system-ui, sans-serif",
    body: "'Nunito', system-ui, sans-serif",
  },
  typeScale: { hero: 120, body: 34 },
  radius: 28,
};

// ---------- Fonts + keyframes (module-level, slide-keyed) ----------
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:ital,wght@0,600;0,700;0,800;1,700&display=swap';
const FONT_LINK_ID = 'osd-webfont-ai-companionship';
const STYLE_ID = 'osd-styles-ai-companionship';
const CSS = `
@keyframes aic-pop { from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); } }
@keyframes aic-rise { from { opacity: 0; transform: translateY(48px); } to { opacity: 1; transform: translateY(0); } }
@keyframes aic-drop { from { opacity: 0; transform: translateY(-60px); } to { opacity: 1; transform: translateY(0); } }
@keyframes aic-slide { from { opacity: 0; transform: translateX(-60px); } to { opacity: 1; transform: translateX(0); } }
@keyframes aic-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes aic-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-18px); } }
@keyframes aic-drift { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(46px); } }
@keyframes aic-wiggle { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
@keyframes aic-beat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.1); } 30% { transform: scale(0.98); } 45% { transform: scale(1.06); } }
@keyframes aic-twinkle { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.7); } }
@keyframes aic-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes aic-blink { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
@keyframes aic-shake { 0%, 100% { transform: translateX(0) rotate(0); } 20% { transform: translateX(-6px) rotate(-3deg); } 40% { transform: translateX(6px) rotate(3deg); } 60% { transform: translateX(-4px) rotate(-2deg); } 80% { transform: translateX(4px) rotate(2deg); } }
.aic-eye { transform-box: fill-box; transform-origin: center; }
`;
if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== CSS) style.textContent = CSS;
}

// ---------- Palette ----------
const INK = '#1B1B2F';
const C = {
  yellow: '#FFD23F',
  pink: '#FF4D8D',
  sky: '#4CC9F0',
  mint: '#3DDC97',
  purple: '#9B5DE5',
  orange: '#FF8C42',
  cream: '#FFF4D6',
  white: '#FFFFFF',
  night: '#2E1F6B',
  nightRay: '#382785',
};

// ---------- Motion helpers (gated: only the live page animates) ----------
const BOUNCE = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
const enter = (a: boolean, name: string, delay = 0, dur = 700): CSSProperties =>
  a ? { animation: `${name} ${dur}ms ${BOUNCE} ${delay}ms both` } : {};
const loop = (a: boolean, name: string, dur: number, delay = 0, easing = 'ease-in-out'): CSSProperties =>
  a ? { animation: `${name} ${dur}ms ${easing} ${delay}ms infinite` } : {};

const sticker = (bg: string, shadow = 10): CSSProperties => ({
  background: bg,
  border: `5px solid ${INK}`,
  borderRadius: 'var(--osd-radius)',
  boxShadow: `${shadow}px ${shadow}px 0 ${INK}`,
});

// ---------- Layout primitives ----------
const Stage = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      background: bg,
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
    }}
  >
    {children}
  </div>
);

const Layer = ({ children, style }: { children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}>{children}</div>
);

const Content = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', inset: 0, padding: '90px 110px 0', ...style }}>{children}</div>
);

const Float = ({
  a,
  x,
  y,
  w,
  rot = 0,
  anim = 'aic-float',
  dur = 6000,
  delay = 0,
  children,
}: {
  a: boolean;
  x: number;
  y: number;
  w: number;
  rot?: number;
  anim?: string;
  dur?: number;
  delay?: number;
  children: ReactNode;
}) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, rotate: `${rot}deg` }}>
    <div style={loop(a, anim, dur, delay)}>{children}</div>
  </div>
);

const Pill = ({ children, bg = C.white }: { children: ReactNode; bg?: string }) => (
  <div
    style={{
      background: bg,
      border: `3px solid ${INK}`,
      borderRadius: 999,
      padding: '6px 20px',
      fontSize: 22,
      fontWeight: 800,
      boxShadow: `4px 4px 0 ${INK}`,
      color: INK,
    }}
  >
    {children}
  </div>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 110,
        right: 110,
        bottom: 34,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Pill>AI Companionship &amp; Rasa Kesepian</Pill>
      <Pill bg={C.yellow}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </Pill>
    </div>
  );
};

const Header = ({
  a,
  eyebrow,
  title,
  tag,
  shadow = C.white,
  size = 76,
}: {
  a: boolean;
  eyebrow: string;
  title: ReactNode;
  tag: string;
  shadow?: string;
  size?: number;
}) => (
  <div>
    <div
      style={{
        display: 'inline-block',
        padding: '8px 22px',
        background: tag,
        border: `4px solid ${INK}`,
        borderRadius: 999,
        boxShadow: `5px 5px 0 ${INK}`,
        fontSize: 26,
        fontWeight: 800,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        ...enter(a, 'aic-pop', 0),
      }}
    >
      {eyebrow}
    </div>
    <h2
      style={{
        margin: '22px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.1,
        textShadow: `5px 5px 0 ${shadow}`,
        ...enter(a, 'aic-rise', 120),
      }}
    >
      {title}
    </h2>
  </div>
);

const Emoji = ({ char, bg, size = 96 }: { char: string; bg: string; size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      flex: 'none',
      borderRadius: '50%',
      background: bg,
      border: `4px solid ${INK}`,
      boxShadow: `5px 5px 0 ${INK}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.5,
      lineHeight: 1,
    }}
  >
    {char}
  </div>
);

// ---------- Decorative SVG shapes ----------
const svgBlock: CSSProperties = { display: 'block', width: '100%', height: 'auto', overflow: 'visible' };

const Heart = ({ color = C.pink }: { color?: string }) => (
  <svg viewBox="0 0 100 100" style={svgBlock}>
    <path
      d="M50 88 C20 66 6 48 6 32 C6 18 17 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 48 80 66 50 88 Z"
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d="M22 28 Q24 18 34 17" fill="none" stroke={C.white} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

const Sparkle = ({ color = C.yellow }: { color?: string }) => (
  <svg viewBox="0 0 100 100" style={svgBlock}>
    <path
      d="M50 4 C54 36 64 46 96 50 C64 54 54 64 50 96 C46 64 36 54 4 50 C36 46 46 36 50 4 Z"
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </svg>
);

const Cloud = ({ color = C.white }: { color?: string }) => (
  <svg viewBox="0 0 200 110" style={svgBlock}>
    <path
      d="M30 95 Q8 95 10 75 Q12 56 34 56 Q36 30 64 28 Q84 10 108 24 Q122 8 146 22 Q166 34 160 56 Q188 58 188 78 Q186 95 168 95 Z"
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </svg>
);

const Bubble = ({ color = C.white, dots = true }: { color?: string; dots?: boolean }) => (
  <svg viewBox="0 0 120 100" style={svgBlock}>
    <path
      d="M14 10 H106 Q114 10 114 18 V62 Q114 70 106 70 H48 L26 92 L30 70 H14 Q6 70 6 62 V18 Q6 10 14 10 Z"
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    {dots && (
      <>
        <circle cx={38} cy={40} r={7} fill={INK} />
        <circle cx={60} cy={40} r={7} fill={INK} />
        <circle cx={82} cy={40} r={7} fill={INK} />
      </>
    )}
  </svg>
);

const Bolt = ({ color = C.yellow }: { color?: string }) => (
  <svg viewBox="0 0 60 100" style={svgBlock}>
    <path d="M36 4 L8 56 H28 L20 96 L54 40 H34 L44 4 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

const Squiggle = ({ color = C.pink }: { color?: string }) => (
  <svg viewBox="0 0 200 40" style={svgBlock}>
    <path d="M6 22 Q28 2 50 22 T94 22 T138 22 T194 22" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 100 100" style={svgBlock}>
    <circle cx={50} cy={50} r={44} fill={C.yellow} stroke={INK} strokeWidth={5} />
    <circle cx={36} cy={38} r={9} fill="#F2B705" />
    <circle cx={62} cy={60} r={12} fill="#F2B705" />
    <circle cx={64} cy={30} r={6} fill="#F2B705" />
  </svg>
);

const Burst = ({ color = C.yellow }: { color?: string }) => (
  <svg viewBox="0 0 200 200" style={svgBlock}>
    <path
      d="M100 6 L118 54 L164 26 L150 78 L196 92 L152 118 L180 162 L128 152 L118 196 L96 156 L64 190 L60 140 L10 150 L42 110 L4 78 L54 70 L36 22 L80 46 Z"
      fill={color}
      stroke={INK}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  </svg>
);

// Cartoon phone with a robot buddy on screen.
const PhoneBuddy = ({ a, mood = 'happy' }: { a: boolean; mood?: 'happy' | 'sad' }) => {
  const happy = mood === 'happy';
  return (
    <svg viewBox="0 0 400 700" style={svgBlock}>
      <rect x={20} y={20} width={360} height={660} rx={56} fill={happy ? C.sky : C.purple} stroke={INK} strokeWidth={12} />
      <rect x={50} y={80} width={300} height={540} rx={28} fill={C.cream} stroke={INK} strokeWidth={8} />
      <rect x={160} y={42} width={80} height={16} rx={8} fill={INK} />
      <circle cx={200} cy={650} r={14} fill={C.white} stroke={INK} strokeWidth={5} />
      {/* antenna */}
      <line x1={200} y1={192} x2={200} y2={150} stroke={INK} strokeWidth={8} />
      <circle cx={200} cy={142} r={15} fill={happy ? C.pink : '#B9B9C9'} stroke={INK} strokeWidth={6} />
      {/* head */}
      <rect x={100} y={190} width={200} height={170} rx={42} fill={happy ? C.yellow : '#C9D3E8'} stroke={INK} strokeWidth={8} />
      {happy ? (
        <>
          <g className="aic-eye" style={loop(a, 'aic-blink', 4200)}>
            <circle cx={160} cy={265} r={19} fill={INK} />
            <circle cx={166} cy={258} r={6} fill={C.white} />
          </g>
          <g className="aic-eye" style={loop(a, 'aic-blink', 4200)}>
            <circle cx={240} cy={265} r={19} fill={INK} />
            <circle cx={246} cy={258} r={6} fill={C.white} />
          </g>
          <ellipse cx={132} cy={308} rx={16} ry={10} fill={C.pink} opacity={0.7} />
          <ellipse cx={268} cy={308} rx={16} ry={10} fill={C.pink} opacity={0.7} />
          <path d="M165 312 Q200 342 235 312" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M145 255 L175 278 M175 255 L145 278" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M225 255 L255 278 M255 255 L225 278" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M168 330 L232 330" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </>
      )}
      {/* chat bubbles */}
      <rect x={72} y={392} width={226} height={62} rx={31} fill={happy ? C.pink : '#E1E1EA'} stroke={INK} strokeWidth={6} />
      <text x={185} y={432} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK} fontFamily="Nunito, sans-serif">
        {happy ? 'Aku di sini 💛' : 'Pembaruan v2.0'}
      </text>
      <rect x={102} y={474} width={226} height={62} rx={31} fill={C.white} stroke={INK} strokeWidth={6} />
      <text x={215} y={514} textAnchor="middle" fontSize={22} fontWeight={800} fill={INK} fontFamily="Nunito, sans-serif">
        {happy ? 'Ceritakan harimu…' : 'Ada yang bisa dibantu?'}
      </text>
      <circle cx={170} cy={578} r={9} fill={INK} opacity={0.6} />
      <circle cx={200} cy={578} r={9} fill={INK} opacity={0.6} />
      <circle cx={230} cy={578} r={9} fill={INK} opacity={0.6} />
    </svg>
  );
};

const BrokenHeart = () => (
  <svg viewBox="0 0 110 100" style={svgBlock}>
    <g transform="rotate(-10 40 50) translate(-4 0)">
      <path
        d="M50 88 C20 66 6 48 6 32 C6 18 17 8 30 8 C39 8 46 13 50 20 L44 36 L54 50 L44 64 Z"
        fill={C.pink}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </g>
    <g transform="rotate(10 70 50) translate(12 4)">
      <path
        d="M50 20 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 48 80 66 50 88 L44 64 L54 50 L44 36 Z"
        fill={C.pink}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

const HeartBandage = () => (
  <svg viewBox="0 0 100 100" style={svgBlock}>
    <path
      d="M50 88 C20 66 6 48 6 32 C6 18 17 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 48 80 66 50 88 Z"
      fill={C.pink}
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path d="M22 28 Q24 18 34 17" fill="none" stroke={C.white} strokeWidth={3.5} strokeLinecap="round" />
    <g transform="rotate(-32 50 44)">
      <rect x={20} y={36} width={60} height={18} rx={9} fill="#FFD9A8" stroke={INK} strokeWidth={3} />
      <rect x={40} y={36} width={20} height={18} fill="#F5C08A" stroke={INK} strokeWidth={2} />
      <circle cx={28} cy={45} r={1.6} fill={INK} />
      <circle cx={33} cy={45} r={1.6} fill={INK} />
      <circle cx={67} cy={45} r={1.6} fill={INK} />
      <circle cx={72} cy={45} r={1.6} fill={INK} />
    </g>
    <circle cx={36} cy={62} r={2.4} fill={INK} />
    <circle cx={64} cy={62} r={2.4} fill={INK} />
    <path d="M44 70 Q50 75 56 70" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

const Person = ({ x, color }: { x: number; color: string }) => (
  <g>
    <rect x={x - 26} y={58} width={52} height={54} rx={22} fill={color} stroke={INK} strokeWidth={6} />
    <circle cx={x} cy={36} r={24} fill="#FFD9A8" stroke={INK} strokeWidth={6} />
    <circle cx={x - 8} cy={34} r={3.5} fill={INK} />
    <circle cx={x + 8} cy={34} r={3.5} fill={INK} />
    <path d={`M${x - 8} 45 Q${x} 51 ${x + 8} 45`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

const Bridge = () => (
  <svg viewBox="0 0 1920 300" style={{ display: 'block', width: 1920, height: 300 }}>
    {/* water */}
    <path
      d="M0 250 Q60 230 120 250 T240 250 T360 250 T480 250 T600 250 T720 250 T840 250 T960 250 T1080 250 T1200 250 T1320 250 T1440 250 T1560 250 T1680 250 T1800 250 T1920 250 V300 H0 Z"
      fill={C.sky}
      stroke={INK}
      strokeWidth={5}
    />
    {/* arch */}
    <path d="M470 260 Q960 0 1450 260" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M470 260 Q960 0 1450 260" fill="none" stroke={C.orange} strokeWidth={18} strokeLinecap="round" />
    {/* hangers */}
    <line x1={600} y1={124} x2={600} y2={200} stroke={INK} strokeWidth={6} />
    <line x1={720} y1={124} x2={720} y2={161} stroke={INK} strokeWidth={6} />
    <line x1={840} y1={124} x2={840} y2={138} stroke={INK} strokeWidth={6} />
    <line x1={1080} y1={124} x2={1080} y2={138} stroke={INK} strokeWidth={6} />
    <line x1={1200} y1={124} x2={1200} y2={161} stroke={INK} strokeWidth={6} />
    <line x1={1320} y1={124} x2={1320} y2={200} stroke={INK} strokeWidth={6} />
    {/* cliffs */}
    <path d="M0 110 H430 Q458 110 462 140 L486 300 H0 Z" fill={C.mint} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M1920 110 H1490 Q1462 110 1458 140 L1434 300 H1920 Z" fill={C.mint} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* deck */}
    <rect x={410} y={98} width={1100} height={28} rx={8} fill={C.yellow} stroke={INK} strokeWidth={6} />
    {/* robot keystone */}
    <rect x={926} y={70} width={68} height={56} rx={16} fill={C.sky} stroke={INK} strokeWidth={6} />
    <circle cx={946} cy={96} r={6} fill={INK} />
    <circle cx={974} cy={96} r={6} fill={INK} />
    <line x1={960} y1={70} x2={960} y2={52} stroke={INK} strokeWidth={5} />
    <circle cx={960} cy={48} r={7} fill={C.pink} stroke={INK} strokeWidth={4} />
    {/* lonely person on the left, friends on the right */}
    <Person x={260} color={C.purple} />
    <Person x={1620} color={C.pink} />
    <Person x={1710} color={C.orange} />
    <Person x={1800} color={C.purple} />
  </svg>
);

const RatioBar = ({ a }: { a: boolean }) => (
  <div
    style={{
      display: 'flex',
      height: 58,
      border: `4px solid ${INK}`,
      borderRadius: 999,
      overflow: 'hidden',
      boxShadow: `5px 5px 0 ${INK}`,
      background: C.white,
    }}
  >
    <div
      style={{
        width: '80%',
        background: C.pink,
        borderRight: `4px solid ${INK}`,
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 20,
        fontSize: 24,
        fontWeight: 800,
        transformOrigin: 'left',
        ...enter(a, 'aic-grow', 600, 900),
      }}
    >
      80% Manusia
    </div>
    <div
      style={{
        flex: 1,
        background: C.sky,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: 800,
      }}
    >
      AI
    </div>
  </div>
);

// ---------- Page 1 — Cover ----------
const NightSky = ({ a }: { a: boolean }) => (
  <>
    <Layer>
      <div
        style={{
          position: 'absolute',
          left: -540,
          top: -1460,
          width: 3000,
          height: 4000,
          background: `repeating-conic-gradient(from 0deg at 50% 50%, ${C.night} 0deg 9deg, ${C.nightRay} 9deg 18deg)`,
          ...loop(a, 'aic-spin', 120000, 0, 'linear'),
        }}
      />
    </Layer>
    <Layer
      style={{
        background:
          'radial-gradient(circle at 80% 55%, rgba(255, 210, 63, 0.42), rgba(255, 140, 66, 0.12) 26%, transparent 46%)',
      }}
    />
  </>
);

const Cover: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={C.night}>
      <NightSky a={a} />
      <Layer>
        <Float a={a} x={1600} y={60} w={160} anim="aic-float" dur={8000}>
          <Moon />
        </Float>
        <Float a={a} x={120} y={70} w={54} anim="aic-twinkle" dur={2400}>
          <Sparkle />
        </Float>
        <Float a={a} x={980} y={110} w={40} anim="aic-twinkle" dur={3000} delay={600}>
          <Sparkle color={C.white} />
        </Float>
        <Float a={a} x={1180} y={70} w={62} anim="aic-twinkle" dur={2800} delay={300}>
          <Sparkle color={C.sky} />
        </Float>
        <Float a={a} x={1840} y={420} w={44} anim="aic-twinkle" dur={2200} delay={900}>
          <Sparkle color={C.pink} />
        </Float>
        <Float a={a} x={160} y={930} w={48} anim="aic-twinkle" dur={2600} delay={400}>
          <Sparkle color={C.white} />
        </Float>
        <Float a={a} x={1040} y={880} w={56} anim="aic-twinkle" dur={3200} delay={1200}>
          <Sparkle />
        </Float>
        <div style={{ position: 'absolute', left: 1290, top: 220, width: 380, ...enter(a, 'aic-rise', 300, 900) }}>
          <div style={loop(a, 'aic-float', 5000)}>
            <PhoneBuddy a={a} />
          </div>
        </div>
        <Float a={a} x={1120} y={330} w={150} rot={-8} anim="aic-wiggle" dur={3000}>
          <Bubble color={C.white} />
        </Float>
        <Float a={a} x={1700} y={600} w={120} rot={10} anim="aic-float" dur={4000} delay={500}>
          <Heart />
        </Float>
        <Float a={a} x={1690} y={300} w={80} rot={-12} anim="aic-float" dur={3600} delay={1000}>
          <Heart color={C.yellow} />
        </Float>
      </Layer>
      <Content style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 130px' }}>
        <div style={{ ...enter(a, 'aic-pop', 0), alignSelf: 'flex-start' }}>
          <div
            style={{
              padding: '10px 26px',
              background: C.pink,
              border: `4px solid ${INK}`,
              borderRadius: 999,
              boxShadow: `6px 6px 0 ${INK}`,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.1em',
              color: INK,
            }}
          >
            PSIKOLOGI × TEKNOLOGI
          </div>
        </div>
        <h1
          style={{
            margin: '36px 0 0',
            fontFamily: 'var(--osd-font-display)',
            fontSize: 'var(--osd-size-hero)',
            fontWeight: 700,
            lineHeight: 1.05,
            WebkitTextStroke: `10px ${INK}`,
            paintOrder: 'stroke fill',
            textShadow: `8px 8px 0 ${INK}`,
          }}
        >
          <span style={{ display: 'block', color: C.white, ...enter(a, 'aic-slide', 150) }}>Fenomena AI</span>
          <span style={{ display: 'block', color: C.yellow, ...enter(a, 'aic-slide', 280) }}>Companionship</span>
          <span style={{ display: 'block', color: C.pink, ...enter(a, 'aic-slide', 410) }}>&amp; Rasa Kesepian</span>
        </h1>
        <div style={{ width: 260, marginTop: 30, ...enter(a, 'aic-pop', 560) }}>
          <Squiggle color={C.sky} />
        </div>
        <p
          style={{
            margin: '26px 0 0',
            maxWidth: 1000,
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.35,
            color: C.cream,
            ...enter(a, 'aic-rise', 650),
          }}
        >
          Ketika Algoritma Menjadi Tempat Bersandar Emosional
        </p>
      </Content>
    </Stage>
  );
};
Cover.transition = {
  duration: 280,
  exit: { duration: 280, easing: 'cubic-bezier(0.4, 0, 1, 1)', keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: {
    duration: 280,
    easing: 'cubic-bezier(0, 0, 0.2, 1)',
    keyframes: [
      { opacity: 0, transform: 'translateY(12px)', filter: 'blur(4px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
    ],
  },
};

// ---------- Page 2 — Latar Belakang ----------
const PointRow = ({ a, delay, icon, color, children }: { a: boolean; delay: number; icon: string; color: string; children: ReactNode }) => (
  <div
    style={{
      ...sticker(C.white, 8),
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      padding: '22px 30px',
      ...enter(a, 'aic-slide', delay),
    }}
  >
    <Emoji char={icon} bg={color} size={84} />
    <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.4 }}>{children}</div>
  </div>
);

const LatarBelakang: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage
      bg={`linear-gradient(rgba(27,27,47,0.08) 2px, transparent 2px) 0 0 / 60px 60px, linear-gradient(90deg, rgba(27,27,47,0.08) 2px, transparent 2px) 0 0 / 60px 60px, #C9ECFF`}
    >
      <Layer>
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -140,
            width: 460,
            height: 460,
            borderRadius: '50%',
            background: C.yellow,
            border: `6px solid ${INK}`,
          }}
        />
        <Float a={a} x={1180} y={50} w={300} anim="aic-drift" dur={9000}>
          <Cloud />
        </Float>
        <Float a={a} x={1500} y={190} w={220} anim="aic-drift" dur={7000} delay={1500}>
          <Cloud color="#F2F7FF" />
        </Float>
        <Float a={a} x={30} y={940} w={70} anim="aic-twinkle" dur={2600}>
          <Sparkle color={C.pink} />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="01 · Latar Belakang" title="Epidemi Kesepian Modern" tag={C.yellow} shadow={C.yellow} />
        <div style={{ display: 'flex', gap: 48, marginTop: 40, height: 450 }}>
          <div
            style={{
              ...sticker(C.yellow),
              width: 560,
              flex: 'none',
              padding: '36px 40px',
              display: 'flex',
              flexDirection: 'column',
              rotate: '-2deg',
              ...enter(a, 'aic-pop', 250, 800),
            }}
          >
            <div style={{ alignSelf: 'flex-start' }}>
              <Pill bg={C.white}>Menurut WHO</Pill>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: 10 }}>
              <div
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 160,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: C.pink,
                  WebkitTextStroke: `8px ${INK}`,
                  paintOrder: 'stroke fill',
                  textShadow: `6px 6px 0 ${INK}`,
                }}
              >
                15
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.15, paddingBottom: 18 }}>
                batang rokok
                <br />
                per hari 🚬
              </div>
            </div>
            <p style={{ margin: '18px 0 0', fontSize: 28, fontWeight: 700, lineHeight: 1.4 }}>
              Dampak kesepian bagi kesehatan setara merokok sebanyak itu.
            </p>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <PointRow a={a} delay={400} icon="🌍" color={C.sky}>
              Kesepian kini menjadi <b>krisis kesehatan mental global</b>.
            </PointRow>
            <PointRow a={a} delay={550} icon="💻" color={C.mint}>
              Interaksi tatap muka menurun pasca-pandemi &amp; budaya kerja <i>remote</i>.
            </PointRow>
            <PointRow a={a} delay={700} icon="🕳️" color={C.orange}>
              Muncul <b>celah emosional</b> yang kini diisi oleh teknologi.
            </PointRow>
          </div>
        </div>
        <div
          style={{
            ...sticker(C.pink),
            marginTop: 40,
            padding: '20px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            ...enter(a, 'aic-rise', 900),
          }}
        >
          <div style={loop(a, 'aic-wiggle', 2400)}>
            <Emoji char="❓" bg={C.yellow} size={76} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Pertanyaan Pemantik
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 600, lineHeight: 1.3 }}>
              “Ketika manusia sulit dijangkau, apakah mesin bisa menjadi penggantinya?”
            </div>
          </div>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 3 — Apa Itu AI Companionship ----------
const AppChip = ({ a, delay, bg, children }: { a: boolean; delay: number; bg: string; children: ReactNode }) => (
  <div
    style={{
      padding: '10px 28px',
      background: bg,
      border: `4px solid ${INK}`,
      borderRadius: 999,
      boxShadow: `5px 5px 0 ${INK}`,
      fontSize: 30,
      fontWeight: 800,
      ...enter(a, 'aic-pop', delay),
    }}
  >
    {children}
  </div>
);

const FeatureCard = ({
  a,
  delay,
  bg,
  icon,
  title,
  tilt,
  children,
}: {
  a: boolean;
  delay: number;
  bg: string;
  icon: string;
  title: string;
  tilt: number;
  children: ReactNode;
}) => (
  <div style={{ position: 'relative', rotate: `${tilt}deg`, ...enter(a, 'aic-rise', delay) }}>
    <div style={{ ...sticker(bg), padding: '36px 40px', height: '100%' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
      <p style={{ margin: '14px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>{children}</p>
    </div>
    <div style={{ position: 'absolute', right: -18, top: -30 }}>
      <Emoji char={icon} bg={C.white} size={86} />
    </div>
  </div>
);

const ApaItu: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={`radial-gradient(rgba(27,27,47,0.16) 3px, transparent 3.5px) 0 0 / 44px 44px, #FFE680`}>
      <Layer>
        <Float a={a} x={1440} y={50} w={240} rot={8} anim="aic-float" dur={5000}>
          <Bubble color={C.pink} />
        </Float>
        <Float a={a} x={1690} y={200} w={160} rot={-10} anim="aic-float" dur={4200} delay={800}>
          <Bubble color={C.sky} />
        </Float>
        <Float a={a} x={1250} y={160} w={70} anim="aic-twinkle" dur={2600}>
          <Sparkle color={C.white} />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="02 · Definisi" title="Apa Itu AI Companionship?" tag={C.pink} />
        <div
          style={{
            ...sticker(C.white),
            marginTop: 44,
            padding: '32px 44px',
            fontSize: 36,
            fontWeight: 600,
            lineHeight: 1.5,
            ...enter(a, 'aic-rise', 250),
          }}
        >
          Aplikasi AI percakapan yang dirancang khusus untuk membangun <b style={{ color: C.pink }}>hubungan personal</b>,
          platonis, maupun romantis dengan pengguna.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 40 }}>
          <div style={{ fontSize: 30, fontWeight: 800, marginRight: 8 }}>Contoh populer:</div>
          <AppChip a={a} delay={400} bg={C.sky}>Replika</AppChip>
          <AppChip a={a} delay={500} bg={C.mint}>Character.ai</AppChip>
          <AppChip a={a} delay={600} bg={C.orange}>Pi</AppChip>
          <AppChip a={a} delay={700} bg={C.white}>Snapchat My AI</AppChip>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginTop: 64 }}>
          <FeatureCard a={a} delay={800} bg="#7FD8F5" icon="⏰" title="24/7" tilt={-1.5}>
            Selalu tersedia, tanpa batas waktu.
          </FeatureCard>
          <FeatureCard a={a} delay={950} bg="#FF9EC0" icon="🤗" title="Selalu Ramah" tilt={1}>
            Responsif, ramah &amp; memvalidasi perasaan.
          </FeatureCard>
          <FeatureCard a={a} delay={1100} bg="#7EEDB8" icon="🧠" title="Ingat Kamu" tilt={-1}>
            Mengingat preferensi &amp; riwayat obrolanmu.
          </FeatureCard>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 4 — Psikologi ----------
const ReasonCard = ({
  a,
  delay,
  bg,
  icon,
  num,
  title,
  children,
}: {
  a: boolean;
  delay: number;
  bg: string;
  icon: string;
  num: string;
  title: string;
  children: ReactNode;
}) => (
  <div style={{ ...sticker(bg), padding: '36px 38px', display: 'flex', flexDirection: 'column', ...enter(a, 'aic-pop', delay, 800) }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Emoji char={icon} bg={C.white} size={96} />
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 80,
          fontWeight: 700,
          lineHeight: 1,
          color: C.white,
          WebkitTextStroke: `6px ${INK}`,
          paintOrder: 'stroke fill',
        }}
      >
        {num}
      </div>
    </div>
    <div style={{ marginTop: 24, fontFamily: 'var(--osd-font-display)', fontSize: 42, fontWeight: 700, lineHeight: 1.15 }}>
      {title}
    </div>
    <p style={{ margin: '16px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>{children}</p>
  </div>
);

const Psikologi: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg="repeating-linear-gradient(135deg, #DCCBFF 0 50px, #D1BCFF 50px 100px)">
      <Layer>
        <Float a={a} x={1460} y={40} w={320} anim="aic-float" dur={6000}>
          <Cloud />
        </Float>
        <div style={{ position: 'absolute', left: 1400, top: 190, width: 44, height: 44, borderRadius: '50%', background: C.white, border: `5px solid ${INK}` }} />
        <div style={{ position: 'absolute', left: 1360, top: 240, width: 26, height: 26, borderRadius: '50%', background: C.white, border: `5px solid ${INK}` }} />
        <Float a={a} x={1560} y={68} w={110} anim="aic-wiggle" dur={3000}>
          <div style={{ fontSize: 80, textAlign: 'center' }}>💭</div>
        </Float>
        <Float a={a} x={1150} y={90} w={56} anim="aic-twinkle" dur={2400}>
          <Sparkle color={C.yellow} />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="03 · Perspektif Psikologi" title="Mengapa Manusia Tertarik pada AI?" tag={C.yellow} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginTop: 52 }}>
          <ReasonCard a={a} delay={250} bg="#7FD8F5" icon="🤖" num="1" title="Efek ELIZA & Antropomorfisme">
            Kecenderungan otak manusia menganggap entitas yang bisa berkomunikasi memiliki kesadaran dan empati.
          </ReasonCard>
          <ReasonCard a={a} delay={400} bg="#FFE066" icon="🛡️" num="2" title="Zero-Judgment Zone">
            Bebas dari rasa takut dihakimi, ditolak, atau dikritik seperti dalam hubungan antarmanusia.
          </ReasonCard>
          <ReasonCard a={a} delay={550} bg="#7EEDB8" icon="🎮" num="3" title="Kontrol Penuh">
            Pengguna memegang kendali penuh atas dinamika percakapan tanpa kompromi emosional.
          </ReasonCard>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 5 — Sisi Positif ----------
const BenefitRow = ({
  a,
  delay,
  icon,
  color,
  title,
  children,
}: {
  a: boolean;
  delay: number;
  icon: string;
  color: string;
  title: string;
  children: ReactNode;
}) => (
  <div
    style={{
      ...sticker(C.white, 8),
      display: 'flex',
      alignItems: 'center',
      gap: 30,
      padding: '24px 32px',
      ...enter(a, 'aic-slide', delay),
    }}
  >
    <Emoji char={icon} bg={color} size={96} />
    <div>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
      <div style={{ marginTop: 6, fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>{children}</div>
    </div>
  </div>
);

const SisiPositif: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={`radial-gradient(rgba(27,27,47,0.1) 3px, transparent 3.5px) 0 0 / 52px 52px, #BFF5D8`}>
      <Layer>
        <Float a={a} x={1720} y={70} w={90} rot={14} anim="aic-float" dur={4000}>
          <Heart color={C.yellow} />
        </Float>
        <Float a={a} x={1560} y={150} w={60} rot={-10} anim="aic-float" dur={3400} delay={600}>
          <Heart />
        </Float>
        <Float a={a} x={1820} y={860} w={70} anim="aic-twinkle" dur={2600}>
          <Sparkle color={C.white} />
        </Float>
        <div style={{ position: 'absolute', left: 1400, top: 360, width: 400, ...enter(a, 'aic-pop', 700, 900) }}>
          <div style={loop(a, 'aic-beat', 1800)}>
            <HeartBandage />
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 1470,
            top: 760,
            rotate: '-6deg',
            ...enter(a, 'aic-pop', 1000),
          }}
        >
          <div
            style={{
              ...sticker(C.yellow, 6),
              padding: '10px 26px',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            …tapi sementara!
          </div>
        </div>
      </Layer>
      <Content>
        <Header a={a} eyebrow="04 · Sisi Positif" title="Jaring Pengaman Emosional Sementara" tag={C.mint} />
        <div style={{ width: 1220, display: 'flex', flexDirection: 'column', gap: 24, marginTop: 44 }}>
          <BenefitRow a={a} delay={250} icon="🫂" color={C.sky} title="Aksesibilitas">
            Ruang aman bagi individu dengan kecemasan sosial ekstrem (<i>social anxiety</i>).
          </BenefitRow>
          <BenefitRow a={a} delay={400} icon="🗣️" color={C.yellow} title="Latihan Sosial">
            Introvert bisa melatih komunikasi dasar sebelum berinteraksi di dunia nyata.
          </BenefitRow>
          <BenefitRow a={a} delay={550} icon="🌙" color={C.purple} title="Pereda Kesepian Akut">
            Mengurangi rasa terisolasi secara instan di saat kritis, misalnya larut malam.
          </BenefitRow>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 6 — Risiko ----------
const RiskCard = ({
  a,
  delay,
  band,
  icon,
  label,
  title,
  tilt,
  children,
}: {
  a: boolean;
  delay: number;
  band: string;
  icon: string;
  label: string;
  title: string;
  tilt: number;
  children: ReactNode;
}) => (
  <div style={{ rotate: `${tilt}deg`, ...enter(a, 'aic-drop', delay, 800) }}>
    <div style={{ ...sticker(C.white), overflow: 'hidden', height: '100%' }}>
      <div
        style={{
          background: band,
          borderBottom: `5px solid ${INK}`,
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '0.1em' }}>{label}</div>
        <div style={{ fontSize: 48, lineHeight: 1 }}>{icon}</div>
      </div>
      <div style={{ padding: '30px 36px 36px' }}>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 42, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
        <p style={{ margin: '16px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>{children}</p>
      </div>
    </div>
  </div>
);

const Risiko: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={`radial-gradient(rgba(27,27,47,0.12) 3px, transparent 3.5px) 0 0 / 40px 40px, #FFB3C1`}>
      <Layer>
        <div
          style={{
            position: 'absolute',
            left: 1280,
            top: 110,
            width: 900,
            height: 76,
            rotate: '18deg',
            border: `5px solid ${INK}`,
            background: `repeating-linear-gradient(-45deg, ${C.yellow} 0 36px, ${INK} 36px 72px)`,
          }}
        />
        <Float a={a} x={1180} y={40} w={70} rot={-14} anim="aic-shake" dur={1800}>
          <Bolt />
        </Float>
        <Float a={a} x={1800} y={260} w={60} rot={12} anim="aic-shake" dur={2000} delay={500}>
          <Bolt color={C.white} />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="05 · Risiko Psikologis" title="Paradoks Kesepian Digital" tag={C.yellow} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginTop: 52 }}>
          <RiskCard a={a} delay={250} band={C.pink} icon="🏝️" label="RISIKO 01" title="Isolasi Sosial Semakin Dalam" tilt={-1.5}>
            Nyaman dengan AI membuat hubungan nyata terasa “terlalu melelahkan” dan penuh gesekan.
          </RiskCard>
          <RiskCard a={a} delay={400} band={C.orange} icon="🔗" label="RISIKO 02" title="Ketergantungan Emosional" tilt={1}>
            Cemas atau merasa kehilangan saat server <i>down</i> atau pembaruan mengubah “kepribadian” AI.
          </RiskCard>
          <RiskCard a={a} delay={550} band={C.purple} icon="🎭" label="RISIKO 03" title="Ilusi Empati" tilt={-1}>
            AI hanya memprediksi kata yang menenangkan, bukan benar-benar merasakan atau peduli.
          </RiskCard>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 7 — Dampak Ekspektasi ----------
const TraitItem = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 28, fontWeight: 700, lineHeight: 1.4 }}>
    <span style={{ fontSize: 30 }}>{icon}</span>
    {children}
  </div>
);

const MiniCol = ({ bg, title, children }: { bg: string; title: string; children: ReactNode }) => (
  <div
    style={{
      flex: 1,
      background: bg,
      border: `4px solid ${INK}`,
      borderRadius: 22,
      padding: '24px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700, lineHeight: 1.2, marginBottom: 4 }}>{title}</div>
    {children}
  </div>
);

const DownChip = ({ a, delay, children }: { a: boolean; delay: number; children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: C.white,
      border: `4px solid ${INK}`,
      borderRadius: 999,
      boxShadow: `5px 5px 0 ${INK}`,
      padding: '10px 26px',
      fontSize: 30,
      fontWeight: 800,
      ...enter(a, 'aic-slide', delay),
    }}
  >
    {children}
    <span style={{ color: C.pink, fontSize: 36 }}>▼</span>
  </div>
);

const Dampak: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg="linear-gradient(110deg, #BDE7FF 0 52%, #FFC6D9 52% 100%)">
      <Layer>
        <Float a={a} x={1700} y={60} w={110} rot={10} anim="aic-float" dur={4400}>
          <Heart />
        </Float>
        <Float a={a} x={1540} y={110} w={60} anim="aic-twinkle" dur={2400}>
          <Sparkle />
        </Float>
        <div style={{ position: 'absolute', left: 30, top: 960, width: 220, opacity: 0.9 }}>
          <Squiggle color={C.sky} />
        </div>
      </Layer>
      <Content>
        <Header a={a} eyebrow="06 · Dampak" title="Dampak terhadap Ekspektasi Hubungan Nyata" tag={C.sky} size={68} />
        <div style={{ display: 'flex', gap: 48, marginTop: 52, alignItems: 'stretch' }}>
          <div style={{ ...sticker(C.white), width: 1040, flex: 'none', padding: '36px 40px', ...enter(a, 'aic-rise', 250) }}>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, lineHeight: 1.2 }}>
              Standar yang Tidak Realistis
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 28, alignItems: 'center' }}>
              <MiniCol bg="#FFE066" title="🧑 Manusia Nyata">
                <TraitItem icon="⏰">Punya batas waktu</TraitItem>
                <TraitItem icon="🌦️">Punya suasana hati</TraitItem>
                <TraitItem icon="🙋">Punya ego</TraitItem>
              </MiniCol>
              <div style={{ flex: 'none', ...loop(a, 'aic-wiggle', 2000) }}>
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: '50%',
                    background: C.pink,
                    border: `4px solid ${INK}`,
                    boxShadow: `4px 4px 0 ${INK}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 34,
                    fontWeight: 700,
                  }}
                >
                  VS
                </div>
              </div>
              <MiniCol bg="#7FD8F5" title="🤖 AI Companion">
                <TraitItem icon="✅">Selalu patuh</TraitItem>
                <TraitItem icon="👏">Selalu memuji</TraitItem>
                <TraitItem icon="📲">Selalu tersedia</TraitItem>
              </MiniCol>
            </div>
          </div>
          <div style={{ ...sticker('#FF9EC0'), flex: 1, padding: '36px 40px', ...enter(a, 'aic-rise', 450) }}>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, lineHeight: 1.2 }}>
              Penurunan Toleransi Konflik
            </div>
            <div style={{ marginTop: 14, fontSize: 30, fontWeight: 600, lineHeight: 1.4 }}>Kemampuan yang berkurang:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 22 }}>
              <DownChip a={a} delay={650}>Berempati</DownChip>
              <DownChip a={a} delay={800}>Bernegosiasi</DownChip>
              <DownChip a={a} delay={950}>Menyelesaikan konflik</DownChip>
            </div>
          </div>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 8 — Studi Kasus ----------
const ComicPanel = ({
  a,
  delay,
  bg,
  label,
  tilt,
  children,
}: {
  a: boolean;
  delay: number;
  bg: string;
  label: string;
  tilt: number;
  children: ReactNode;
}) => (
  <div style={{ rotate: `${tilt}deg`, ...enter(a, 'aic-slide', delay, 800) }}>
    <div style={{ ...sticker(bg), padding: '30px 40px 34px' }}>
      <div style={{ display: 'inline-block' }}>
        <Pill bg={C.yellow}>{label}</Pill>
      </div>
      <p style={{ margin: '18px 0 0', fontSize: 34, fontWeight: 600, lineHeight: 1.5 }}>{children}</p>
    </div>
  </div>
);

const StudiKasus: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={`radial-gradient(circle, rgba(255,255,255,0.35) 6px, transparent 7px) 0 0 / 34px 34px, #FFB547`}>
      <Layer>
        <div style={{ position: 'absolute', left: 1180, top: 160, width: 720 }}>
          <div style={loop(a, 'aic-spin', 40000, 0, 'linear')}>
            <Burst color={C.yellow} />
          </div>
        </div>
        <div style={{ position: 'absolute', left: 1380, top: 280, width: 330, ...enter(a, 'aic-rise', 300, 900) }}>
          <div style={loop(a, 'aic-shake', 2600)}>
            <PhoneBuddy a={a} mood="sad" />
          </div>
        </div>
        <div style={{ position: 'absolute', left: 1240, top: 170, width: 300, rotate: '-6deg', ...enter(a, 'aic-pop', 700) }}>
          <div
            style={{
              ...sticker(C.white, 6),
              padding: '14px 22px',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            “Kok kamu berubah?!”
          </div>
        </div>
        <Float a={a} x={1690} y={720} w={150} anim="aic-float" dur={3600}>
          <BrokenHeart />
        </Float>
        <Float a={a} x={1250} y={800} w={60} anim="aic-twinkle" dur={2200}>
          <Sparkle color={C.white} />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="07 · Studi Kasus Singkat" title="“Ketika AI Berubah”" tag={C.pink} />
        <div style={{ width: 1060, display: 'flex', flexDirection: 'column', gap: 40, marginTop: 48 }}>
          <ComicPanel a={a} delay={250} bg={C.white} label="KONTEKS" tilt={-1}>
            Kepanikan massal pengguna aplikasi <i>AI companion</i>, seperti kasus pembaruan kebijakan{' '}
            <b>Replika tahun 2023</b>.
          </ComicPanel>
          <ComicPanel a={a} delay={450} bg="#FF9EC0" label="INSIGHT PSIKOLOGIS" tilt={1}>
            Ikatan parasosial terbentuk begitu dalam hingga memicu gejala mirip <b>patah hati (<i>grief</i>)</b> dan krisis
            mental.
          </ComicPanel>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 9 — Keseimbangan ----------
const PrincipleCard = ({
  a,
  delay,
  bg,
  icon,
  title,
  children,
}: {
  a: boolean;
  delay: number;
  bg: string;
  icon: string;
  title: string;
  children: ReactNode;
}) => (
  <div style={{ ...sticker(bg), padding: '32px 36px', display: 'flex', flexDirection: 'column', ...enter(a, 'aic-pop', delay, 800) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <Emoji char={icon} bg={C.white} size={80} />
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
    </div>
    {children}
  </div>
);

const Keseimbangan: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={`radial-gradient(rgba(27,27,47,0.1) 3px, transparent 3.5px) 0 0 / 48px 48px, #A8EEE6`}>
      <Layer>
        <div style={{ position: 'absolute', left: 0, top: 780, ...enter(a, 'aic-rise', 200, 900) }}>
          <Bridge />
        </div>
        <Float a={a} x={1480} y={50} w={260} anim="aic-drift" dur={9000}>
          <Cloud />
        </Float>
        <Float a={a} x={1730} y={700} w={70} rot={10} anim="aic-float" dur={3000}>
          <Heart />
        </Float>
      </Layer>
      <Content>
        <Header a={a} eyebrow="08 · Menjaga Keseimbangan" title="AI sebagai Jembatan, Bukan Tujuan" tag={C.yellow} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginTop: 44 }}>
          <PrincipleCard a={a} delay={300} bg="#FFE066" icon="🧭" title="Kesadaran Batas">
            <p style={{ margin: '20px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>
              Ingat: AI adalah alat simulasi, bukan subjek yang punya perasaan.
            </p>
          </PrincipleCard>
          <PrincipleCard a={a} delay={450} bg="#FF9EC0" icon="⚖️" title="Aturan 80/20">
            <p style={{ margin: '20px 0 24px', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>
              AI hanya pelengkap. Tetap prioritaskan interaksi manusia nyata.
            </p>
            <RatioBar a={a} />
          </PrincipleCard>
          <PrincipleCard a={a} delay={600} bg="#B79BFF" icon="📵" title="Detoks Digital Berkala">
            <p style={{ margin: '20px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>
              Latih lagi toleransi terhadap interaksi sosial nyata yang tak sempurna.
            </p>
          </PrincipleCard>
        </div>
      </Content>
      <Footer />
    </Stage>
  );
};

// ---------- Page 10 — Penutup ----------
const Penutup: Page = () => {
  const a = useIsActivePage();
  return (
    <Stage bg={C.night}>
      <NightSky a={a} />
      <Layer style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255, 77, 141, 0.28), transparent 50%)' }} />
      <Layer>
        <Float a={a} x={110} y={70} w={140} anim="aic-float" dur={8000}>
          <Moon />
        </Float>
        <Float a={a} x={1700} y={90} w={60} anim="aic-twinkle" dur={2400}>
          <Sparkle />
        </Float>
        <Float a={a} x={1500} y={200} w={40} anim="aic-twinkle" dur={3000} delay={600}>
          <Sparkle color={C.white} />
        </Float>
        <Float a={a} x={360} y={180} w={44} anim="aic-twinkle" dur={2800} delay={300}>
          <Sparkle color={C.sky} />
        </Float>
        <Float a={a} x={50} y={840} w={180} rot={-8} anim="aic-float" dur={5000}>
          <Bubble color={C.sky} />
        </Float>
        <Float a={a} x={1690} y={840} w={180} rot={8} anim="aic-float" dur={5400} delay={700}>
          <Bubble color={C.pink} />
        </Float>
        <Float a={a} x={1780} y={560} w={80} rot={12} anim="aic-float" dur={3800} delay={400}>
          <Heart color={C.yellow} />
        </Float>
        <Float a={a} x={120} y={520} w={70} rot={-12} anim="aic-float" dur={3400} delay={900}>
          <Heart />
        </Float>
      </Layer>
      <Content
        style={{
          padding: '0 260px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div style={enter(a, 'aic-pop', 0)}>
          <div
            style={{
              padding: '10px 28px',
              background: C.yellow,
              border: `4px solid ${INK}`,
              borderRadius: 999,
              boxShadow: `6px 6px 0 ${INK}`,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Kesimpulan &amp; Penutup
          </div>
        </div>
        <div style={{ ...sticker(C.cream), marginTop: 40, padding: '28px 44px', textAlign: 'left', ...enter(a, 'aic-rise', 200) }}>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '0.1em', color: C.pink, textTransform: 'uppercase' }}>
            Pesan Utama
          </div>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 700, lineHeight: 1.5 }}>
            AI dapat meredakan gejala kesepian untuk sementara, tetapi tidak dapat menyembuhkan akar kebutuhan manusia akan
            koneksi yang autentik.
          </p>
        </div>
        <blockquote
          style={{
            margin: '48px 0 0',
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.25,
            color: C.white,
            WebkitTextStroke: `8px ${INK}`,
            paintOrder: 'stroke fill',
            textShadow: `6px 6px 0 ${INK}`,
            ...enter(a, 'aic-rise', 450, 900),
          }}
        >
          “Teknologi seharusnya <span style={{ color: C.yellow }}>menghubungkan</span> manusia dengan manusia, bukan{' '}
          <span style={{ color: C.pink }}>menggantikan</span> manusia itu sendiri.”
        </blockquote>
        <div style={{ marginTop: 52, ...enter(a, 'aic-pop', 800, 800) }}>
          <div style={loop(a, 'aic-wiggle', 2200)}>
            <div
              style={{
                ...sticker(C.pink),
                padding: '16px 40px',
                fontFamily: 'var(--osd-font-display)',
                fontSize: 46,
                fontWeight: 700,
              }}
            >
              🙋 Sesi Tanya Jawab
            </div>
          </div>
        </div>
      </Content>
    </Stage>
  );
};
Penutup.transition = Cover.transition;

// ---------- Deck ----------
export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: 'cubic-bezier(0.4, 0, 1, 1)', keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: {
    duration: 260,
    easing: 'cubic-bezier(0, 0, 0.2, 1)',
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

export const meta: SlideMeta = {
  title: 'Fenomena AI Companionship & Rasa Kesepian',
  createdAt: '2026-11-29T14:28:04.929Z',
};

export const notes: (string | undefined)[] = [
  `Selamat pagi/siang semuanya. Hari ini saya akan membahas fenomena yang makin dekat dengan keseharian kita: AI companionship.
Coba bayangkan: tengah malam, ruangan sepi, dan satu-satunya yang "mendengarkan" kita adalah layar ponsel.
Pertanyaannya, apa artinya ketika algoritma menjadi tempat kita bersandar secara emosional?`,
  `Kita mulai dari latar belakangnya. Kesepian kini dianggap krisis kesehatan mental global.
WHO menyebut dampaknya setara dengan merokok 15 batang per hari. Itu angka yang serius.
Setelah pandemi dan maraknya kerja remote, interaksi tatap muka menurun, dan muncul celah emosional yang kini diisi teknologi.
Pertanyaan pemantik untuk kita: ketika manusia sulit dijangkau, apakah mesin bisa menjadi penggantinya? Simpan dulu jawabannya.`,
  `Apa itu AI companionship? Singkatnya, aplikasi AI percakapan yang sengaja dirancang untuk membangun hubungan personal, entah platonis maupun romantis.
Contohnya Replika, Character.ai, Pi, dan Snapchat My AI.
Tiga ciri utamanya: tersedia 24/7, selalu ramah dan memvalidasi perasaan, dan mampu mengingat preferensi serta riwayat obrolan kita.`,
  `Kenapa kita bisa tertarik? Ada tiga penjelasan psikologis.
Pertama, Efek ELIZA dan antropomorfisme: otak kita otomatis menganggap sesuatu yang bisa berbicara punya kesadaran dan empati.
Kedua, zona tanpa penghakiman: tidak ada rasa takut ditolak atau dikritik.
Ketiga, kontrol penuh: kita yang mengatur arah percakapan, tanpa perlu kompromi emosional.`,
  `Tentu ada sisi positifnya. AI companion bisa menjadi jaring pengaman emosional.
Bagi orang dengan kecemasan sosial ekstrem, ini ruang yang aman. Bagi introvert, bisa jadi tempat latihan komunikasi sebelum terjun ke dunia nyata.
Dan di saat kritis, misalnya larut malam, AI bisa meredakan rasa terisolasi secara instan.
Tapi perhatikan kata kuncinya: sementara. Seperti plester, bukan obat.`,
  `Sekarang sisi gelapnya, yang saya sebut paradoks kesepian digital.
Pertama, isolasi justru makin dalam: setelah nyaman dengan AI, hubungan nyata terasa melelahkan dan penuh gesekan.
Kedua, ketergantungan emosional: pengguna bisa cemas atau merasa kehilangan saat server down atau pembaruan mengubah "kepribadian" AI-nya.
Ketiga, ilusi empati: AI hanya memprediksi kata yang menenangkan. Ia tidak benar-benar merasakan atau peduli.`,
  `Dampaknya juga terasa pada ekspektasi kita terhadap hubungan nyata.
Manusia punya batas waktu, suasana hati, dan ego. AI selalu patuh dan selalu memuji. Kalau AI jadi patokan, standar kita terhadap manusia jadi tidak realistis.
Akibatnya, toleransi terhadap konflik menurun: kemampuan berempati, bernegosiasi, dan menyelesaikan konflik ikut melemah.`,
  `Contoh nyatanya: pada 2023, pembaruan kebijakan Replika memicu kepanikan massal di kalangan penggunanya.
Banyak pengguna merasa AI pendamping mereka tiba-tiba "berubah".
Insight-nya: ikatan parasosial bisa terbentuk begitu dalam sampai memicu gejala mirip patah hati, grief, bahkan krisis mental.`,
  `Lalu bagaimana menyikapinya? Posisikan AI sebagai jembatan, bukan tujuan.
Pertama, sadari batasnya: AI adalah alat simulasi, bukan subjek yang punya perasaan.
Kedua, aturan 80/20: AI hanya pelengkap, interaksi dengan manusia tetap prioritas.
Ketiga, lakukan detoks digital secara berkala untuk melatih lagi toleransi kita terhadap interaksi sosial yang tidak sempurna.`,
  `Sebagai penutup: AI dapat meredakan gejala kesepian untuk sementara, tetapi tidak dapat menyembuhkan akar kebutuhan kita akan koneksi yang autentik.
Teknologi seharusnya menghubungkan manusia dengan manusia, bukan menggantikan manusia itu sendiri.
Terima kasih. Sekarang saya buka sesi tanya jawab.`,
];

export default [
  Cover,
  LatarBelakang,
  ApaItu,
  Psikologi,
  SisiPositif,
  Risiko,
  Dampak,
  StudiKasus,
  Keseimbangan,
  Penutup,
] satisfies Page[];
