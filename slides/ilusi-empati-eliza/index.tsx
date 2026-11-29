import type { CSSProperties, ReactNode } from 'react';
import {
  Step,
  Steps,
  useSlidePageNumber,
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
} from '@open-slide/core';

import bg01 from './assets/slide-01-bg.svg';
import bg02 from './assets/slide-02-bg.svg';
import bg03 from './assets/slide-03-bg.svg';
import bg04 from './assets/slide-04-bg.svg';
import bg05 from './assets/slide-05-bg.svg';
import bg06 from './assets/slide-06-bg.svg';
import bg07 from './assets/slide-07-bg.svg';
import bg08 from './assets/slide-08-bg.svg';
import bg09 from './assets/slide-09-bg.svg';
import bg10 from './assets/slide-10-bg.svg';

// Fraunces captures 1966 print-cartoon headline warmth; Plus Jakarta Sans keeps Indonesian body copy legible at distance.
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800;9..144,900&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap';
const FONT_LINK_ID = 'osd-webfont-ilusi-empati-eliza';
if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;
}

// 1966 cel palette: butter cream base (#FFF6D6), deep plum ink (#231942, 15.05:1), retro cyan (#00BBF9), tangerine (#FF8524).
export const design: DesignSystem = {
  palette: { bg: '#FFF6D6', text: '#231942', accent: '#00BBF9' },
  fonts: {
    display: '"Fraunces", Georgia, serif',
    body: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  typeScale: { hero: 108, body: 32 },
  radius: 18,
};

const INK = '#231942';
const IVORY = '#FFFDF7';
const MUSTARD = '#FFE484';
const TANGERINE = '#FF8524';
const SUBTEXT = '#4A3B6B';

// Solid offset ink shadow grounds elevated cel panels without blurry floating glow (R-12).
const CEL_BORDER = `3.5px solid ${INK}`;
const CEL_SHADOW = `6px 6px 0px ${INK}`;
const CEL_SHADOW_LG = `8px 8px 0px ${INK}`;

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

// Single motion DNA across all 10 slides: 260ms hold-then-rise under 12px ceiling (R-19).
export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const SlideFooter = ({ chapter }: { chapter: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <footer
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 'auto',
        paddingTop: 20,
      }}
    >
      <span
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: SUBTEXT,
        }}
      >
        {chapter}
      </span>
      <span
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: 'var(--osd-text)',
          background: IVORY,
          border: `2.5px solid ${INK}`,
          borderRadius: 8,
          padding: '4px 14px',
          boxShadow: `3px 3px 0px ${INK}`,
        }}
      >
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </footer>
  );
};

const SlideShell = ({
  bg,
  chapter,
  eager = false,
  hideFooter = false,
  children,
}: {
  bg: string;
  chapter: string;
  eager?: boolean;
  hideFooter?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      boxSizing: 'border-box',
    }}
  >
    <img
      src={bg}
      alt=""
      width={1920}
      height={1080}
      fetchPriority={eager ? 'high' : 'auto'}
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        objectFit: 'cover',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: '92px 120px 72px 120px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
      {!hideFooter && <SlideFooter chapter={chapter} />}
    </div>
  </div>
);

const PageHeading = ({
  title,
  kicker,
  maxWidth = 1360,
}: {
  title: string;
  kicker?: string;
  maxWidth?: number;
}) => (
  <header style={{ marginBottom: 34, maxWidth }}>
    {kicker && (
      <div
        style={{
          fontSize: 24,
          fontWeight: 800,
          color: SUBTEXT,
          marginBottom: 8,
        }}
      >
        {kicker}
      </div>
    )}
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 60,
        fontWeight: 900,
        lineHeight: 1.12,
        margin: 0,
        color: 'var(--osd-text)',
      }}
    >
      {title}
    </h2>
  </header>
);

const StampNumber = ({
  num,
  fill = 'var(--osd-accent)',
}: {
  num: string;
  fill?: string;
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 52,
      height: 52,
      padding: '0 12px',
      background: fill,
      color: INK,
      border: `3px solid ${INK}`,
      borderRadius: 10,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 28,
      fontWeight: 900,
      flexShrink: 0,
    }}
  >
    {num}
  </span>
);

