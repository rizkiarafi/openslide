import type { ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';

import bg01 from './assets/bg-01-cover.svg';
import bg02 from './assets/bg-02-1966.svg';
import bg03 from './assets/bg-03-antropomorfisme.svg';
import bg04 from './assets/bg-04-psikologi.svg';
import bg05 from './assets/bg-05-pemicu.svg';
import bg06 from './assets/bg-06-risiko-kognitif.svg';
import bg07 from './assets/bg-07-risiko-emosional.svg';
import bg08 from './assets/bg-08-contoh-nyata.svg';
import bg09 from './assets/bg-09-literasi.svg';
import bg10 from './assets/bg-10-penutup.svg';

export const design: DesignSystem = {
  palette: {
    bg: '#FFF3B0',
    text: '#14141F',
    accent: '#FF4D6D',
  },
  fonts: {
    display: '"Fredoka", "Bricolage Grotesque", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  },
  typeScale: {
    hero: 112,
    body: 31,
  },
  radius: 24,
};

// Module-level webfont injection (slide-keyed, create-or-update for HMR)
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap';
const FONT_LINK_ID = 'osd-webfont-efek-eliza-modern';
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

// Module-level subtle cartoon keyframes (slide-keyed, create-or-update)
const STYLE_ID = 'osd-styles-efek-eliza-modern';
const css = `
@keyframes eliza-bob {
  0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
  50% { transform: translateY(-6px) rotate(1.5deg); }
}
@keyframes eliza-dot {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.45; }
  40% { transform: translateY(-6px); opacity: 1; }
}
.eliza-bob { animation: eliza-bob 3.6s ease-in-out infinite; }
.eliza-dot-1 { animation: eliza-dot 1.4s ease-in-out infinite 0s; }
.eliza-dot-2 { animation: eliza-dot 1.4s ease-in-out infinite 0.2s; }
.eliza-dot-3 { animation: eliza-dot 1.4s ease-in-out infinite 0.4s; }
@media (prefers-reduced-motion: reduce) {
  .eliza-bob, .eliza-dot-1, .eliza-dot-2, .eliza-dot-3 { animation: none; }
}
`;
if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

// Pop-Art Neo-Brutalist Cartoon palette constants
const INK = '#14141F';
const PAPER = '#FFFDF5';
const SUN = '#FFD43B';
const SKY = '#38BDF8';
const CORAL = '#FF4D6D';
const PURPLE = '#9B5DE5';
const MINT = '#2EC4B6';
const MUTED = '#3F3F57';

// Tasteful single-DNA page transitions (Rise house default + Settle cover)
const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const coverTransition: SlideTransition = {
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

// Shared layout helpers
const ComicBadge = ({
  label,
  bg = SUN,
  color = INK,
  rotate = 0,
}: {
  label: string;
  bg?: string;
  color?: string;
  rotate?: number;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '10px 26px',
      background: bg,
      color,
      border: `4px solid ${INK}`,
      borderRadius: 999,
      boxShadow: `5px 5px 0 ${INK}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      alignSelf: 'flex-start',
    }}
  >
    {label}
  </div>
);

const ComicFooter = ({ tag }: { tag: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 110,
        right: 110,
        bottom: 44,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 4,
      }}
    >
      <div
        style={{
          padding: '6px 20px',
          background: PAPER,
          border: `3px solid ${INK}`,
          borderRadius: 999,
          boxShadow: `4px 4px 0 ${INK}`,
          fontSize: 22,
          fontWeight: 700,
          color: INK,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          padding: '6px 22px',
          background: SUN,
          border: `3px solid ${INK}`,
          borderRadius: 999,
          boxShadow: `4px 4px 0 ${INK}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 24,
          fontWeight: 700,
          color: INK,
        }}
      >
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
    </div>
  );
};

const SlideShell = ({
  bgImage,
  footerTag = 'Efek ELIZA Modern • Antropomorfisme AI',
  children,
}: {
  bgImage: string;
  footerTag?: string;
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
      src={bgImage}
      alt=""
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        height: '100%',
        padding: '100px 110px 116px 110px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </div>
    <ComicFooter tag={footerTag} />
  </div>
);

const SlideHeader = ({
  eyebrow,
  eyebrowBg = SUN,
  eyebrowColor = INK,
  title,
  maxWidth = 1520,
}: {
  eyebrow: string;
  eyebrowBg?: string;
  eyebrowColor?: string;
  title: string;
  maxWidth?: number;
}) => (
  <div style={{ marginBottom: 36, maxWidth }}>
    <ComicBadge label={eyebrow} bg={eyebrowBg} color={eyebrowColor} />
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 64,
        fontWeight: 700,
        lineHeight: 1.12,
        margin: '18px 0 0 0',
        color: INK,
        textShadow: `3px 3px 0 ${PAPER}`,
      }}
    >
      {title}
    </h2>
  </div>
);

