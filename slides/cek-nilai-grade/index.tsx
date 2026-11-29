import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import bgCode from './assets/bg-code.svg';
import bgCover from './assets/bg-cover.svg';
import bgFlow from './assets/bg-flow.svg';
import bgGrid from './assets/bg-grid.svg';
import shotA from './assets/1.png';
import shotB from './assets/2.png';
import shotC from './assets/3.png';
import shotD from './assets/4.png';
import shotE from './assets/5.png';
import shotInvalid from './assets/6.png';

export const design: DesignSystem = {
  palette: { bg: '#f6f3ec', text: '#17233b', accent: '#2f6db5' },
  fonts: {
    display: '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
    body: '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
  },
  typeScale: { hero: 130, body: 32 },
  radius: 18,
};

/* ---------- Tokens outside the DesignSystem shape ---------- */

const mono = 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", monospace';
const ink = '#17233b';
const muted = '#52607a';
const line = '#ddd6c6';
const navy = '#14203a';
const yellow = '#f2b705';
const green = '#1e9e6a';
const red = '#d4443b';
const gA = '#1e9e6a';
const gB = '#2f6db5';
const gC = '#7b5cd6';
const gD = '#d98a00';
const gE = '#d4443b';
const shadow = '0 10px 28px rgba(23, 35, 59, 0.08)';

const fill = { width: '100%', height: '100%' } as const;

const card: CSSProperties = {
  background: '#ffffff',
  border: `1px solid ${line}`,
  borderRadius: 'var(--osd-radius)',
  boxShadow: shadow,
  boxSizing: 'border-box',
};