const TriggerRow = ({
  num,
  title,
  term,
  body,
  surface,
  badgeFill,
}: {
  num: string;
  title: string;
  term: string;
  body: string;
  surface: string;
  badgeFill: string;
}) => (
  <div
    style={{
      background: surface,
      border: CEL_BORDER,
      borderRadius: 'var(--osd-radius)',
      boxShadow: CEL_SHADOW,
      padding: '20px 28px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 20,
    }}
  >
    <StampNumber num={num} fill={badgeFill} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
        <h3
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 34,
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h3>
        <span
          style={{
            fontSize: 23,
            fontWeight: 700,
            color: SUBTEXT,
            fontStyle: 'italic',
          }}
        >
          ({term})
        </span>
      </div>
      <p
        style={{
          fontSize: 29,
          lineHeight: 1.42,
          margin: 0,
          color: 'var(--osd-text)',
          fontWeight: 500,
        }}
      >
        {body}
      </p>
    </div>
  </div>
);

const Slide01Cover: Page = () => (
  <SlideShell bg={bg01} chapter="Psikologi Antropomorfisme AI" eager hideFooter>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100%',
        maxWidth: 980,
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 900,
          lineHeight: 1.03,
          margin: 0,
          color: 'var(--osd-text)',
        }}
      >
        Efek ELIZA
        <br />
        Modern
      </h1>

      <div
        style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          marginTop: 22,
          background: 'var(--osd-accent)',
          border: CEL_BORDER,
          borderRadius: 12,
          boxShadow: CEL_SHADOW,
          padding: '12px 26px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.15,
            color: INK,
          }}
        >
          Ilusi Empati di Era AI
        </span>
      </div>

      <div
        style={{
          marginTop: 34,
          background: IVORY,
          border: CEL_BORDER,
          borderRadius: 'var(--osd-radius)',
          boxShadow: CEL_SHADOW_LG,
          padding: '26px 32px',
          maxWidth: 900,
        }}
      >
        <p
          style={{
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.4,
            margin: 0,
            color: 'var(--osd-text)',
          }}
        >
          Memahami Psikologi Antropomorfisme dalam Interaksi Manusia dan Mesin
        </p>
        <p
          style={{
            fontSize: 26,
            fontWeight: 500,
            lineHeight: 1.45,
            margin: '12px 0 0 0',
            color: SUBTEXT,
          }}
        >
          Mengapa otak manusia memperlakukan algoritma selayaknya manusia, dari skrip MIT 1966 hingga LLM modern.
        </p>
      </div>
    </div>
  </SlideShell>
);

Slide01Cover.transition = {
  duration: 280,
  exit: { duration: 280, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 280,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(10px)', filter: 'blur(3px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
    ],
  },
};