const ComicCard = ({
  tag,
  tagBg = SKY,
  tagColor = INK,
  title,
  body,
  accentBar = CORAL,
  bg = PAPER,
  minHeight,
}: {
  tag: string;
  tagBg?: string;
  tagColor?: string;
  title: string;
  body: ReactNode;
  accentBar?: string;
  bg?: string;
  minHeight?: number;
}) => (
  <div
    style={{
      background: bg,
      border: `5px solid ${INK}`,
      borderRadius: 'var(--osd-radius)',
      boxShadow: `9px 9px 0 ${INK}`,
      padding: '32px 36px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      minHeight,
      boxSizing: 'border-box',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
      <span
        style={{
          display: 'inline-block',
          padding: '6px 18px',
          background: tagBg,
          color: tagColor,
          border: `3px solid ${INK}`,
          borderRadius: 999,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '0.04em',
        }}
      >
        {tag}
      </span>
      <span
        style={{
          width: 44,
          height: 12,
          borderRadius: 999,
          background: accentBar,
          border: `3px solid ${INK}`,
          flexShrink: 0,
        }}
      />
    </div>
    <h3
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 38,
        fontWeight: 700,
        lineHeight: 1.18,
        margin: 0,
        color: INK,
      }}
    >
      {title}
    </h3>
    <div
      style={{
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.48,
        color: MUTED,
        fontWeight: 500,
      }}
    >
      {body}
    </div>
  </div>
);

// ============================================================================
// SLIDE 1 — Judul Presentasi
// ============================================================================
const Slide01Cover: Page = () => (
  <SlideShell bgImage={bg01} footerTag="Psikologi Interaksi Manusia & AI">
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: 980,
        gap: 28,
      }}
    >
      <div className="eliza-bob" style={{ alignSelf: 'flex-start' }}>
        <ComicBadge label="ANTROPOMORFISME AI" bg={CORAL} color={PAPER} rotate={-2} />
      </div>

      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 700,
          lineHeight: 1.04,
          margin: 0,
          color: INK,
          textShadow: `6px 6px 0 ${PAPER}`,
        }}
      >
        Efek ELIZA Modern:
        <br />
        <span
          style={{
            display: 'inline-block',
            background: SUN,
            padding: '4px 22px',
            border: `5px solid ${INK}`,
            borderRadius: 20,
            boxShadow: `7px 7px 0 ${INK}`,
            marginTop: 12,
            color: INK,
            textShadow: 'none',
          }}
        >
          Ilusi Empati di Era AI
        </span>
      </h1>

      <div
        style={{
          background: PAPER,
          border: `5px solid ${INK}`,
          borderRadius: 'var(--osd-radius)',
          boxShadow: `8px 8px 0 ${INK}`,
          padding: '24px 32px',
          maxWidth: 880,
        }}
      >
        <p style={{ margin: 0, fontSize: 33, fontWeight: 700, lineHeight: 1.4, color: INK }}>
          Memahami Psikologi Antropomorfisme dalam Interaksi Manusia dan Mesin
        </p>
        <p style={{ margin: '10px 0 0 0', fontSize: 27, fontWeight: 500, color: MUTED }}>
          Mengapa otak manusia memperlakukan algoritma selayaknya manusia?
        </p>
      </div>
    </div>
  </SlideShell>
);
Slide01Cover.transition = coverTransition;