const bgLayer = (src: string): CSSProperties => ({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  backgroundImage: `url(${src})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
});

const syn = {
  comment: '#7f8db0',
  string: '#f5c76a',
  keyword: '#7fb2ff',
  builtin: '#c9a7ff',
  number: '#8ee0b5',
};

/* ---------- Code highlighting ---------- */

const tokenRe =
  /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|\b(BEGIN|END|INPUT|DISPLAY|IF|THEN|ELSE|STOP|if|elif|else|raise)\b|\b(input|float|print|Exception)\b|\b(\d+(?:\.\d+)?)\b/g;

const highlight = (code: string): ReactNode[] => {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(tokenRe)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const color = m[1]
      ? syn.comment
      : m[2]
        ? syn.string
        : m[3]
          ? syn.keyword
          : m[4]
            ? syn.builtin
            : syn.number;
    out.push(
      <span key={i} style={{ color }}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
};

const CodeCard = ({
  title,
  code,
  size,
  width,
}: {
  title: string;
  code: string;
  size: number;
  width: number | string;
}) => (
  <div
    style={{
      width,
      background: navy,
      borderRadius: 'var(--osd-radius)',
      boxShadow: shadow,
      overflow: 'hidden',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '16px 28px',
        background: 'rgba(255,255,255,0.06)',
        fontFamily: mono,
        fontSize: 22,
        color: syn.comment,
      }}
    >
      <span style={{ width: 14, height: 14, borderRadius: 7, background: '#ff6b6b' }} />
      <span style={{ width: 14, height: 14, borderRadius: 7, background: yellow }} />
      <span style={{ width: 14, height: 14, borderRadius: 7, background: '#4cd18a' }} />
      <span style={{ marginLeft: 14 }}>{title}</span>
    </div>
    <pre
      style={{
        margin: 0,
        padding: '24px 28px 28px',
        fontFamily: mono,
        fontSize: size,
        lineHeight: 1.5,
        color: '#e8edf8',
        whiteSpace: 'pre',
      }}
    >
      {highlight(code)}
    </pre>
  </div>
);

/* ---------- Shared building blocks ---------- */

const K = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      fontFamily: mono,
      fontSize: '0.86em',
      background: 'rgba(47,109,181,0.12)',
      color: 'var(--osd-accent)',
      padding: '2px 10px',
      borderRadius: 8,
      fontWeight: 600,
    }}
  >
    {children}
  </span>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 100,
        right: 100,
        bottom: 30,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 22,
        color: muted,
        letterSpacing: '0.04em',
      }}
    >
      <span>Konversi Nilai Akhir → Grade</span>
      <span style={{ fontFamily: mono }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Frame = ({
  no,
  label,
  title,
  bg = bgGrid,
  children,
}: {
  no: string;
  label: string;
  title: string;
  bg?: string;
  children: ReactNode;
}) => (
  <div
    style={{
      ...fill,
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
    }}
  >
    <div style={bgLayer(bg)} />
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 14,
        background: 'var(--osd-accent)',
      }}
    />
    <div style={{ position: 'relative', padding: '64px 100px 0 100px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 24,
          lineHeight: '30px',
          letterSpacing: '0.16em',
          color: 'var(--osd-accent)',
          fontWeight: 700,
        }}
      >
        <span style={{ fontFamily: mono }}>{no}</span>
        <span style={{ width: 40, height: 3, background: yellow }} />
        <span>{label}</span>
      </div>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 68,
          lineHeight: 1.1,
          fontWeight: 800,
          margin: '10px 0 0',
        }}
      >
        {title}
      </h2>
      <div style={{ marginTop: 36 }}>{children}</div>
    </div>
    <Footer />
  </div>
);

const NumBadge = ({ n, color = 'var(--osd-accent)' }: { n: string; color?: string }) => (
  <div
    style={{
      flex: 'none',
      width: 56,
      height: 56,
      borderRadius: 28,
      background: color,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: mono,
      fontSize: 28,
      fontWeight: 700,
    }}
  >
    {n}
  </div>
);

/* ---------- Page 1: Cover ---------- */

const LadderRow = ({ grade, range, color }: { grade: string; range: string; color: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      height: 92,
      padding: '0 32px',
      background: '#fff',
      borderRadius: 16,
      borderLeft: `12px solid ${color}`,
      boxShadow: shadow,
      boxSizing: 'border-box',
    }}
  >
    <span style={{ fontSize: 60, fontWeight: 900, color, width: 56 }}>{grade}</span>
    <span style={{ fontFamily: mono, fontSize: 34, color: ink }}>{range}</span>
  </div>
);

const Cover: Page = () => (
  <div
    style={{
      ...fill,
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 120px',
      boxSizing: 'border-box',
    }}
  >
    <div style={bgLayer(bgCover)} />
    <div
      style={{
        position: 'absolute',
        right: -260,
        top: -260,
        width: 760,
        height: 760,
        borderRadius: 380,
        background: 'rgba(242,183,5,0.16)',
      }}
    />
    <div style={{ position: 'relative', width: 1040 }}>
      <div
        style={{
          fontSize: 26,
          letterSpacing: '0.2em',
          fontWeight: 700,
          color: 'var(--osd-accent)',
        }}
      >
        PEMROGRAMAN PYTHON · PERCABANGAN
      </div>
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          lineHeight: 1.05,
          fontWeight: 900,
          margin: '28px 0 36px',
        }}
      >
        Konversi
        <br />
        Nilai Akhir
        <br />
        Menjadi <span style={{ color: 'var(--osd-accent)' }}>Grade</span>
      </h1>
      <p style={{ fontSize: 36, lineHeight: 1.5, color: muted, margin: 0, maxWidth: 900 }}>
        Input nama &amp; nilai akhir, lalu tentukan grade dengan <K>if</K> · <K>elif</K> ·{' '}
        <K>else</K>
      </p>
    </div>
    <div style={{ position: 'relative', width: 560, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <LadderRow grade="A" range="85 – 100" color={gA} />
      <LadderRow grade="B" range="75 – <85" color={gB} />
      <LadderRow grade="C" range="65 – <75" color={gC} />
      <LadderRow grade="D" range="50 – <65" color={gD} />
      <LadderRow grade="E" range="0 – <50" color={gE} />
    </div>
  </div>
);

/* ---------- Page 2: Analisa masalah ---------- */

const GoalCard = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ ...card, display: 'flex', alignItems: 'center', gap: 28, padding: '28px 32px' }}>
    <NumBadge n={n} />
    <div style={{ fontSize: 31, lineHeight: 1.4 }}>{children}</div>
  </div>
);

const Analisa: Page = () => (
  <Frame no="01" label="ANALISA MASALAH" title="Deskripsi Masalah">
    <div style={{ display: 'flex', gap: 60, alignItems: 'stretch' }}>
      <div
        style={{
          ...card,
          width: 840,
          padding: '40px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: 'var(--osd-accent)',
              marginBottom: 20,
            }}
          >
            DESKRIPSI MASALAH
          </div>
          <p style={{ fontSize: 34, lineHeight: 1.55, margin: 0 }}>
            Membuat program Python yang dapat menerima nama mahasiswa dan nilai akhir, kemudian
            mengonversi nilai tersebut menjadi grade berdasarkan rentang nilai yang telah
            ditentukan.
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '22px 28px',
            background: navy,
            borderRadius: 14,
            color: '#fff',
            fontFamily: mono,
            fontSize: 32,
          }}
        >
          <span style={{ color: syn.number }}>85</span>
          <span style={{ color: syn.comment }}>→</span>
          <span style={{ color: yellow, fontWeight: 800 }}>Grade A</span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: 'var(--osd-accent)',
          }}
        >
          TUJUAN PROGRAM
        </div>
        <GoalCard n="1">Menerima input nama mahasiswa.</GoalCard>
        <GoalCard n="2">Menerima input nilai akhir dalam bentuk angka.</GoalCard>
        <GoalCard n="3">Menentukan grade berdasarkan nilai akhir.</GoalCard>
        <GoalCard n="4">Menampilkan nama, nilai akhir, dan grade mahasiswa.</GoalCard>
      </div>
    </div>
  </Frame>
);

/* ---------- Page 3: Ketentuan ---------- */

const GradeRow = ({
  range,
  grade,
  color,
  dashed,
}: {
  range: string;
  grade: string;
  color: string;
  dashed?: boolean;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '1fr 70px 300px',
      alignItems: 'center',
      height: 92,
      padding: '0 44px',
      borderTop: `${dashed ? '2px dashed' : '1px solid'} ${dashed ? color : line}`,
      boxSizing: 'border-box',
    }}
  >
    <span style={{ fontFamily: mono, fontSize: 42, fontWeight: 600 }}>{range}</span>
    <span style={{ fontSize: 40, color: muted }}>→</span>
    <span>
      <span
        style={{
          display: 'inline-block',
          minWidth: 72,
          padding: '6px 22px',
          borderRadius: 14,
          background: color,
          color: '#fff',
          fontSize: dashed ? 30 : 44,
          fontWeight: 800,
          textAlign: 'center',
          lineHeight: 1.2,
        }}
      >
        {grade}
      </span>
    </span>
  </div>
);

const Ketentuan: Page = () => (
  <Frame no="01" label="ANALISA MASALAH" title="Ketentuan Konversi Grade">
    <div style={{ display: 'flex', gap: 60, alignItems: 'flex-start' }}>
      <div style={{ ...card, width: 1130, overflow: 'hidden' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 70px 300px',
            alignItems: 'center',
            height: 64,
            padding: '0 44px',
            background: navy,
            color: '#fff',
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '0.12em',
          }}
        >
          <span>RENTANG NILAI</span>
          <span />
          <span>GRADE</span>
        </div>
        <GradeRow range="85 – 100" grade="A" color={gA} />
        <GradeRow range="75 – <85" grade="B" color={gB} />
        <GradeRow range="65 – <75" grade="C" color={gC} />
        <GradeRow range="50 – <65" grade="D" color={gD} />
        <GradeRow range="0 – <50" grade="E" color={gE} />
        <GradeRow range="<0" grade="Tidak Valid" color={ink} dashed />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ ...card, padding: '32px 36px' }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--osd-accent)' }}>
            BATAS BAWAH
          </div>
          <p style={{ fontSize: 30, lineHeight: 1.5, margin: '14px 0 0' }}>
            Nilai pas di batas masuk ke grade yang lebih tinggi: <K>85</K> → A, <K>75</K> → B.
          </p>
        </div>
        <div style={{ ...card, padding: '32px 36px', borderTop: `8px solid ${red}` }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.16em', color: red }}>
            NILAI NEGATIF
          </div>
          <p style={{ fontSize: 30, lineHeight: 1.5, margin: '14px 0 0' }}>
            Dianggap tidak valid. Program berhenti dan menampilkan pesan kesalahan.
          </p>
        </div>
      </div>
    </div>
  </Frame>
);

/* ---------- Page 4: IPO ---------- */

const IpoVar = ({ name, desc, type }: { name: string; desc: string; type: string }) => (
  <div style={{ padding: '18px 22px', background: '#f1f5fb', borderRadius: 14 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontFamily: mono, fontSize: 32, fontWeight: 700, color: 'var(--osd-accent)' }}>
        {name}
      </span>
      <span
        style={{
          fontFamily: mono,
          fontSize: 22,
          padding: '4px 14px',
          borderRadius: 999,
          background: navy,
          color: '#fff',
        }}
      >
        {type}
      </span>
    </div>
    <div style={{ fontSize: 28, marginTop: 8, color: muted }}>{desc}</div>
  </div>
);

const IpoBullet = ({ color, children }: { color: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
    <span
      style={{
        flex: 'none',
        width: 16,
        height: 16,
        borderRadius: 8,
        background: color,
        marginTop: 14,
      }}
    />
    <span style={{ fontSize: 29, lineHeight: 1.45 }}>{children}</span>
  </div>
);

const IpoCard = ({
  width,
  tag,
  title,
  color,
  children,
}: {
  width: number;
  tag: string;
  title: string;
  color: string;
  children: ReactNode;
}) => (
  <div style={{ ...card, width, height: 560, overflow: 'hidden', flex: 'none' }}>
    <div style={{ height: 110, background: color, color: '#fff', padding: '16px 34px', boxSizing: 'border-box' }}>
      <div style={{ fontFamily: mono, fontSize: 22, letterSpacing: '0.2em', opacity: 0.85 }}>{tag}</div>
      <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
    </div>
    <div style={{ padding: '30px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {children}
    </div>
  </div>
);

const FlowArrow = () => (
  <svg width="60" height="40" viewBox="0 0 60 40" style={{ flex: 'none' }}>
    <path d="M4 20 H46" stroke={ink} strokeWidth="4" strokeLinecap="round" />
    <path d="M38 8 L54 20 L38 32" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Ipo: Page = () => (
  <Frame no="02" label="INPUT · PROCESS · OUTPUT" title="Diagram IPO" bg={bgFlow}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <IpoCard width={470} tag="01" title="Input" color={gB}>
        <IpoVar name="nama" desc="Nama mahasiswa" type="String" />
        <IpoVar name="nilai_akhir" desc="Nilai akhir mahasiswa" type="Float" />
      </IpoCard>
      <FlowArrow />
      <IpoCard width={640} tag="02" title="Process" color={gD}>
        <IpoBullet color={gD}>Membandingkan nilai akhir dengan rentang nilai yang ditentukan.</IpoBullet>
        <IpoBullet color={gD}>
          Menentukan grade dengan percabangan <K>if</K>, <K>elif</K>, dan <K>else</K>.
        </IpoBullet>
        <IpoBullet color={gD}>Menghasilkan grade sesuai kondisi nilai.</IpoBullet>
      </IpoCard>
      <FlowArrow />
      <IpoCard width={470} tag="03" title="Output" color={green}>
        <IpoBullet color={green}>Nama mahasiswa.</IpoBullet>
        <IpoBullet color={green}>Nilai akhir mahasiswa.</IpoBullet>
        <IpoBullet color={green}>Grade mahasiswa.</IpoBullet>
      </IpoCard>
    </div>
  </Frame>
);

/* ---------- Page 5: Pseudocode ---------- */

const pseudoLeft = String.raw`BEGIN

    INPUT nama
    INPUT nilai_akhir

    IF nilai_akhir >= 85 THEN
        letter_grade = "A"
    ELSE IF nilai_akhir >= 75 THEN
        letter_grade = "B"
    ELSE IF nilai_akhir >= 65 THEN
        letter_grade = "C"
    ELSE IF nilai_akhir >= 50 THEN
        letter_grade = "D"`;

const pseudoRight = String.raw`    ELSE IF nilai_akhir >= 0 THEN
        letter_grade = "E"
    ELSE
        DISPLAY "Nilai Tidak Valid!"
        STOP
    END IF

    DISPLAY nama
    DISPLAY nilai_akhir
    DISPLAY letter_grade

END`;

const Pseudocode: Page = () => (
  <Frame no="03" label="PSEUDOCODE" title="Pseudocode" bg={bgCode}>
    <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
      <CodeCard title="pseudocode · bagian 1" code={pseudoLeft} size={30} width={820} />
      <CodeCard title="pseudocode · bagian 2" code={pseudoRight} size={30} width={860} />
    </div>
  </Frame>
);

/* ---------- Page 6: Flowchart (SVG) ---------- */

const Txt = ({
  x,
  y,
  lines,
  size = 22,
  weight = 600,
  color = ink,
  family,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  lines: string[];
  size?: number;
  weight?: number;
  color?: string;
  family?: string;
  anchor?: 'start' | 'middle' | 'end';
}) => {
  const lh = size * 1.2;
  const start = y - ((lines.length - 1) * lh) / 2;
  return (
    <text
      x={x}
      y={start}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fontWeight={weight}
      fill={color}
      style={{ fontFamily: family ?? 'var(--osd-font-body)' }}
    >
      {lines.map((l, i) => (
        <tspan key={l} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  );
};

const Terminator = ({ x, y, w = 170, h = 56, label }: { x: number; y: number; w?: number; h?: number; label: string }) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={navy} />
    <Txt x={x} y={y} lines={[label]} color="#fff" size={24} weight={700} />
  </g>
);

const IoShape = ({ x, y, w, h, lines }: { x: number; y: number; w: number; h: number; lines: string[] }) => {
  const s = 16;
  const pts = `${x - w / 2 + s},${y - h / 2} ${x + w / 2 + s},${y - h / 2} ${x + w / 2 - s},${y + h / 2} ${x - w / 2 - s},${y + h / 2}`;
  return (
    <g>
      <polygon points={pts} fill="#e4eefb" stroke={gB} strokeWidth={2.5} strokeLinejoin="round" />
      <Txt x={x} y={y} lines={lines} />
    </g>
  );
};

const ProcShape = ({
  x,
  y,
  w,
  h,
  lines,
  color,
  mono: useMono,
  size = 22,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  color: string;
  mono?: boolean;
  size?: number;
}) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="#fff" stroke={color} strokeWidth={3} />
    <Txt x={x} y={y} lines={lines} color={color} family={useMono ? mono : undefined} size={size} weight={700} />
  </g>
);

const Decision = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <g>
    <polygon
      points={`${x},${y - 60} ${x + 85},${y} ${x},${y + 60} ${x - 85},${y}`}
      fill="#fff4cc"
      stroke="#d9a400"
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <Txt x={x} y={y} lines={['nilai', label]} size={22} />
  </g>
);

const Edge = ({ d, arrow = true }: { d: string; arrow?: boolean }) => (
  <path
    d={d}
    fill="none"
    stroke={ink}
    strokeWidth={2.5}
    strokeLinejoin="round"
    strokeLinecap="round"
    markerEnd={arrow ? 'url(#fc-arrow)' : undefined}
  />
);

const Flowchart: Page = () => (
  <Frame no="04" label="FLOWCHART" title="Flowchart Program" bg={bgFlow}>
    <svg width="1720" height="690" viewBox="0 0 1720 690" style={{ display: 'block' }}>
      <defs>
        <marker id="fc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={ink} />
        </marker>
      </defs>

      {/* Edges */}
      <Edge d="M110 68 V100" />
      <Edge d="M110 160 V190" />
      <Edge d="M194 220 H265" />

      <Edge d="M435 220 H515" />
      <Edge d="M685 220 H765" />
      <Edge d="M935 220 H1015" />
      <Edge d="M1185 220 H1265" />
      <Edge d="M1435 220 H1510" />

      <Edge d="M350 280 V348" />
      <Edge d="M600 280 V348" />
      <Edge d="M850 280 V348" />
      <Edge d="M1100 280 V348" />
      <Edge d="M1350 280 V348" />

      <Edge d="M350 410 V455" arrow={false} />
      <Edge d="M600 410 V455" arrow={false} />
      <Edge d="M850 410 V455" arrow={false} />
      <Edge d="M1100 410 V455" arrow={false} />
      <Edge d="M1350 410 V455" arrow={false} />
      <Edge d="M350 455 H1350" arrow={false} />
      <Edge d="M850 455 V507" />
      <Edge d="M850 581 V621" />
      <Edge d="M1600 275 V650 H937" />

      {/* Nodes */}
      <Terminator x={110} y={40} label="Mulai" />
      <IoShape x={110} y={130} w={168} h={60} lines={['Input nama']} />
      <IoShape x={110} y={220} w={168} h={60} lines={['Input nilai']} />

      <Decision x={350} y={220} label="≥ 85 ?" />
      <Decision x={600} y={220} label="≥ 75 ?" />
      <Decision x={850} y={220} label="≥ 65 ?" />
      <Decision x={1100} y={220} label="≥ 50 ?" />
      <Decision x={1350} y={220} label="≥ 0 ?" />

      <ProcShape x={350} y={380} w={170} h={60} lines={['grade = "A"']} color={gA} mono />
      <ProcShape x={600} y={380} w={170} h={60} lines={['grade = "B"']} color={gB} mono />
      <ProcShape x={850} y={380} w={170} h={60} lines={['grade = "C"']} color={gC} mono />
      <ProcShape x={1100} y={380} w={170} h={60} lines={['grade = "D"']} color={gD} mono />
      <ProcShape x={1350} y={380} w={170} h={60} lines={['grade = "E"']} color={gE} mono />

      <ProcShape
        x={1600}
        y={220}
        w={180}
        h={110}
        lines={['Tampilkan', '"Nilai Tidak', 'Valid!"']}
        color={red}
        size={21}
      />

      <IoShape x={850} y={544} w={360} h={74} lines={['Tampilkan nama,', 'nilai akhir & grade']} />
      <Terminator x={850} y={650} label="Selesai" />

      {/* Labels */}
      <Txt x={475} y={200} lines={['Tidak']} size={20} color={muted} />
      <Txt x={725} y={200} lines={['Tidak']} size={20} color={muted} />
      <Txt x={975} y={200} lines={['Tidak']} size={20} color={muted} />
      <Txt x={1225} y={200} lines={['Tidak']} size={20} color={muted} />
      <Txt x={1472} y={200} lines={['Tidak']} size={20} color={red} />

      <Txt x={362} y={318} lines={['Ya']} size={20} color={green} anchor="start" />
      <Txt x={612} y={318} lines={['Ya']} size={20} color={green} anchor="start" />
      <Txt x={862} y={318} lines={['Ya']} size={20} color={green} anchor="start" />
      <Txt x={1112} y={318} lines={['Ya']} size={20} color={green} anchor="start" />
      <Txt x={1362} y={318} lines={['Ya']} size={20} color={green} anchor="start" />

      <Txt x={1614} y={470} lines={['program berhenti']} size={20} color={muted} anchor="start" />
    </svg>
  </Frame>
);

/* ---------- Page 7: Alur flowchart ---------- */

const StepRow = ({ n, children, color }: { n: string; children: ReactNode; color: string }) => (
  <div style={{ ...card, display: 'flex', alignItems: 'center', gap: 28, height: 84, padding: '0 32px' }}>
    <NumBadge n={n} color={color} />
    <span style={{ fontSize: 33 }}>{children}</span>
  </div>
);

const AlurFlowchart: Page = () => (
  <Frame no="04" label="FLOWCHART" title="Alur Kerja Program" bg={bgFlow}>
    <div style={{ display: 'flex', gap: 60, alignItems: 'flex-start' }}>
      <div style={{ width: 1100, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <StepRow n="1" color={navy}>Memulai program.</StepRow>
        <StepRow n="2" color={gB}>Memasukkan nama mahasiswa.</StepRow>
        <StepRow n="3" color={gB}>Memasukkan nilai akhir.</StepRow>
        <StepRow n="4" color={gD}>Memeriksa nilai berdasarkan kondisi percabangan.</StepRow>
        <StepRow n="5" color={gD}>Menentukan grade atau menampilkan pesan nilai tidak valid.</StepRow>
        <StepRow n="6" color={green}>Menampilkan hasil.</StepRow>
        <StepRow n="7" color={navy}>Mengakhiri program.</StepRow>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ ...card, padding: '32px 36px', borderTop: `8px solid ${green}` }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.16em', color: green }}>
            NILAI VALID
          </div>
          <p style={{ fontSize: 30, lineHeight: 1.5, margin: '14px 0 0' }}>
            Grade A–E ditentukan, lalu nama, nilai akhir, dan grade ditampilkan.
          </p>
        </div>
        <div style={{ ...card, padding: '32px 36px', borderTop: `8px solid ${red}` }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.16em', color: red }}>
            NILAI TIDAK VALID
          </div>
          <p style={{ fontSize: 30, lineHeight: 1.5, margin: '14px 0 0' }}>
            Pesan kesalahan muncul dan program langsung berhenti.
          </p>
        </div>
      </div>
    </div>
  </Frame>
);

/* ---------- Page 8: Source code ---------- */

const srcInput = String.raw`# Input nama dan nilai akhir
nama = input('Masukkan nama: ')
nilai_akhir = float(input('Masukkan Nilai Akhir: '))`;

const srcConvert = String.raw`# Konversi nilai ke huruf
if nilai_akhir >= 85:
    letter_grade = 'A'
elif nilai_akhir >= 75:
    letter_grade = 'B'
elif nilai_akhir >= 65:
    letter_grade = 'C'
elif nilai_akhir >= 50:
    letter_grade = 'D'
elif nilai_akhir >= 0:
    letter_grade = 'E'
else:
    raise Exception('Nilai Tidak Valid!')`;

const srcOutput = String.raw`# Print output
print('\nNama:', nama)
print('Nilai Akhir:', nilai_akhir)
print('Grade:', letter_grade)`;

const SourceCode: Page = () => (
  <Frame no="05" label="SOURCE CODE" title="Source Code Python" bg={bgCode}>
    <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <CodeCard title="nilai_ke_grade.py · input" code={srcInput} size={26} width={900} />
        <CodeCard title="nilai_ke_grade.py · output" code={srcOutput} size={26} width={900} />
      </div>
      <CodeCard title="nilai_ke_grade.py · konversi" code={srcConvert} size={26} width={780} />
    </div>
  </Frame>
);

/* ---------- Page 9: Skenario pengujian ---------- */

const TestRow = ({
  no,
  nama,
  nilai,
  hasil,
  color,
}: {
  no: string;
  nama: string;
  nilai: string;
  hasil: string;
  color: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '120px 1fr 300px 520px',
      alignItems: 'center',
      height: 84,
      padding: '0 44px',
      borderTop: `1px solid ${line}`,
      fontSize: 34,
      boxSizing: 'border-box',
    }}
  >
    <span style={{ fontFamily: mono, color: muted }}>{no}</span>
    <span style={{ fontWeight: 600 }}>{nama}</span>
    <span style={{ fontFamily: mono, textAlign: 'right', paddingRight: 60 }}>{nilai}</span>
    <span>
      <span
        style={{
          display: 'inline-block',
          padding: '4px 22px',
          borderRadius: 12,
          background: color,
          color: '#fff',
          fontWeight: 800,
          fontSize: 32,
        }}
      >
        {hasil}
      </span>
    </span>
  </div>
);

const Skenario: Page = () => (
  <Frame no="06" label="PENGUJIAN" title="Skenario Pengujian" bg={bgCode}>
    <p style={{ fontSize: 32, lineHeight: 1.5, color: muted, margin: '0 0 28px', maxWidth: 1500 }}>
      Beberapa nilai berbeda dimasukkan untuk memastikan grade sesuai ketentuan.
    </p>
    <div style={{ ...card, overflow: 'hidden' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '120px 1fr 300px 520px',
          alignItems: 'center',
          height: 64,
          padding: '0 44px',
          background: navy,
          color: '#fff',
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '0.12em',
        }}
      >
        <span>NO.</span>
        <span>NAMA</span>
        <span style={{ textAlign: 'right', paddingRight: 60 }}>NILAI AKHIR</span>
        <span>HASIL YANG DIHARAPKAN</span>
      </div>
      <TestRow no="1" nama="Andi" nilai="90" hasil="A" color={gA} />
      <TestRow no="2" nama="Budi" nilai="80" hasil="B" color={gB} />
      <TestRow no="3" nama="Citra" nilai="70" hasil="C" color={gC} />
      <TestRow no="4" nama="Deni" nilai="60" hasil="D" color={gD} />
      <TestRow no="5" nama="Eka" nilai="40" hasil="E" color={gE} />
      <TestRow no="6" nama="Fajar" nilai="-5" hasil="Nilai Tidak Valid!" color={ink} />
    </div>
  </Frame>
);

/* ---------- Pages 10–11: Dokumentasi pengujian ---------- */

const Shot = ({
  src,
  nilai,
  grade,
  color,
  small,
}: {
  src: string;
  nilai: string;
  grade: string;
  color: string;
  small?: boolean;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
    <img
      src={src}
      alt={`Hasil eksekusi nilai ${nilai}`}
      style={{
        width: 1480,
        display: 'block',
        borderRadius: 14,
        boxShadow: shadow,
        flex: 'none',
      }}
    />
    <div
      style={{
        flex: 1,
        height: 130,
        borderRadius: 16,
        background: color,
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        padding: '0 8px',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: small ? 30 : 64, fontWeight: 900, lineHeight: 1.1 }}>{grade}</div>
      <div style={{ fontFamily: mono, fontSize: 22, opacity: 0.9, marginTop: 4 }}>nilai {nilai}</div>
    </div>
  </div>
);

const HasilSatu: Page = () => (
  <Frame no="06" label="PENGUJIAN" title="Hasil Eksekusi · Grade A–C" bg={bgCode}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
      <Shot src={shotA} nilai="85" grade="A" color={gA} />
      <Shot src={shotB} nilai="80" grade="B" color={gB} />
      <Shot src={shotC} nilai="68" grade="C" color={gC} />
    </div>
  </Frame>
);

const HasilDua: Page = () => (
  <Frame no="06" label="PENGUJIAN" title="Hasil Eksekusi · Grade D, E & Tidak Valid" bg={bgCode}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
      <Shot src={shotD} nilai="50.5" grade="D" color={gD} />
      <Shot src={shotE} nilai="49.9" grade="E" color={gE} />
      <Shot src={shotInvalid} nilai="-1" grade="Tidak Valid" color={ink} small />
    </div>
  </Frame>
);

/* ---------- Page 12: Kesimpulan ---------- */

const Point = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ ...card, display: 'flex', alignItems: 'center', gap: 26, padding: '20px 32px' }}>
    <NumBadge n={n} color={green} />
    <div style={{ fontSize: 30, lineHeight: 1.4 }}>{children}</div>
  </div>
);

const Kesimpulan: Page = () => (
  <Frame no="07" label="KESIMPULAN" title="Kesimpulan">
    <div style={{ display: 'flex', gap: 48, alignItems: 'stretch' }}>
      <div
        style={{
          width: 560,
          flex: 'none',
          background: navy,
          color: '#fff',
          borderRadius: 'var(--osd-radius)',
          padding: '44px 44px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          boxShadow: shadow,
        }}
      >
        <div style={{ fontSize: 96, lineHeight: 0.7, color: yellow, fontWeight: 900, marginBottom: 24 }}>“</div>
        <p style={{ fontSize: 38, lineHeight: 1.45, margin: 0 }}>
          Program dapat digunakan untuk mengonversi nilai akhir mahasiswa menjadi grade secara
          otomatis.
        </p>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Point n="1">Program berhasil menerima input nama dan nilai akhir mahasiswa.</Point>
        <Point n="2">
          Percabangan <K>if</K>, <K>elif</K>, dan <K>else</K> menentukan grade sesuai rentang nilai.
        </Point>
        <Point n="3">Program menghasilkan grade A, B, C, D, dan E sesuai ketentuan.</Point>
        <Point n="4">Nilai negatif terdeteksi dan menampilkan pesan kesalahan.</Point>
        <Point n="5">
          Konsep dasar Python diterapkan: input, tipe data, operasi perbandingan, percabangan, dan
          output.
        </Point>
      </div>
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: 'Program Konversi Nilai Akhir Menjadi Grade',
  createdAt: '2026-11-05T09:00:00Z',
};

export default [
  Cover,
  Analisa,
  Ketentuan,
  Ipo,
  Pseudocode,
  Flowchart,
  AlurFlowchart,
  SourceCode,
  Skenario,
  HasilSatu,
  HasilDua,
  Kesimpulan,
] satisfies Page[];