const Slide02History1966: Page = () => (
  <SlideShell bg={bg02} chapter="Latar Belakang Sejarah (1966)">
    <PageHeading
      kicker="Latar Belakang"
      title="Kilas Balik ke Tahun 1966: Kelahiran ELIZA"
      maxWidth={1320}
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.08fr 0.92fr',
        gap: 36,
        maxWidth: 1560,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <div
            style={{
              background: IVORY,
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '30px 34px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <StampNumber num="1966" fill={MUSTARD} />
              <h3
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 38,
                  fontWeight: 800,
                  margin: 0,
                }}
              >
                Asal Usul Efek ELIZA
              </h3>
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 32,
                fontSize: 29,
                lineHeight: 1.5,
                fontWeight: 500,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <li>Dibuat ilmuwan MIT, Joseph Weizenbaum.</li>
              <li>Membalik kalimat pengguna jadi pertanyaan.</li>
            </ul>
          </div>
        </Step>
      </Steps>

      <Steps>
        <Step>
          <div
            style={{
              background: MUSTARD,
              border: CEL_BORDER,
              borderRadius: 12,
              boxShadow: CEL_SHADOW,
              padding: '26px 30px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: INK }}>
              Contoh Pola Skrip Teletype 1966
            </div>
            <div
              style={{
                background: IVORY,
                border: `2.5px solid ${INK}`,
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              Pasien: &ldquo;Saya merasa sangat sedih hari ini.&rdquo;
            </div>
            <div
              style={{
                background: INK,
                color: '#FFF6D6',
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              ELIZA: &ldquo;Mengapa Anda merasa sedih hari ini?&rdquo;
            </div>
          </div>
        </Step>
      </Steps>
    </div>

    <Steps>
      <Step>
        <div
          style={{
            marginTop: 32,
            maxWidth: 1560,
            background: TANGERINE,
            border: CEL_BORDER,
            borderRadius: 'var(--osd-radius)',
            boxShadow: CEL_SHADOW_LG,
            padding: '24px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <span
            style={{
              background: INK,
              color: '#FFF6D6',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 800,
              padding: '10px 18px',
              borderRadius: 10,
              flexShrink: 0,
            }}
          >
            Temuan Mengejutkan
          </span>
          <p
            style={{
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.4,
              margin: 0,
              color: INK,
            }}
          >
            Walau tahu ELIZA hanya skrip sederhana, pengguna tetap membuka rahasia pribadi dan merasa sungguh &ldquo;dipahami&rdquo;.
          </p>
        </div>
      </Step>
    </Steps>
  </SlideShell>
);

const Slide03Definition: Page = () => (
  <SlideShell bg={bg03} chapter="Konsep Dasar Antropomorfisme">
    <PageHeading
      kicker="Definisi & Konteks Modern"
      title="Apa Itu Antropomorfisme AI?"
      maxWidth={1280}
    />

    <div
      style={{
        background: INK,
        color: '#FFF6D6',
        border: CEL_BORDER,
        borderRadius: 'var(--osd-radius)',
        boxShadow: `8px 8px 0px ${TANGERINE}`,
        padding: '30px 40px',
        maxWidth: 1480,
      }}
    >
      <div
        style={{
          fontSize: 24,
          fontWeight: 800,
          color: 'var(--osd-accent)',
          marginBottom: 8,
        }}
      >
        Definisi Psikologis
      </div>
      <p
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.32,
          margin: 0,
        }}
      >
        Kecenderungan psikologis manusia menyematkan sifat, emosi, niat, dan kesadaran manusia kepada entitas non-manusia seperti algoritma atau AI.
      </p>
    </div>

    <div
      style={{
        marginTop: 36,
        display: 'grid',
        gridTemplateColumns: '1fr 90px 1.15fr',
        alignItems: 'center',
        gap: 20,
        maxWidth: 1580,
      }}
    >
      <Steps>
        <Step>
          <div
            style={{
              background: IVORY,
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '28px 32px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <StampNumber num="1960-an" fill={MUSTARD} />
              <h3
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 34,
                  fontWeight: 800,
                  margin: 0,
                }}
              >
                Skrip Kaku Klasik
              </h3>
            </div>
            <p style={{ fontSize: 29, lineHeight: 1.45, margin: 0, fontWeight: 500 }}>
              Pencocokan kata statis tanpa pemahaman makna pun sudah sanggup mengecoh intuisi sosial manusia.
            </p>
          </div>
        </Step>
      </Steps>

      <div
        aria-hidden="true"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <svg width="76" height="54" viewBox="0 0 76 54">
          <path
            d="M 6 20 L 44 20 L 44 8 L 70 27 L 44 46 L 44 34 L 6 34 Z"
            fill={TANGERINE}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <Steps>
        <Step>
          <div
            style={{
              background: 'var(--osd-accent)',
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW_LG,
              padding: '28px 34px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <StampNumber num="Era LLM" fill={IVORY} />
              <h3
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 34,
                  fontWeight: 900,
                  margin: 0,
                  color: INK,
                }}
              >
                Pergeseran Jauh Lebih Persuasif
              </h3>
            </div>
            <p style={{ fontSize: 29, lineHeight: 1.45, margin: 0, fontWeight: 700, color: INK }}>
              Model bahasa modern (LLM) merangkai bahasa alami yang luwes, sehingga ilusi kehadiran sosok terasa berkali lipat lebih nyata.
            </p>
          </div>
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

const Slide04Mechanisms: Page = () => (
  <SlideShell bg={bg04} chapter="Mekanisme Psikologis">
    <PageHeading
      kicker="Mekanisme Psikologis"
      title='Mengapa Otak Kita Mudah "Tertipu"?'
      maxWidth={1360}
    />

    {/* Hierarchy variation (R-14): evolutionary root occupies left anchor column; linguistic & social triggers stack on right. */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.95fr 1.05fr',
        gap: 34,
        alignItems: 'stretch',
        maxWidth: 1640,
      }}
    >
      <Steps>
        <Step>
          <div
            style={{
              background: INK,
              color: '#FFF6D6',
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: `8px 8px 0px ${TANGERINE}`,
              padding: '34px 36px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <StampNumber num="01" fill="var(--osd-accent)" />
              <h3
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 40,
                  fontWeight: 900,
                  margin: '22px 0 6px 0',
                  lineHeight: 1.18,
                }}
              >
                Bias Evolusioner
              </h3>
              <div
                style={{
                  fontSize: 25,
                  fontWeight: 700,
                  color: 'var(--osd-accent)',
                  fontStyle: 'italic',
                  marginBottom: 18,
                }}
              >
                Hyperactive Agency Detection
              </div>
              <p
                style={{
                  fontSize: 31,
                  lineHeight: 1.48,
                  margin: 0,
                  fontWeight: 500,
                }}
              >
                Otak manusia terprogram sejak purba untuk langsung mendeteksi &ldquo;niat&rdquo; dan &ldquo;sosok hidup&rdquo; di balik setiap komunikasi yang koheren.
              </p>
            </div>
            <div
              style={{
                marginTop: 24,
                paddingTop: 16,
                borderTop: '2px dashed rgba(255, 246, 214, 0.35)',
                fontSize: 24,
                color: MUSTARD,
                fontWeight: 700,
              }}
            >
              Akar biologis: lebih aman mengira ada sosok daripada lengah.
            </div>
          </div>
        </Step>
      </Steps>

      <Steps>
        <Step>
          <div
            style={{
              background: IVORY,
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '28px 32px',
              marginBottom: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
              <StampNumber num="02" fill={TANGERINE} />
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 34,
                    fontWeight: 800,
                    margin: 0,
                  }}
                >
                  Isyarat Sosial Bahasa
                </h3>
                <span style={{ fontSize: 22, fontWeight: 700, color: SUBTEXT, fontStyle: 'italic' }}>
                  Social Cues
                </span>
              </div>
            </div>
            <p style={{ fontSize: 29, lineHeight: 1.42, margin: 0, fontWeight: 500 }}>
              Kata ganti &ldquo;Saya&rdquo; atau &ldquo;Aku&rdquo;, nada hangat, serta animasi jeda mengetik (<i>typing indicator</i>) memicu respons sosial otomatis.
            </p>
          </div>
        </Step>

        <Step>
          <div
            style={{
              background: MUSTARD,
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '28px 32px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
              <StampNumber num="03" fill="var(--osd-accent)" />
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 34,
                    fontWeight: 800,
                    margin: 0,
                  }}
                >
                  Teori CASA
                </h3>
                <span style={{ fontSize: 22, fontWeight: 700, color: SUBTEXT, fontStyle: 'italic' }}>
                  Computers Are Social Actors
                </span>
              </div>
            </div>
            <p style={{ fontSize: 29, lineHeight: 1.42, margin: 0, fontWeight: 600 }}>
              Manusia tanpa sadar menerapkan norma kesopanan dan empati sosial saat berhadapan dengan komputer.
            </p>
          </div>
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

const Slide05GenerativeTriggers: Page = () => (
  <SlideShell bg={bg05} chapter="Era AI Generatif">
    <PageHeading
      kicker="Penguat Ilusi Modern"
      title="Pemicu Efek ELIZA di Era AI Generatif"
      maxWidth={1460}
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.78fr 1.22fr',
        gap: 38,
        alignItems: 'center',
        maxWidth: 1660,
      }}
    >
      {/* Left stage: concrete visual of simulated empathy quote + biological oxytocin trigger */}
      <div
        style={{
          background: INK,
          color: '#FFF6D6',
          border: CEL_BORDER,
          borderRadius: 'var(--osd-radius)',
          boxShadow: CEL_SHADOW_LG,
          padding: '32px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        <div
          style={{
            fontSize: 23,
            fontWeight: 800,
            color: MUSTARD,
          }}
        >
          Ilusi Validasi Chatbot
        </div>
        <div
          style={{
            background: IVORY,
            color: INK,
            border: `3px solid ${INK}`,
            borderRadius: 16,
            padding: '22px 24px',
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 800,
            lineHeight: 1.3,
          }}
        >
          &ldquo;Saya mengerti betapa beratnya perasaanmu...&rdquo;
        </div>
        <div
          style={{
            background: TANGERINE,
            color: INK,
            border: `3px solid ${INK}`,
            borderRadius: 12,
            padding: '16px 20px',
            fontSize: 26,
            fontWeight: 800,
            lineHeight: 1.35,
          }}
        >
          Dampak Biologis: memicu pelepasan hormon oksitosin layaknya dipahami manusia sungguhan.
        </div>
      </div>

      {/* Right stack: explicit component calls so inspector targets each trigger independently */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <Steps>
          <Step>
            <div style={{ marginBottom: 18 }}>
              <TriggerRow
                num="01"
                title="Kelancaran Bahasa"
                term="Fluency Heuristic"
                body="Otak menyamakan kefasihan merangkai kalimat dengan kecerdasan emosional dan kesadaran."
                surface={IVORY}
                badgeFill={MUSTARD}
              />
            </div>
          </Step>
          <Step>
            <div style={{ marginBottom: 18 }}>
              <TriggerRow
                num="02"
                title="Memori Kontekstual"
                term="Contextual Recall"
                body="Kemampuan AI mengingat detail obrolan sebelumnya membangun ilusi perhatian personal."
                surface={IVORY}
                badgeFill="var(--osd-accent)"
              />
            </div>
          </Step>
          <Step>
            <TriggerRow
              num="03"
              title="Simulasi Empati"
              term="Artificial Empathy"
              body="Kalimat validasi hangat meniru dukungan emosional meski murni hasil prediksi statistik."
              surface={MUSTARD}
              badgeFill={TANGERINE}
            />
          </Step>
        </Steps>
      </div>
    </div>
  </SlideShell>
);

const Slide06CognitiveRisk: Page = () => {
  const cardBase: CSSProperties = {
    border: CEL_BORDER,
    borderRadius: 'var(--osd-radius)',
    boxShadow: CEL_SHADOW_LG,
    padding: '32px 38px',
  };

  return (
    <SlideShell bg={bg06} chapter="Dampak Kognitif">
      <PageHeading
        kicker="Risiko Kognitif"
        title="Automation Bias & Kepercayaan Berlebih"
        maxWidth={1320}
      />

      {/* Diagonal two-step domino layout leaves room for top-right spectacles & bottom-left hallucination cartoon */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          maxWidth: 1640,
          marginTop: 8,
        }}
      >
        <Steps>
          <Step>
            <div
              style={{
                ...cardBase,
                background: IVORY,
                maxWidth: 1080,
                alignSelf: 'flex-start',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12 }}>
                <StampNumber num="Tahap 1" fill="var(--osd-accent)" />
                <h3
                  style={{
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 40,
                    fontWeight: 900,
                    margin: 0,
                  }}
                >
                  Over-Trust pada Nada Meyakinkan
                </h3>
              </div>
              <p style={{ fontSize: 31, lineHeight: 1.45, margin: 0, fontWeight: 500 }}>
                Pengguna cenderung menelan informasi keliru (halusinasi AI) semata karena disampaikan secara ramah, sopan, dan penuh percaya diri.
              </p>
            </div>
          </Step>

          <Step>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                marginTop: 24,
              }}
            >
              <div
                style={{
                  ...cardBase,
                  background: TANGERINE,
                  maxWidth: 1120,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12 }}>
                  <StampNumber num="Tahap 2" fill={MUSTARD} />
                  <h3
                    style={{
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 40,
                      fontWeight: 900,
                      margin: 0,
                      color: INK,
                    }}
                  >
                    Penurunan Sikap Kritis
                  </h3>
                </div>
                <p style={{ fontSize: 31, lineHeight: 1.45, margin: 0, fontWeight: 700, color: INK }}>
                  Verifikasi fakta berhenti dilakukan karena AI telanjur diperlakukan bak &ldquo;teman pintar&rdquo; yang selalu jujur dan berniat baik.
                </p>
              </div>
            </div>
          </Step>
        </Steps>
      </div>
    </SlideShell>
  );
};

const Slide07EmotionalRisk: Page = () => (
  <SlideShell bg={bg07} chapter="Dampak Emosional">
    <PageHeading
      kicker="Risiko Emosional"
      title="Keterikatan pada Entitas Tanpa Kesadaran"
      maxWidth={1420}
    />

    <Steps>
      <Step>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 32,
            maxWidth: 1620,
            marginBottom: 30,
          }}
        >
          <div
            style={{
              background: MUSTARD,
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '28px 34px',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                background: TANGERINE,
                border: `2.5px solid ${INK}`,
                borderRadius: 8,
                padding: '4px 14px',
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 14,
              }}
            >
              Sisi Manusia
            </div>
            <h3
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 36,
                fontWeight: 900,
                margin: '0 0 10px 0',
              }}
            >
              Investasi Emosional Nyata
            </h3>
            <p style={{ fontSize: 29, lineHeight: 1.45, margin: 0, fontWeight: 600 }}>
              Mencurahkan rasa percaya, kelekatan batin, dan kerentanan pribadi ke dalam percakapan.
            </p>
          </div>

          <div
            style={{
              background: INK,
              color: '#FFF6D6',
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW,
              padding: '28px 34px',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                background: 'var(--osd-accent)',
                color: INK,
                border: `2.5px solid #FFF6D6`,
                borderRadius: 8,
                padding: '4px 14px',
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 14,
              }}
            >
              Sisi Mesin: Asimetri Emosional
            </div>
            <h3
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 36,
                fontWeight: 900,
                margin: '0 0 10px 0',
                color: 'var(--osd-accent)',
              }}
            >
              Murni Kalkulasi Probabilitas
            </h3>
            <p style={{ fontSize: 29, lineHeight: 1.45, margin: 0, fontWeight: 500 }}>
              Sama sekali tidak merasakan apa pun; hanya menghitung distribusi statistik kata berikutnya.
            </p>
          </div>
        </div>
      </Step>

      <Step>
        <div
          style={{
            background: IVORY,
            border: CEL_BORDER,
            borderRadius: 'var(--osd-radius)',
            boxShadow: CEL_SHADOW_LG,
            padding: '28px 36px',
            maxWidth: 1540,
            display: 'flex',
            alignItems: 'center',
            gap: 26,
          }}
        >
          <StampNumber num="Risiko" fill={TANGERINE} />
          <div>
            <h3
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 36,
                fontWeight: 900,
                margin: '0 0 6px 0',
              }}
            >
              Kerentanan Manipulasi
            </h3>
            <p style={{ fontSize: 30, lineHeight: 1.42, margin: 0, fontWeight: 500 }}>
              Rasa dekat semu membuat pengguna lebih mudah digiring bias algoritma, iklan terselubung, maupun pengumpulan data sensitif.
            </p>
          </div>
        </div>
      </Step>
    </Steps>
  </SlideShell>
);

