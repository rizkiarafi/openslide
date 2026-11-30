import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import bgGrid from './assets/bg-grid.svg';
import bgLilac from './assets/bg-lilac.svg';
import bgMint from './assets/bg-mint.svg';
import bgPeach from './assets/bg-peach.svg';
import bgPink from './assets/bg-pink.svg';
import bgSunburst from './assets/bg-sunburst.svg';

export const design: DesignSystem = {
  palette: { bg: '#FFF6E0', text: '#1E1B2E', accent: '#FF4D4D' },
  fonts: {
    display: '"Fredoka", "Comic Sans MS", system-ui, sans-serif',
    body: '"Nunito", "Segoe UI", system-ui, sans-serif',
  },
  typeScale: { hero: 190, body: 32 },
  radius: 28,
};

// ---------- fonts + keyframes (module-level, slide-keyed) ----------
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@600;700;800&display=swap';
const FONT_LINK_ID = 'osd-webfont-karya-ilmiah-ceria';
const STYLE_ID = 'osd-styles-karya-ilmiah-ceria';
const css = `
@keyframes kic-pop { 0% { opacity: 0; transform: scale(.6) rotate(-4deg); } 70% { opacity: 1; transform: scale(1.06) rotate(1deg); } 100% { opacity: 1; transform: none; } }
@keyframes kic-in { 0% { transform: translateY(26px) scale(.92); } 65% { transform: translateY(-6px) scale(1.03); } 100% { transform: none; } }
@keyframes kic-float { 0%, 100% { transform: translateY(0) rotate(-8deg); } 50% { transform: translateY(-18px) rotate(8deg); } }
@keyframes kic-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes kic-wiggle { 0%, 100% { transform: rotate(-6deg) scale(1); } 50% { transform: rotate(6deg) scale(1.05); } }
.kic-on .kic-pop { animation: kic-pop 620ms cubic-bezier(.34,1.56,.64,1) both; }
.kic-on .kic-pop-2 { animation: kic-pop 620ms cubic-bezier(.34,1.56,.64,1) 160ms both; }
.kic-on .kic-pop-3 { animation: kic-pop 620ms cubic-bezier(.34,1.56,.64,1) 320ms both; }
.kic-on [data-osd-step="revealed"] > .kic-in { animation: kic-in 480ms cubic-bezier(.34,1.56,.64,1) both; }
.kic-float { animation: kic-float 3.4s ease-in-out infinite; }
.kic-spin { animation: kic-spin 10s linear infinite; }
.kic-wiggle { animation: kic-wiggle 2.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .kic-float, .kic-spin, .kic-wiggle, .kic-on .kic-pop, .kic-on .kic-pop-2, .kic-on .kic-pop-3,
  .kic-on [data-osd-step="revealed"] > .kic-in { animation: none; }
}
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
  if (style.textContent !== css) style.textContent = css;
}

// ---------- palette ----------
const ink = '#1E1B2E';
const red = '#FF4D4D';
const yellow = '#FFC93C';
const blue = '#3D7BFF';
const green = '#2DCB73';
const pink = '#FF6FB5';
const purple = '#8B5CF6';
const orange = '#FF8A3D';
const white = '#FFFFFF';

const onColor = (c: string) => (c === blue || c === purple || c === red ? white : ink);
const border = `5px solid ${ink}`;
const shadow = `10px 10px 0 ${ink}`;
const shadowSm = `6px 6px 0 ${ink}`;

// ---------- doodles ----------
const StarDoodle = ({ size, fill }: { size: number; fill: string }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <polygon
      points="0,-46 13,-16 45,-14 20,7 28,38 0,21 -28,38 -20,7 -45,-14 -13,-16"
      fill={fill}
      stroke={ink}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  </svg>
);
const SparkleDoodle = ({ size, fill }: { size: number; fill: string }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <path
      d="M0 -46 Q8 -8 46 0 Q8 8 0 46 Q-8 8 -46 0 Q-8 -8 0 -46Z"
      fill={fill}
      stroke={ink}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  </svg>
);
const FlowerDoodle = ({ size, fill }: { size: number; fill: string }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <g fill={fill} stroke={ink} strokeWidth={5}>
      <circle cx="0" cy="-26" r="18" />
      <circle cx="25" cy="-8" r="18" />
      <circle cx="16" cy="22" r="18" />
      <circle cx="-16" cy="22" r="18" />
      <circle cx="-25" cy="-8" r="18" />
    </g>
    <circle cx="0" cy="0" r="14" fill={yellow} stroke={ink} strokeWidth={5} />
  </svg>
);

// ---------- frame ----------
const PageNum = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        right: 44,
        bottom: 18,
        background: white,
        border: `4px solid ${ink}`,
        borderRadius: 999,
        padding: '4px 20px',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 600,
        fontSize: 24,
        boxShadow: `4px 4px 0 ${ink}`,
      }}
    >
      {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
    </div>
  );
};

const Frame = ({
  bg,
  children,
  doodle = 'star',
  doodleColor = yellow,
  center = false,
}: {
  bg: string;
  children: ReactNode;
  doodle?: 'star' | 'sparkle' | 'flower';
  doodleColor?: string;
  center?: boolean;
}) => {
  const active = useIsActivePage();
  return (
    <div
      className={active ? 'kic-root kic-on' : 'kic-root'}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        backgroundColor: 'var(--osd-bg)',
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '80px 120px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: center ? 'center' : 'flex-start',
        alignItems: center ? 'center' : 'stretch',
        gap: 32,
      }}
    >
      <div style={{ position: 'absolute', top: 26, right: 40 }}>
        <div className={doodle === 'flower' ? 'kic-spin' : 'kic-float'}>
          {doodle === 'star' && <StarDoodle size={92} fill={doodleColor} />}
          {doodle === 'sparkle' && <SparkleDoodle size={92} fill={doodleColor} />}
          {doodle === 'flower' && <FlowerDoodle size={92} fill={doodleColor} />}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 22, bottom: 18 }}>
        <div className="kic-wiggle">
          <SparkleDoodle size={64} fill={white} />
        </div>
      </div>
      {children}
      <PageNum />
    </div>
  );
};

// ---------- building blocks ----------
const Badge = ({ color, size = 96, fontSize = 48, children }: { color: string; size?: number; fontSize?: number; children: ReactNode }) => (
  <div
    style={{
      flex: 'none',
      boxSizing: 'border-box',
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      color: onColor(color),
      border,
      boxShadow: shadowSm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--osd-font-display)',
      fontWeight: 700,
      fontSize,
      lineHeight: 1,
    }}
  >
    {children}
  </div>
);

const Title = ({ no, color, children }: { no: string; color: string; children: ReactNode }) => (
  <div className="kic-pop" style={{ display: 'flex', alignItems: 'center', gap: 24, alignSelf: 'flex-start' }}>
    <Badge color={color}>{no}</Badge>
    <div
      style={{
        background: white,
        border,
        borderRadius: 24,
        boxShadow: shadow,
        padding: '12px 38px',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 700,
        fontSize: 62,
        lineHeight: 1.15,
        transform: 'rotate(-1deg)',
      }}
    >
      {children}
    </div>
  </div>
);

const Card = ({ color = white, style, children }: { color?: string; style?: CSSProperties; children: ReactNode }) => (
  <div
    className="kic-in"
    style={{
      boxSizing: 'border-box',
      height: '100%',
      background: color,
      color: onColor(color),
      border,
      borderRadius: 'var(--osd-radius)',
      boxShadow: shadow,
      ...style,
    }}
  >
    {children}
  </div>
);

// A one-line "fungsi" banner shared by the BAB pages.
const Fungsi = ({ color, children }: { color: string; children: ReactNode }) => (
  <div
    className="kic-pop-2"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      background: color,
      color: onColor(color),
      border,
      borderRadius: 999,
      boxShadow: shadowSm,
      padding: '14px 36px 14px 18px',
      fontSize: 32,
      fontWeight: 700,
      alignSelf: 'flex-start',
    }}
  >
    <span
      style={{
        background: white,
        color: ink,
        border: `4px solid ${ink}`,
        borderRadius: 999,
        padding: '2px 20px',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 600,
        fontSize: 28,
      }}
    >
      Fungsi
    </span>
    {children}
  </div>
);

// Sticker row: badge + one or two lines of text.
const Row = ({
  color,
  mark,
  children,
  fontSize = 32,
  compact = false,
}: {
  color: string;
  mark: ReactNode;
  children: ReactNode;
  fontSize?: number;
  compact?: boolean;
}) => (
  <Card
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: compact ? 20 : 24,
      padding: compact ? '8px 26px 8px 12px' : '14px 28px 14px 16px',
    }}
  >
    <Badge color={color} size={compact ? 52 : 62} fontSize={compact ? 26 : 30}>
      {mark}
    </Badge>
    <div style={{ fontSize, fontWeight: 700, lineHeight: 1.35 }}>{children}</div>
  </Card>
);

// Card with a colored label and a description.
const InfoCard = ({
  color,
  mark,
  label,
  labelSize = 38,
  children,
}: {
  color: string;
  mark: ReactNode;
  label: string;
  labelSize?: number;
  children?: ReactNode;
}) => (
  <Card style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <Badge color={color} size={58} fontSize={28}>
        {mark}
      </Badge>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 600, fontSize: labelSize, lineHeight: 1.15 }}>{label}</div>
    </div>
    {children && <div style={{ fontSize: 29, fontWeight: 600, lineHeight: 1.4 }}>{children}</div>}
  </Card>
);

const ListItem = ({ color, children, fontSize = 30 }: { color: string; children: ReactNode; fontSize?: number }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, fontSize, fontWeight: 700, lineHeight: 1.4 }}>
    <span
      style={{
        flex: 'none',
        width: 20,
        height: 20,
        marginTop: fontSize * 0.42,
        borderRadius: '50%',
        background: color,
        border: `4px solid ${ink}`,
      }}
    />
    <span>{children}</span>
  </div>
);

const ColumnHead = ({ color, children }: { color: string; children: ReactNode }) => (
  <div
    style={{
      background: color,
      color: onColor(color),
      borderBottom: border,
      padding: '18px 30px',
      fontFamily: 'var(--osd-font-display)',
      fontWeight: 700,
      fontSize: 40,
      lineHeight: 1.15,
      borderRadius: '22px 22px 0 0',
    }}
  >
    {children}
  </div>
);

const B = ({ children }: { children: ReactNode }) => (
  <b style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 600 }}>{children}</b>
);

// ---------- 1. Cover ----------
const IdField = ({ label, color }: { label: string; color: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 800 }}>
    <span
      style={{
        background: color,
        color: onColor(color),
        border: `4px solid ${ink}`,
        borderRadius: 14,
        padding: '4px 16px',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 600,
      }}
    >
      {label}
    </span>
    <span style={{ display: 'inline-block', width: 250, borderBottom: `4px dashed ${ink}`, height: 30 }} />
  </div>
);

const Cover: Page = () => (
  <Frame bg={bgSunburst} center doodle="sparkle" doodleColor={pink}>
    <div
      className="kic-pop"
      style={{
        background: blue,
        color: white,
        border,
        borderRadius: 999,
        boxShadow: shadowSm,
        padding: '10px 34px',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 600,
        fontSize: 32,
        transform: 'rotate(-2deg)',
      }}
    >
      Mata Kuliah: Bahasa Indonesia
    </div>
    <h1
      className="kic-pop-2"
      style={{
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 700,
        fontSize: 'var(--osd-size-hero)',
        lineHeight: 1,
        color: white,
        WebkitTextStroke: `10px ${ink}`,
        paintOrder: 'stroke fill',
        textShadow: `12px 12px 0 ${red}`,
        letterSpacing: 4,
      }}
    >
      KARYA ILMIAH
    </h1>
    <div
      className="kic-pop-2"
      style={{
        background: white,
        border,
        borderRadius: 24,
        boxShadow: shadow,
        padding: '18px 40px',
        fontSize: 38,
        fontWeight: 800,
        textAlign: 'center',
      }}
    >
      Pengertian, karakteristik, tujuan, jenis, dan sistematika penulisan
    </div>
    <div
      className="kic-pop-3"
      style={{
        marginTop: 20,
        display: 'flex',
        gap: 40,
        background: yellow,
        border,
        borderRadius: 24,
        boxShadow: shadowSm,
        padding: '22px 36px',
      }}
    >
      <IdField label="Nama" color={pink} />
      <IdField label="NIM" color={green} />
      <IdField label="Program Studi" color={purple} />
    </div>
  </Frame>
);

// ---------- 2. Pengertian ----------
const Pengertian: Page = () => (
  <Frame bg={bgGrid} doodle="star" doodleColor={yellow}>
    <Title no="?" color={red}>
      Pengertian Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', gap: 48, marginTop: 12 }}>
      <div className="kic-pop-2" style={{ alignSelf: 'start', position: 'relative' }}>
        <Card color={yellow} style={{ padding: '44px 46px', transform: 'rotate(-1.5deg)' }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 120, lineHeight: 0.6, height: 50 }}>“</div>
          <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.45 }}>
            Karya ilmiah adalah tulisan yang disusun berdasarkan hasil pemikiran, penelitian, pengamatan, atau
            kajian terhadap suatu permasalahan.
          </div>
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Steps>
          <Step duration={240}>
            <Row color={blue} mark="1">Menggunakan metode ilmiah.</Row>
          </Step>
          <Step duration={240}>
            <Row color={green} mark="2">Disusun secara sistematis, objektif, dan logis.</Row>
          </Step>
          <Step duration={240}>
            <Row color={pink} mark="3">Kebenarannya dapat dipertanggungjawabkan.</Row>
          </Step>
          <Step duration={240}>
            <Row color={orange} mark="4">
              Bertujuan mengembangkan ilmu pengetahuan dan memberikan solusi terhadap permasalahan.
            </Row>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// ---------- 3. Unsur-Unsur ----------
const Unsur: Page = () => (
  <Frame bg={bgPeach} doodle="flower" doodleColor={pink}>
    <Title no="6" color={blue}>
      Unsur-Unsur Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, marginTop: 12 }}>
      <Steps>
        <Step duration={240}>
          <InfoCard color={red} mark="1" label="Faktual">
            Berdasarkan fakta dan data.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={yellow} mark="2" label="Objektif">
            Tidak didasarkan pada kepentingan atau perasaan pribadi.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={blue} mark="3" label="Logis">
            Memiliki penalaran yang masuk akal.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={green} mark="4" label="Sistematis">
            Disusun berdasarkan struktur yang teratur.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={purple} mark="5" label="Dapat dipertanggungjawabkan" labelSize={31}>
            Memiliki dasar dan sumber yang jelas.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={pink} mark="6" label="Metodis">
            Menggunakan metode penelitian yang sesuai.
          </InfoCard>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 4. Tujuan ----------
const Target = () => (
  <svg width={380} height={380} viewBox="-100 -100 200 200">
    <circle r="92" fill={red} stroke={ink} strokeWidth={6} />
    <circle r="68" fill={white} stroke={ink} strokeWidth={6} />
    <circle r="44" fill={red} stroke={ink} strokeWidth={6} />
    <circle r="20" fill={yellow} stroke={ink} strokeWidth={6} />
  </svg>
);

const Tujuan: Page = () => (
  <Frame bg={bgMint} doodle="sparkle" doodleColor={yellow}>
    <Title no="5" color={green}>
      Tujuan Penulisan Karya Ilmiah
    </Title>
    <div style={{ display: 'flex', gap: 60, alignItems: 'center', marginTop: 12 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Steps>
          <Step duration={240}>
            <Row color={red} mark="🔬">Mengembangkan ilmu pengetahuan.</Row>
          </Step>
          <Step duration={240}>
            <Row color={yellow} mark="🧩">Memecahkan permasalahan berdasarkan kajian ilmiah.</Row>
          </Step>
          <Step duration={240}>
            <Row color={blue} mark="🧪">Menguji dan mengembangkan teori.</Row>
          </Step>
          <Step duration={240}>
            <Row color={pink} mark="📢">Menyampaikan informasi dan hasil penelitian.</Row>
          </Step>
          <Step duration={240}>
            <Row color={purple} mark="🧠">Melatih kemampuan berpikir kritis, analitis, dan sistematis.</Row>
          </Step>
        </Steps>
      </div>
      <div className="kic-wiggle" style={{ flex: 'none' }}>
        <Target />
      </div>
    </div>
  </Frame>
);

// ---------- 5. Ciri-Ciri ----------
const Ciri: Page = () => (
  <Frame bg={bgPink} doodle="star" doodleColor={blue}>
    <Title no="✓" color={pink}>
      Ciri-Ciri Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 16 }}>
      <Steps>
        <Step duration={240}>
          <Row color={green} mark="✓">Menggunakan bahasa Indonesia baku.</Row>
        </Step>
        <Step duration={240}>
          <Row color={green} mark="✓">Menggunakan istilah ilmiah sesuai bidang kajian.</Row>
        </Step>
        <Step duration={240}>
          <Row color={green} mark="✓">Memiliki sumber referensi yang jelas.</Row>
        </Step>
        <Step duration={240}>
          <Row color={green} mark="✓">Tidak mengandung plagiarisme.</Row>
        </Step>
        <Step duration={240}>
          <Row color={green} mark="✓">Memiliki struktur dan sistematika yang jelas.</Row>
        </Step>
        <Step duration={240}>
          <Row color={green} mark="✓">Argumentasi didukung oleh fakta dan bukti.</Row>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 6. Jenis ----------
const JenisCard = ({ color, icon, name, level, children }: { color: string; icon: string; name: string; level?: string; children: ReactNode }) => (
  <Card style={{ padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Badge color={color} size={76} fontSize={38}>
        {icon}
      </Badge>
      {level && (
        <span
          style={{
            background: ink,
            color: white,
            borderRadius: 999,
            padding: '4px 16px',
            fontFamily: 'var(--osd-font-display)',
            fontWeight: 600,
            fontSize: 28,
          }}
        >
          {level}
        </span>
      )}
    </div>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, fontSize: 40, lineHeight: 1.1 }}>{name}</div>
    <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.4 }}>{children}</div>
  </Card>
);

const Jenis: Page = () => (
  <Frame bg={bgLilac} doodle="flower" doodleColor={orange}>
    <Title no="5" color={purple}>
      Jenis-Jenis Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 28, alignItems: 'end', flex: 1 }}>
      <Steps>
        <Step duration={240}>
          <div style={{ height: 470 }}>
            <JenisCard color={yellow} icon="📄" name="Makalah">
              Membahas suatu topik berdasarkan kajian atau analisis.
            </JenisCard>
          </div>
        </Step>
        <Step duration={240}>
          <div style={{ height: 530 }}>
            <JenisCard color={green} icon="📰" name="Artikel Ilmiah">
              Menyampaikan hasil penelitian atau kajian dalam format artikel.
            </JenisCard>
          </div>
        </Step>
        <Step duration={240}>
          <div style={{ height: 590 }}>
            <JenisCard color={blue} icon="🎓" name="Skripsi" level="S1">
              Karya ilmiah sebagai salah satu syarat penyelesaian program S1.
            </JenisCard>
          </div>
        </Step>
        <Step duration={240}>
          <div style={{ height: 650 }}>
            <JenisCard color={pink} icon="📘" name="Tesis" level="S2">
              Karya ilmiah pada jenjang S2.
            </JenisCard>
          </div>
        </Step>
        <Step duration={240}>
          <div style={{ height: 710 }}>
            <JenisCard color={red} icon="🏆" name="Disertasi" level="S3">
              Karya ilmiah pada jenjang S3 yang diharapkan memberikan kontribusi orisinal terhadap ilmu pengetahuan.
            </JenisCard>
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 7. Sistematika ----------
const Column = ({ color, head, children }: { color: string; head: string; children: ReactNode }) => (
  <Card style={{ display: 'flex', flexDirection: 'column' }}>
    <ColumnHead color={color}>{head}</ColumnHead>
    <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
  </Card>
);

const Sistematika: Page = () => (
  <Frame bg={bgGrid} doodle="sparkle" doodleColor={pink}>
    <Title no="3" color={orange}>
      Sistematika Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '470px 1fr 400px', gap: 40, marginTop: 12 }}>
      <Steps>
        <Step duration={260}>
          <Column color={yellow} head="① Bagian Awal">
            <ListItem color={yellow}>Halaman judul</ListItem>
            <ListItem color={yellow}>Lembar pengesahan</ListItem>
            <ListItem color={yellow}>Pernyataan keaslian</ListItem>
            <ListItem color={yellow}>Abstrak</ListItem>
            <ListItem color={yellow}>Kata pengantar</ListItem>
            <ListItem color={yellow}>Daftar isi</ListItem>
            <ListItem color={yellow}>Daftar tabel dan gambar</ListItem>
          </Column>
        </Step>
        <Step duration={260}>
          <Column color={blue} head="② Bagian Utama">
            <ListItem color={blue}>
              <B>BAB I:</B> Pendahuluan
            </ListItem>
            <ListItem color={blue}>
              <B>BAB II:</B> Tinjauan Pustaka / Landasan Teori
            </ListItem>
            <ListItem color={blue}>
              <B>BAB III:</B> Metodologi Penelitian
            </ListItem>
            <ListItem color={blue}>
              <B>BAB IV:</B> Hasil dan Pembahasan
            </ListItem>
            <ListItem color={blue}>
              <B>BAB V:</B> Penutup
            </ListItem>
          </Column>
        </Step>
        <Step duration={260}>
          <Column color={green} head="③ Bagian Akhir">
            <ListItem color={green}>Daftar pustaka</ListItem>
            <ListItem color={green}>Lampiran</ListItem>
          </Column>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 8. BAB I ----------
const Bab1: Page = () => (
  <Frame bg={bgPeach} doodle="star" doodleColor={blue}>
    <Title no="I" color={red}>
      BAB I — Pendahuluan
    </Title>
    <Fungsi color={yellow}>Menjelaskan permasalahan dan alasan penelitian dilakukan.</Fungsi>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Steps>
        <Step duration={240}>
          <InfoCard color={red} mark="1" label="Latar Belakang">
            Menjelaskan fenomena, permasalahan, fakta pendukung, dan urgensi penelitian.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={orange} mark="2" label="Rumusan Masalah">
            Pertanyaan yang ingin dijawab melalui penelitian.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={yellow} mark="3" label="Tujuan Penelitian">
            Hasil yang ingin dicapai.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={green} mark="4" label="Manfaat Penelitian">
            Kontribusi teoretis dan praktis.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={blue} mark="5" label="Batasan Masalah">
            Membatasi ruang lingkup penelitian.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={purple} mark="6" label="Sistematika Penulisan">
            Gambaran isi setiap bab.
          </InfoCard>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 9. BAB II ----------
const Bab2: Page = () => (
  <Frame bg={bgMint} doodle="flower" doodleColor={purple}>
    <Title no="II" color={green}>
      BAB II — Tinjauan Pustaka / Landasan Teori
    </Title>
    <Fungsi color={blue}>Memberikan fondasi ilmiah bagi penelitian.</Fungsi>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 8 }}>
      <Steps>
        <Step duration={240}>
          <InfoCard color={yellow} mark="1" label="Landasan Teori">
            Menjelaskan teori dan konsep yang relevan.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={pink} mark="2" label="Penelitian Terdahulu">
            Mengkaji penelitian sebelumnya dan menemukan perbedaan atau celah penelitian.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={blue} mark="3" label="Kerangka Pemikiran">
            Menggambarkan hubungan logis antara teori, permasalahan, dan variabel.
          </InfoCard>
        </Step>
        <Step duration={240}>
          <InfoCard color={orange} mark="4" label="Hipotesis Penelitian">
            Dugaan sementara yang akan diuji, apabila diperlukan.
          </InfoCard>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 10. BAB III ----------
const Approach = ({ color, name, children }: { color: string; name: string; children: ReactNode }) => (
  <div
    style={{
      background: color,
      color: onColor(color),
      border: `4px solid ${ink}`,
      borderRadius: 20,
      padding: '14px 22px',
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, fontSize: 34, lineHeight: 1.2 }}>{name}</div>
    <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.35 }}>{children}</div>
  </div>
);

const Bab3: Page = () => (
  <Frame bg={bgPink} doodle="sparkle" doodleColor={green}>
    <Title no="III" color={blue}>
      BAB III — Metodologi Penelitian
    </Title>
    <Fungsi color={green}>Menjelaskan bagaimana penelitian dilaksanakan.</Fungsi>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 760px', gap: 44 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Steps>
          <Step duration={220}>
            <Row color={blue} mark="1" fontSize={30} compact>Jenis dan Pendekatan Penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={blue} mark="2" fontSize={30} compact>Objek dan Subjek Penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={blue} mark="3" fontSize={30} compact>Populasi dan Sampel.</Row>
          </Step>
          <Step duration={220}>
            <Row color={blue} mark="4" fontSize={30} compact>Teknik Pengumpulan Data.</Row>
          </Step>
          <Step duration={220}>
            <Row color={blue} mark="5" fontSize={30} compact>Teknik Analisis Data.</Row>
          </Step>
          <Step duration={220}>
            <Row color={blue} mark="6" fontSize={30} compact>Prosedur Penelitian.</Row>
          </Step>
        </Steps>
      </div>
      <div>
        <Steps>
          <Step duration={260}>
            <Card style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, fontSize: 38 }}>
                🔍 Pendekatan Penelitian
              </div>
              <Approach color={yellow} name="Kuantitatif">
                Menggunakan data numerik dan statistik.
              </Approach>
              <Approach color={pink} name="Kualitatif">
                Memahami fenomena melalui data nonnumerik.
              </Approach>
              <Approach color={purple} name="Mixed Methods">
                Menggabungkan pendekatan kuantitatif dan kualitatif.
              </Approach>
            </Card>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// ---------- 11. BAB IV ----------
const MediaChip = ({ color, icon, children }: { color: string; icon: string; children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: color,
      color: onColor(color),
      border: `4px solid ${ink}`,
      borderRadius: 20,
      boxShadow: `4px 4px 0 ${ink}`,
      padding: '14px 18px',
      fontSize: 30,
      fontWeight: 800,
    }}
  >
    <span style={{ fontSize: 36 }}>{icon}</span>
    {children}
  </div>
);

const Bab4: Page = () => (
  <Frame bg={bgLilac} doodle="star" doodleColor={yellow}>
    <Title no="IV" color={yellow}>
      BAB IV — Hasil dan Pembahasan
    </Title>
    <Fungsi color={pink}>Menyajikan temuan penelitian dan menjelaskan maknanya.</Fungsi>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 820px', gap: 44 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Steps>
          <Step duration={220}>
            <Row color={orange} mark="1">Gambaran Umum Objek Penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={orange} mark="2">Hasil Penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={orange} mark="3">Analisis Data.</Row>
          </Step>
          <Step duration={220}>
            <Row color={orange} mark="4">Pembahasan.</Row>
          </Step>
        </Steps>
      </div>
      <div>
        <Steps>
          <Step duration={260}>
            <Card style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, fontSize: 38 }}>
                Media Penyajian Hasil
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <MediaChip color={yellow} icon="🗂️">Tabel</MediaChip>
                <MediaChip color={green} icon="📈">Grafik</MediaChip>
                <MediaChip color={blue} icon="🧭">Diagram</MediaChip>
                <MediaChip color={pink} icon="🔢">Statistik</MediaChip>
                <MediaChip color={purple} icon="🎤">Hasil wawancara</MediaChip>
                <MediaChip color={orange} icon="📷">Dokumentasi</MediaChip>
              </div>
            </Card>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// ---------- 12. Perbedaan ----------
const Perbedaan: Page = () => (
  <Frame bg={bgGrid} doodle="flower" doodleColor={green}>
    <Title no="⇄" color={pink}>
      Perbedaan Hasil Penelitian dan Pembahasan
    </Title>
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 110, marginTop: 16 }}>
      <Steps>
        <Step duration={260}>
          <Column color={blue} head="📊 Hasil Penelitian">
            <ListItem color={blue}>Menyajikan apa yang ditemukan.</ListItem>
            <ListItem color={blue}>Berorientasi pada data.</ListItem>
            <ListItem color={blue}>Dapat berupa tabel, grafik, atau hasil wawancara.</ListItem>
          </Column>
        </Step>
        <Step duration={260}>
          <Column color={orange} head="💬 Pembahasan">
            <ListItem color={orange}>Menjelaskan makna hasil penelitian.</ListItem>
            <ListItem color={orange}>Menginterpretasikan temuan.</ListItem>
            <ListItem color={orange}>Menghubungkan hasil dengan teori dan penelitian terdahulu.</ListItem>
            <ListItem color={orange}>Menjelaskan kemungkinan penyebab dan implikasi temuan.</ListItem>
          </Column>
        </Step>
      </Steps>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 150,
          marginLeft: -62,
          width: 124,
          height: 124,
          borderRadius: '50%',
          background: red,
          color: white,
          border,
          boxShadow: shadowSm,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--osd-font-display)',
          fontWeight: 700,
          fontSize: 50,
        }}
      >
        <span className="kic-wiggle" style={{ display: 'inline-block' }}>
          VS
        </span>
      </div>
    </div>
  </Frame>
);

// ---------- 13. BAB V ----------
const Bab5: Page = () => (
  <Frame bg={bgPeach} doodle="sparkle" doodleColor={blue}>
    <Title no="V" color={purple}>
      BAB V — Penutup
    </Title>
    <Fungsi color={yellow}>Mengakhiri penelitian dengan memberikan jawaban dan rekomendasi.</Fungsi>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 8 }}>
      <Steps>
        <Step duration={260}>
          <Column color={green} head="1. Kesimpulan ✅">
            <ListItem color={green} fontSize={32}>Menjawab rumusan masalah.</ListItem>
            <ListItem color={green} fontSize={32}>Berdasarkan hasil penelitian.</ListItem>
            <ListItem color={green} fontSize={32}>Tidak memasukkan data atau klaim baru.</ListItem>
          </Column>
        </Step>
        <Step duration={260}>
          <Column color={pink} head="2. Saran 💡">
            <ListItem color={pink} fontSize={32}>Memberikan rekomendasi berdasarkan hasil penelitian.</ListItem>
            <ListItem color={pink} fontSize={32}>
              Dapat ditujukan kepada mahasiswa, dosen, institusi, dan peneliti selanjutnya.
            </ListItem>
          </Column>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 14. Bagian Awal & Akhir ----------
const Term = ({ color, term, children }: { color: string; term: string; children: ReactNode }) => (
  <ListItem color={color}>
    <B>{term}:</B> {children}
  </ListItem>
);

const AwalAkhir: Page = () => (
  <Frame bg={bgMint} doodle="star" doodleColor={pink}>
    <Title no="📚" color={yellow}>
      Bagian Awal dan Bagian Akhir
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 600px', gap: 44, marginTop: 12 }}>
      <Steps>
        <Step duration={260}>
          <Column color={yellow} head="Bagian Awal">
            <Term color={yellow} term="Halaman judul">identitas dan judul penelitian.</Term>
            <Term color={yellow} term="Lembar pengesahan">persetujuan pihak berwenang.</Term>
            <Term color={yellow} term="Pernyataan keaslian">menjamin orisinalitas karya.</Term>
            <Term color={yellow} term="Abstrak">ringkasan keseluruhan penelitian.</Term>
            <Term color={yellow} term="Kata pengantar">pengantar dan ucapan terima kasih.</Term>
            <ListItem color={yellow}>
              <B>Daftar isi, tabel, dan gambar.</B>
            </ListItem>
          </Column>
        </Step>
        <Step duration={260}>
          <Column color={purple} head="Bagian Akhir">
            <Term color={purple} term="Daftar Pustaka">seluruh sumber yang dirujuk.</Term>
            <Term color={purple} term="Lampiran">dokumen pendukung penelitian.</Term>
          </Column>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 15. Alur Berpikir ----------
const FlowCard = ({ color, no, arrow = false, children }: { color: string; no: string; arrow?: boolean; children: ReactNode }) => (
  <div style={{ position: 'relative', height: '100%' }}>
    <Card style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Badge color={color} size={64} fontSize={32}>
        {no}
      </Badge>
      <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.4 }}>{children}</div>
    </Card>
    {arrow && (
      <div
        style={{
          position: 'absolute',
          right: -38,
          top: 40,
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: ink,
          color: white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 30,
          fontWeight: 800,
          zIndex: 2,
        }}
      >
        ➜
      </div>
    )}
  </div>
);

const Alur: Page = () => (
  <Frame bg={bgPink} doodle="flower" doodleColor={yellow}>
    <Title no="➜" color={green}>
      Alur Berpikir dalam Menyusun Karya Ilmiah
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: 270, gap: 40, marginTop: 12 }}>
      <Steps>
        <Step duration={220}>
          <FlowCard color={red} no="1" arrow>Mengidentifikasi permasalahan.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={orange} no="2" arrow>Menentukan latar belakang dan rumusan masalah.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={yellow} no="3" arrow>Mempelajari teori dan penelitian terdahulu.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={green} no="4">Menentukan metodologi penelitian.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={blue} no="5" arrow>Mengumpulkan dan menganalisis data.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={purple} no="6" arrow>Menyusun hasil dan pembahasan.</FlowCard>
        </Step>
        <Step duration={220}>
          <FlowCard color={pink} no="7">Menarik kesimpulan dan memberikan saran.</FlowCard>
        </Step>
        <Step duration={300}>
          <Card color={yellow} style={{ padding: '22px 26px', transform: 'rotate(2deg)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, fontSize: 34 }}>⭐ Prinsip utama</div>
            <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.4 }}>
              Seluruh bab harus saling berkaitan dan menjawab tujuan penelitian.
            </div>
          </Card>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 16. Kesalahan Umum ----------
const Kesalahan: Page = () => (
  <Frame bg={bgLilac} doodle="sparkle" doodleColor={red}>
    <Title no="!" color={red}>
      Kesalahan Umum dalam Penulisan Karya Ilmiah
    </Title>
    <div style={{ display: 'flex', gap: 50, alignItems: 'center' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Steps>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Menentukan judul tanpa memahami permasalahan.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Menggunakan referensi yang tidak kredibel.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Menulis berdasarkan opini tanpa bukti.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Rumusan masalah tidak sesuai dengan tujuan penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Pembahasan hanya mengulang hasil penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>Kesimpulan tidak berdasarkan hasil penelitian.</Row>
          </Step>
          <Step duration={220}>
            <Row color={red} mark="✗" fontSize={30} compact>
              Tidak mencantumkan sumber referensi atau melakukan plagiarisme.
            </Row>
          </Step>
        </Steps>
      </div>
      <div className="kic-wiggle" style={{ flex: 'none' }}>
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: yellow,
            border: `7px solid ${ink}`,
            boxShadow: shadow,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--osd-font-display)',
            fontWeight: 700,
          }}
        >
          <span style={{ fontSize: 110, lineHeight: 1 }}>⚠️</span>
          <span style={{ fontSize: 50 }}>Hindari!</span>
        </div>
      </div>
    </div>
  </Frame>
);

// ---------- 17. Kesimpulan ----------
const SumCard = ({ color, mark, children }: { color: string; mark: string; children: ReactNode }) => (
  <Card style={{ padding: '20px 26px 20px 18px', display: 'flex', alignItems: 'center', gap: 22 }}>
    <Badge color={color} size={64} fontSize={30}>
      {mark}
    </Badge>
    <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.4 }}>{children}</div>
  </Card>
);

const Kesimpulan: Page = () => (
  <Frame bg={bgGrid} doodle="star" doodleColor={green}>
    <Title no="★" color={yellow}>
      Kesimpulan Materi
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', gap: 30, marginTop: 12 }}>
      <Steps>
        <Step duration={240}>
          <SumCard color={red} mark="1">
            Karya ilmiah merupakan tulisan yang disusun berdasarkan metode dan prinsip ilmiah.
          </SumCard>
        </Step>
        <Step duration={240}>
          <SumCard color={yellow} mark="2">
            Memiliki karakteristik objektif, logis, sistematis, dan dapat dipertanggungjawabkan.
          </SumCard>
        </Step>
        <Step duration={240}>
          <SumCard color={blue} mark="3">
            Memiliki berbagai bentuk, seperti makalah, artikel ilmiah, skripsi, tesis, dan disertasi.
          </SumCard>
        </Step>
        <Step duration={240}>
          <SumCard color={green} mark="4">
            Struktur penelitian lima bab terdiri dari pendahuluan, tinjauan pustaka, metodologi, hasil dan
            pembahasan, serta penutup.
          </SumCard>
        </Step>
        <Step duration={240}>
          <SumCard color={purple} mark="5">
            Setiap bab memiliki fungsi yang saling berkaitan.
          </SumCard>
        </Step>
        <Step duration={240}>
          <SumCard color={pink} mark="6">
            Kualitas karya ilmiah ditentukan oleh ketepatan metode, kekuatan argumentasi, dan validitas bukti.
          </SumCard>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// ---------- 18. Evaluasi + Terima Kasih ----------
const Evaluasi: Page = () => (
  <Frame bg={bgSunburst} doodle="flower" doodleColor={pink}>
    <Title no="💬" color={blue}>
      Evaluasi dan Diskusi
    </Title>
    <div style={{ display: 'flex', gap: 50, alignItems: 'center', flex: 1 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Steps>
          <Step duration={240}>
            <Row color={red} mark="1" fontSize={30}>Apa perbedaan utama karya ilmiah dengan tulisan opini?</Row>
          </Step>
          <Step duration={240}>
            <Row color={orange} mark="2" fontSize={30}>Mengapa BAB II penting dalam sebuah penelitian?</Row>
          </Step>
          <Step duration={240}>
            <Row color={green} mark="3" fontSize={30}>Apa perbedaan hasil penelitian dan pembahasan?</Row>
          </Step>
          <Step duration={240}>
            <Row color={blue} mark="4" fontSize={30}>Mengapa kesimpulan harus menjawab rumusan masalah?</Row>
          </Step>
          <Step duration={240}>
            <Row color={purple} mark="5" fontSize={30}>
              Bagaimana cara memastikan sebuah karya ilmiah dapat dipertanggungjawabkan?
            </Row>
          </Step>
        </Steps>
      </div>
      <div className="kic-pop-3" style={{ flex: 'none' }}>
        <div className="kic-wiggle">
          <div
            style={{
              width: 440,
              background: red,
              color: white,
              border: `7px solid ${ink}`,
              borderRadius: 40,
              boxShadow: `14px 14px 0 ${ink}`,
              padding: '40px 30px',
              textAlign: 'center',
              fontFamily: 'var(--osd-font-display)',
              fontWeight: 700,
              fontSize: 88,
              lineHeight: 1.05,
              transform: 'rotate(3deg)',
            }}
          >
            Terima Kasih!
            <div style={{ fontSize: 70, marginTop: 10 }}>🎉</div>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: 'Karya Ilmiah (Ceria)',
  createdAt: '2026-11-30T12:29:34.704Z',
};

export default [
  Cover,
  Pengertian,
  Unsur,
  Tujuan,
  Ciri,
  Jenis,
  Sistematika,
  Bab1,
  Bab2,
  Bab3,
  Bab4,
  Perbedaan,
  Bab5,
  AwalAkhir,
  Alur,
  Kesalahan,
  Kesimpulan,
  Evaluasi,
] satisfies Page[];