// ============================================================================
// SLIDE 2 — Latar Belakang: Kilas Balik ke Tahun 1966
// ============================================================================
const Slide02Sejarah1966: Page = () => (
  <SlideShell bgImage={bg02}>
    <SlideHeader
      eyebrow="01 • KILAS BALIK 1966"
      eyebrowBg={MINT}
      eyebrowColor={INK}
      title="Latar Belakang — Lahirnya Efek ELIZA"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 0.9fr',
        gap: 36,
        maxWidth: 1320,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="ASAL USUL • MIT 1966"
            tagBg={SUN}
            accentBar={MINT}
            title="Skrip Psikoterapis Sederhana"
            minHeight={480}
            body={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p style={{ margin: 0 }}>
                  Diciptakan oleh ilmuwan komputer MIT, <strong>Joseph Weizenbaum</strong>.
                </p>
                <p style={{ margin: 0 }}>
                  Program teks sederhana yang meniru terapis dengan{' '}
                  <strong>membalikkan kalimat pengguna</strong> menjadi pertanyaan baru.
                </p>
              </div>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="TEMUAN MENGEJUTKAN"
            tagBg={CORAL}
            tagColor={PAPER}
            accentBar={PURPLE}
            bg="#FFF8E1"
            title="Tahu Itu Mesin, Tetap Curhat"
            minHeight={480}
            body={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p style={{ margin: 0 }}>
                  Meski pengguna sadar ELIZA hanyalah <strong>skrip komputer sederhana</strong>,
                  mereka tetap mencurahkan rahasia pribadi.
                </p>
                <p style={{ margin: 0, fontWeight: 700, color: INK }}>
                  Pengguna sungguh-sungguh merasa &ldquo;didengar dan dipahami&rdquo;.
                </p>
              </div>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 3 — Apa Itu Antropomorfisme AI?
// ============================================================================
const Slide03Antropomorfisme: Page = () => (
  <SlideShell bgImage={bg03}>
    <SlideHeader
      eyebrow="02 • DEFINISI KONSEP"
      eyebrowBg={PURPLE}
      eyebrowColor={PAPER}
      title="Apa Itu Antropomorfisme AI?"
      maxWidth={1280}
    />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 1220 }}>
      <Steps>
        <Step>
          <ComicCard
            tag="DEFINISI PSIKOLOGIS"
            tagBg={SUN}
            accentBar={CORAL}
            title="Menyematkan Sifat Manusia pada Algoritma"
            body={
              <p style={{ margin: 0 }}>
                Kecenderungan psikologis manusia untuk menyematkan{' '}
                <strong>sifat, emosi, niat, dan kesadaran manusia</strong> kepada entitas
                non-manusia seperti algoritma dan AI.
              </p>
            }
          />
        </Step>
        <Step>
          <ComicCard
            tag="PERGESERAN ERA"
            tagBg={SKY}
            accentBar={PURPLE}
            bg="#FFF8E1"
            title="Dari Skrip Kaku 1960-an ke LLM Modern"
            body={
              <p style={{ margin: 0 }}>
                Jika skrip kaku tahun 1960-an saja mampu menipu otak manusia,{' '}
                <strong>model bahasa modern (LLM)</strong> dengan bahasa alami jauh lebih
                persuasif dan meyakinkan.
              </p>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 4 — Mengapa Otak Kita Mudah "Tertipu"? (Mekanisme Psikologis)
// ============================================================================
const Slide04MekanismePsikologis: Page = () => (
  <SlideShell bgImage={bg04}>
    <SlideHeader
      eyebrow="03 • MEKANISME PSIKOLOGIS"
      eyebrowBg={SKY}
      eyebrowColor={INK}
      title='Mengapa Otak Kita Mudah "Tertipu"?'
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 30,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="BIAS EVOLUSIONER"
            tagBg={SUN}
            accentBar={CORAL}
            title="Hyperactive Agency Detection"
            minHeight={490}
            body={
              <p style={{ margin: 0 }}>
                Otak manusia terprogram mendeteksi <strong>&ldquo;niat&rdquo; dan &ldquo;sosok&rdquo;</strong>{' '}
                di balik setiap komunikasi yang terdengar koheren.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="ISYARAT SOSIAL"
            tagBg={CORAL}
            tagColor={PAPER}
            accentBar={SKY}
            title="Social Cues Bahasa"
            minHeight={490}
            body={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <p style={{ margin: 0 }}>
                  Kata ganti <strong>&ldquo;Saya&rdquo; / &ldquo;Aku&rdquo;</strong>, nada hangat, dan{' '}
                  <em>typing indicator</em> memicu respons sosial otomatis.
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 20px',
                    background: '#E0F4FF',
                    border: `3px solid ${INK}`,
                    borderRadius: 999,
                    alignSelf: 'flex-start',
                  }}
                >
                  <span
                    className="eliza-dot-1"
                    style={{ width: 12, height: 12, borderRadius: '50%', background: INK }}
                  />
                  <span
                    className="eliza-dot-2"
                    style={{ width: 12, height: 12, borderRadius: '50%', background: INK }}
                  />
                  <span
                    className="eliza-dot-3"
                    style={{ width: 12, height: 12, borderRadius: '50%', background: INK }}
                  />
                  <span style={{ fontSize: 22, fontWeight: 700, color: INK, marginLeft: 4 }}>
                    sedang mengetik...
                  </span>
                </div>
              </div>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="TEORI CASA"
            tagBg={PURPLE}
            tagColor={PAPER}
            accentBar={MINT}
            title="Computers Are Social Actors"
            minHeight={490}
            body={
              <p style={{ margin: 0 }}>
                Manusia secara tidak sadar menerapkan <strong>aturan kesopanan dan empati sosial</strong>{' '}
                saat berinteraksi dengan komputer.
              </p>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 5 — Pemicu Efek ELIZA di Era AI Generatif
// ============================================================================
const Slide05PemicuGenAI: Page = () => (
  <SlideShell bgImage={bg05}>
    <SlideHeader
      eyebrow="04 • ERA AI GENERATIF"
      eyebrowBg={CORAL}
      eyebrowColor={PAPER}
      title="Pemicu Efek ELIZA di Era AI Generatif"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 30,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="PEMICU 01"
            tagBg={SUN}
            accentBar={CORAL}
            title="Kelancaran Bahasa (Fluency Heuristic)"
            minHeight={500}
            body={
              <p style={{ margin: 0 }}>
                Otak menyamakan kemampuan berbicara yang <strong>lancar dan rapi</strong> dengan
                kecerdasan emosional serta kesadaran.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="PEMICU 02"
            tagBg={MINT}
            accentBar={SKY}
            title="Memori Kontekstual"
            minHeight={500}
            body={
              <p style={{ margin: 0 }}>
                Kemampuan AI mengingat detail percakapan sebelumnya menciptakan{' '}
                <strong>ilusi kepedulian personal</strong> yang mendalam.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="PEMICU 03"
            tagBg={PURPLE}
            tagColor={PAPER}
            accentBar={SUN}
            title="Simulasi Empati (Artificial Empathy)"
            minHeight={500}
            body={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ margin: 0, fontStyle: 'italic', color: INK, fontWeight: 700 }}>
                  &ldquo;Saya mengerti betapa beratnya perasaanmu.&rdquo;
                </p>
                <p style={{ margin: 0 }}>
                  Kalimat validasi memicu <strong>pelepasan oksitosin</strong> layaknya interaksi
                  antarmanusia.
                </p>
              </div>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 6 — Risiko Kognitif: Automation Bias & Kepercayaan Berlebih
// ============================================================================
const Slide06RisikoKognitif: Page = () => (
  <SlideShell bgImage={bg06}>
    <SlideHeader
      eyebrow="05 • RISIKO KOGNITIF"
      eyebrowBg={CORAL}
      eyebrowColor={PAPER}
      title="Automation Bias & Kepercayaan Berlebih"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 38,
        maxWidth: 1460,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="BAHAYA 01 • OVER-TRUST"
            tagBg={SUN}
            accentBar={CORAL}
            title="Percaya pada Halusinasi AI"
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Kecenderungan mempercayai informasi yang salah (<strong>halusinasi AI</strong>)
                hanya karena disampaikan dengan nada yang meyakinkan, sopan, dan ramah.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="BAHAYA 02 • SIKAP KRITIS"
            tagBg={PURPLE}
            tagColor={PAPER}
            accentBar={SKY}
            bg="#FFF8E1"
            title="Berhenti Memverifikasi Fakta"
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Pengguna menurunkan kewaspadaan karena memperlakukan AI layaknya{' '}
                <strong>&ldquo;teman pintar&rdquo;</strong> yang selalu berniat baik dan akurat.
              </p>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 7 — Risiko Emosional: Keterikatan pada Entitas Tanpa Kesadaran
// ============================================================================
const Slide07RisikoEmosional: Page = () => (
  <SlideShell bgImage={bg07}>
    <SlideHeader
      eyebrow="06 • RISIKO EMOSIONAL"
      eyebrowBg={CORAL}
      eyebrowColor={PAPER}
      title="Keterikatan pada Entitas Tanpa Kesadaran"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 56,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="SISI MANUSIA • ASIMETRI EMOSIONAL"
            tagBg={CORAL}
            tagColor={PAPER}
            accentBar={SUN}
            title="Investasi Emosi Sepihak"
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Manusia berinvestasi secara emosional dan merasa terikat, sementara AI semata-mata
                hanya melakukan <strong>kalkulasi probabilitas kata berikutnya</strong>.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="SISI ALGORITMA • MANIPULASI"
            tagBg={SKY}
            accentBar={PURPLE}
            title="Kerentanan Terhadap Manipulasi"
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Antropomorfisme membuat pengguna lebih mudah dipengaruhi oleh{' '}
                <strong>bias algoritma</strong>, iklan terselubung, atau pengumpulan data pribadi
                yang sensitif.
              </p>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 8 — Contoh Nyata di Sekitar Kita
// ============================================================================
const Slide08ContohNyata: Page = () => (
  <SlideShell bgImage={bg08}>
    <SlideHeader
      eyebrow="07 • STUDI KASUS & KESEHARIAN"
      eyebrowBg={MINT}
      eyebrowColor={INK}
      title="Contoh Nyata di Sekitar Kita"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 38,
        maxWidth: 1480,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="KASUS INSINYUR GOOGLE • 2022"
            tagBg={PURPLE}
            tagColor={PAPER}
            accentBar={CORAL}
            title="Kontroversi LaMDA & Kesadaran"
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Keyakinan seorang profesional teknologi bahwa model AI LaMDA telah memiliki{' '}
                <strong>kesadaran (sentient)</strong> dan merasakan ketakutan jika dimatikan.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="INTERAKSI SEHARI-HARI"
            tagBg={SUN}
            accentBar={MINT}
            bg="#FFF8E1"
            title='Sopan Santun pada Chatbot'
            minHeight={460}
            body={
              <p style={{ margin: 0 }}>
                Kebiasaan mengucapkan <strong>&ldquo;tolong&rdquo;</strong> dan{' '}
                <strong>&ldquo;terima kasih&rdquo;</strong> kepada asisten AI, hingga muncul rasa
                bersalah saat mengkritik jawaban <em>chatbot</em>.
              </p>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 9 — Membangun Literasi Psikologis Terhadap AI
// ============================================================================
const Slide09LiterasiPsikologis: Page = () => (
  <SlideShell bgImage={bg09}>
    <SlideHeader
      eyebrow="08 • SOLUSI & LITERASI"
      eyebrowBg={MINT}
      eyebrowColor={INK}
      title="Membangun Literasi Psikologis Terhadap AI"
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.95fr 1.05fr',
        gap: 38,
        maxWidth: 1480,
        alignItems: 'stretch',
      }}
    >
      <Steps>
        <Step>
          <ComicCard
            tag="DESAIN ETIS"
            tagBg={SKY}
            accentBar={MINT}
            title="Ethical AI Design"
            minHeight={470}
            body={
              <p style={{ margin: 0 }}>
                Pentingnya <strong>transparansi sistem</strong> untuk secara konsisten mengingatkan
                pengguna bahwa mereka sedang berbicara dengan mesin, bukan manusia.
              </p>
            }
          />
        </Step>
      </Steps>

      <Steps>
        <Step>
          <ComicCard
            tag="KESADARAN KOGNITIF PENGGUNA"
            tagBg={SUN}
            accentBar={PURPLE}
            bg="#FFF8E1"
            title="Dua Kebiasaan Kritis"
            minHeight={470}
            body={
              <ul style={{ margin: 0, paddingLeft: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <li>
                  Memisahkan antara <em>kemampuan memproses bahasa</em> dengan{' '}
                  <em>kemampuan merasakan emosi</em>.
                </li>
                <li>
                  Menggunakan <strong>bahasa instruksional yang objektif</strong> saat berinteraksi
                  dengan AI.
                </li>
              </ul>
            }
          />
        </Step>
      </Steps>
    </div>
  </SlideShell>
);

// ============================================================================
// SLIDE 10 — Kesimpulan & Penutup
// ============================================================================
const Slide10Penutup: Page = () => (
  <SlideShell bgImage={bg10} footerTag="Terima Kasih • Sesi Tanya Jawab (Q&A)">
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 30,
        maxWidth: 1380,
        margin: '0 auto',
      }}
    >
      <div className="eliza-bob">
        <ComicBadge label="KESIMPULAN & PENUTUP" bg={PURPLE} color={PAPER} />
      </div>

      <div
        style={{
          background: PAPER,
          border: `6px solid ${INK}`,
          borderRadius: 30,
          boxShadow: `12px 12px 0 ${INK}`,
          padding: '40px 54px',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.24,
            margin: 0,
            color: INK,
          }}
        >
          &ldquo;AI tidak memiliki hati untuk peduli, tetapi otak manusia cukup kreatif untuk
          membayangkannya.&rdquo;
        </p>
      </div>

      <div
        style={{
          background: '#E0F4FF',
          border: `4px solid ${INK}`,
          borderRadius: 22,
          boxShadow: `7px 7px 0 ${INK}`,
          padding: '22px 36px',
          maxWidth: 1180,
        }}
      >
        <p style={{ margin: 0, fontSize: 30, fontWeight: 700, lineHeight: 1.45, color: INK }}>
          Efek ELIZA membuktikan bahwa kerentanan terbesar bukan pada kecanggihan mesin, melainkan
          pada kebutuhan alami manusia untuk didengar dan dipahami.
        </p>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '14px 38px',
          background: CORAL,
          color: PAPER,
          border: `5px solid ${INK}`,
          borderRadius: 999,
          boxShadow: `7px 7px 0 ${INK}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        Sesi Tanya Jawab (Q&amp;A)
      </div>
    </div>
  </SlideShell>
);

export const meta: SlideMeta = {
  title: 'Efek ELIZA Modern: Ilusi Empati di Era AI',
  createdAt: '2026-11-29T14:56:48.299Z',
};

export const notes: (string | undefined)[] = [
  'Buka presentasi dengan pertanyaan reflektif: pernahkah audiens mengucapkan terima kasih atau merasa tidak enak hati pada chatbot AI? Perkenalkan topik Efek ELIZA Modern.',
  'Ceritakan eksperimen Joseph Weizenbaum di MIT pada 1966. Tekankan paradoksnya: bahkan sekretaris Weizenbaum sendiri meminta ditinggalkan berdua dengan program teks sederhana ini.',
  'Jelaskan definisi antropomorfisme AI dan bagaimana lonjakan dari skrip berbasis aturan ke Large Language Model (LLM) memperkuat ilusi tersebut secara drastis.',
  'Uraikan tiga mekanisme psikologis utama: deteksi agensi hiperaktif, isyarat sosial bahasa seperti indikator mengetik, dan teori CASA dari Clifford Nass.',
  'Tunjukkan tiga pemicu khas era AI generatif: fluency heuristic, memori kontekstual, dan artificial empathy yang bisa memicu respons biologis layaknya interaksi manusia.',
  'Masuk ke dampak negatif pertama: risiko kognitif. Nada bicara yang ramah dan meyakinkan membuat halusinasi AI lebih mudah dipercaya tanpa verifikasi.',
  'Lanjutkan ke risiko emosional: ketimpangan antara keterikatan manusia dengan kalkulasi statistik mesin, serta potensi kerentanan terhadap manipulasi komersial atau data.',
  'Berikan contoh konkret yang dekat dengan audiens: kasus insinyur Google dengan LaMDA tahun 2022, serta kebiasaan sehari-hari kita saat berbicara dengan asisten AI.',
  'Tawarkan solusi dua arah: desain etis dari sisi pengembang (transparansi) dan literasi psikologis dari sisi pengguna (memisahkan pemrosesan bahasa dan empati).',
  'Tutup dengan kutipan utama dan pesan kunci bahwa kerentanan terbesar lahir dari kebutuhan manusia untuk dipahami. Persilakan audiens masuk ke sesi tanya jawab.',
];

export default [
  Slide01Cover,
  Slide02Sejarah1966,
  Slide03Antropomorfisme,
  Slide04MekanismePsikologis,
  Slide05PemicuGenAI,
  Slide06RisikoKognitif,
  Slide07RisikoEmosional,
  Slide08ContohNyata,
  Slide09LiterasiPsikologis,
  Slide10Penutup,
] satisfies Page[];