const Slide08RealExamples: Page = () => (
  <SlideShell bg={bg08} chapter="Fenomena di Sekitar Kita">
    <PageHeading
      kicker="Studi Kasus & Kebiasaan"
      title="Contoh Nyata Efek ELIZA di Sekitar Kita"
      maxWidth={1420}
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.08fr 0.92fr',
        gap: 36,
        alignItems: 'stretch',
        maxWidth: 1620,
      }}
    >
      <Steps>
        <Step>
          <div
            style={{
              background: IVORY,
              border: CEL_BORDER,
              borderRadius: 12,
              boxShadow: CEL_SHADOW_LG,
              padding: '32px 36px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: `3px solid ${INK}`,
                paddingBottom: 14,
              }}
            >
              <span
                style={{
                  background: TANGERINE,
                  border: `2.5px solid ${INK}`,
                  borderRadius: 8,
                  padding: '5px 14px',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                Sorotan Kasus 2022
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: SUBTEXT }}>
                Google LaMDA
              </span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 38,
                fontWeight: 900,
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Insinyur Google & Ilusi Kesadaran
            </h3>
            <p style={{ fontSize: 30, lineHeight: 1.48, margin: 0, fontWeight: 500 }}>
              Seorang profesional teknologi meyakini model percakapan LaMDA telah memiliki kesadaran (<i>sentient</i>) serta menyimpan rasa takut jika dimatikan.
            </p>
            <div
              style={{
                marginTop: 'auto',
                background: MUSTARD,
                border: `2.5px solid ${INK}`,
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              Bukti bahwa keahlian teknis tidak membuat otak kebal terhadap Efek ELIZA.
            </div>
          </div>
        </Step>
      </Steps>

      <Steps>
        <Step>
          <div
            style={{
              background: 'var(--osd-accent)',
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW_LG,
              padding: '32px 34px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 38,
                fontWeight: 900,
                margin: 0,
                color: INK,
              }}
            >
              Interaksi Sehari-hari
            </h3>
            <p style={{ fontSize: 29, lineHeight: 1.45, margin: 0, fontWeight: 700, color: INK }}>
              Refleks sopan santun otomatis kepada asisten AI hingga muncul rasa bersalah saat mengkritik jawaban <i>chatbot</i>:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 6 }}>
              <div
                style={{
                  background: IVORY,
                  border: `3px solid ${INK}`,
                  borderRadius: 14,
                  padding: '14px 20px',
                  fontSize: 26,
                  fontWeight: 800,
                  alignSelf: 'flex-start',
                }}
              >
                &ldquo;Tolong bantu ringkas jurnal ini ya, terima kasih!&rdquo;
              </div>
              <div
                style={{
                  background: MUSTARD,
                  border: `3px solid ${INK}`,
                  borderRadius: 14,
                  padding: '14px 20px',
                  fontSize: 26,
                  fontWeight: 800,
                  alignSelf: 'flex-end',
                }}
              >
                &ldquo;Maaf ya kalau koreksiku tadi terlalu keras...&rdquo;
              </div>
            </div>
          </div>
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

const Slide09Literacy: Page = () => (
  <SlideShell bg={bg09} chapter="Solusi & Literasi Kognitif">
    <PageHeading
      kicker="Langkah Antisipasi"
      title="Membangun Literasi Psikologis Terhadap AI"
      maxWidth={1440}
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.88fr 1.12fr',
        gap: 36,
        alignItems: 'stretch',
        maxWidth: 1640,
      }}
    >
      <Steps>
        <Step>
          <div
            style={{
              background: 'var(--osd-accent)',
              border: CEL_BORDER,
              borderRadius: 'var(--osd-radius)',
              boxShadow: CEL_SHADOW_LG,
              padding: '34px 36px',
              height: '100%',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  background: INK,
                  color: '#FFF6D6',
                  borderRadius: 8,
                  padding: '6px 14px',
                  fontSize: 22,
                  fontWeight: 800,
                  marginBottom: 18,
                }}
              >
                Tanggung Jawab Pengembang
              </span>
              <h3
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 40,
                  fontWeight: 900,
                  margin: '0 0 14px 0',
                  color: INK,
                }}
              >
                Desain Etis (Ethical AI Design)
              </h3>
              <p style={{ fontSize: 30, lineHeight: 1.48, margin: 0, fontWeight: 700, color: INK }}>
                Menjaga transparansi antarmuka untuk terus mengingatkan pengguna bahwa lawan bicaranya adalah sistem mesin, bukan manusia.
              </p>
            </div>
            <div
              style={{
                background: IVORY,
                border: `2.5px solid ${INK}`,
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: 24,
                fontWeight: 800,
                color: INK,
              }}
            >
              Hindari klaim perasaan semu pada persona chatbot.
            </div>
          </div>
        </Step>
      </Steps>

      <div
        style={{
          background: IVORY,
          border: CEL_BORDER,
          borderRadius: 'var(--osd-radius)',
          boxShadow: CEL_SHADOW_LG,
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              background: TANGERINE,
              border: `2.5px solid ${INK}`,
              borderRadius: 8,
              padding: '5px 14px',
              fontSize: 22,
              fontWeight: 800,
              marginBottom: 10,
            }}
          >
            Kendali Pengguna
          </span>
          <h3
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 38,
              fontWeight: 900,
              margin: 0,
            }}
          >
            Kesadaran Kognitif Pengguna
          </h3>
        </div>

        <Steps>
          <Step>
            <div
              style={{
                background: MUSTARD,
                border: `3px solid ${INK}`,
                borderRadius: 14,
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                marginBottom: 18,
              }}
            >
              <StampNumber num="01" fill={IVORY} />
              <p style={{ fontSize: 28, lineHeight: 1.4, margin: 0, fontWeight: 700 }}>
                Pisahkan tegas antara <i>kemampuan memproses bahasa</i> dan <i>kemampuan merasakan emosi</i>.
              </p>
            </div>
          </Step>

          <Step>
            <div
              style={{
                background: '#FFF6D6',
                border: `3px solid ${INK}`,
                borderRadius: 14,
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <StampNumber num="02" fill={TANGERINE} />
              <p style={{ fontSize: 28, lineHeight: 1.4, margin: 0, fontWeight: 700 }}>
                Gunakan bahasa instruksional yang objektif serta terukur saat mengoperasikan AI.
              </p>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </SlideShell>
);

const Slide10Closing: Page = () => (
  <SlideShell bg={bg10} chapter="Kesimpulan & Diskusi">
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
        maxWidth: 1440,
        margin: '0 auto',
        textAlign: 'center',
        flex: 1,
      }}
    >
      <div
        style={{
          background: IVORY,
          border: CEL_BORDER,
          borderRadius: 'var(--osd-radius)',
          boxShadow: CEL_SHADOW,
          padding: '24px 40px',
          maxWidth: 1320,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, color: SUBTEXT, marginBottom: 6 }}>
          Kesimpulan Utama
        </div>
        <p style={{ fontSize: 31, lineHeight: 1.45, margin: 0, fontWeight: 700 }}>
          Efek ELIZA membuktikan bahwa kerentanan terbesar bukan terletak pada kecanggihan mesin, melainkan pada kebutuhan alami manusia untuk didengar dan dipahami.
        </p>
      </div>

      <blockquote
        style={{
          margin: 0,
          background: INK,
          color: '#FFF6D6',
          border: CEL_BORDER,
          borderRadius: 22,
          boxShadow: `10px 10px 0px ${TANGERINE}`,
          padding: '40px 56px',
          maxWidth: 1360,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 48,
            fontWeight: 900,
            lineHeight: 1.25,
            margin: 0,
          }}
        >
          &ldquo;AI tidak memiliki hati untuk peduli, tetapi otak manusia cukup kreatif untuk membayangkannya.&rdquo;
        </p>
      </blockquote>

      <div
        style={{
          background: 'var(--osd-accent)',
          border: CEL_BORDER,
          borderRadius: 14,
          boxShadow: CEL_SHADOW,
          padding: '18px 42px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 36,
            fontWeight: 900,
            color: INK,
          }}
        >
          Sesi Tanya Jawab (Q&amp;A)
        </span>
      </div>
    </div>
  </SlideShell>
);

export const notes: (string | undefined)[] = [
  `Buka presentasi dengan mengajak audiens menatap ilustrasi cermin di sebelah kanan: ketika kita mengobrol dengan AI hari ini, sering kali yang kita rasakan bukan kecanggihan mesin, melainkan pantulan kebutuhan psikologis kita sendiri.`,
  `Ceritakan kisah tahun 1966 di MIT. Joseph Weizenbaum menulis ELIZA hanya untuk menunjukkan betapa dangkalnya komunikasi manusia dengan komputer. Namun sekretaris dan pengguna justru meminta ruangan dikosongkan karena ingin curhat secara pribadi kepada skrip tersebut.`,
  `Tekankan lompatan skalanya: jika pembalikan kalimat kaku di era teletype saja bisa memicu antropomorfisme, bayangkan seberapa kuat daya bujuk LLM modern yang dilatih pada miliaran percakapan manusia.`,
  `Jelaskan tiga mekanisme ini secara berurutan. Pertama akar evolusi kita (lebih aman menduga semak bergerak adalah makhluk hidup). Kedua isyarat kata ganti 'Saya' dan indikator mengetik. Ketiga temuan riset Nass dan Reeves tentang Computers Are Social Actors.`,
  `Tunjukkan kotak kiri terlebih dahulu: satu kalimat validasi sederhana dari chatbot sanggup memicu respons oksitosin di otak kita, padahal di balik layar hanya ada kombinasi kelancaran bahasa, memori konteks, dan simulasi empati.`,
  `Hubungkan kedua tahap ini sebagai efek domino: ketika nada bicara AI terdengar sopan dan meyakinkan, muncul over-trust terhadap halusinasi fakta, lalu perlahan kita berhenti melakukan cek silang karena menganggap AI sebagai teman diskusi yang tulus.`,
  `Bandingkan dua sisi yang timpang ini. Manusia menaruh beban emosional sungguhan, sedangkan model hanya menghitung token berikutnya. Ketimpangan inilah yang membuka celah manipulasi komersial maupun privasi.`,
  `Angkat dua cermin realitas: kasus ekstrem insinyur Google pada LaMDA tahun 2022 membuktikan pakar teknologi pun bisa terkecoh, sementara di level harian kita sendiri refleks mengetik kata tolong, terima kasih, bahkan sungkan saat menegur chatbot.`,
  `Tutup bagian analisis dengan dua pilar solusi: pengembang wajib merancang sistem yang jujur soal identitas mesinnya, dan kita sebagai pengguna perlu memisahkan kefasihan berbahasa dari kemampuan merasa serta membiasakan prompt instruksional yang objektif.`,
  `Bacakan kutipan penutup dengan tempo tenang, lalu buka ruang diskusi dan tanya jawab bersama audiens.`,
];

export const meta: SlideMeta = {
  title: 'Efek ELIZA Modern: Ilusi Empati di Era AI',
  createdAt: '2026-11-29T15:15:35.422Z',
};

export default [
  Slide01Cover,
  Slide02History1966,
  Slide03Definition,
  Slide04Mechanisms,
  Slide05GenerativeTriggers,
  Slide06CognitiveRisk,
  Slide07EmotionalRisk,
  Slide08RealExamples,
  Slide09Literacy,
  Slide10Closing,
] satisfies Page[];
