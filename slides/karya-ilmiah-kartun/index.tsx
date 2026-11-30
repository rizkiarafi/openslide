import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { ReactNode } from 'react';
import bgMint from './assets/bg-mint.svg';
import bgPink from './assets/bg-pink.svg';
import bgPurple from './assets/bg-purple.svg';
import bgSky from './assets/bg-sky.svg';
import bgSun from './assets/bg-sun.svg';

export const design: DesignSystem = {
  palette: { bg: '#FFF3B0', text: '#2B2D42', accent: '#FF5E5B' },
  fonts: {
    display: '"Chalkboard SE", "Comic Sans MS", "Trebuchet MS", system-ui, sans-serif',
    body: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif',
  },
  typeScale: { hero: 170, body: 34 },
  radius: 28,
};

const ink = '#2B2D42';
const red = '#FF5E5B';
const blue = '#3A86FF';
const yellow = '#FFD23F';
const green = '#2EC4B6';
const purple = '#8338EC';
const pink = '#FF70A6';
const orange = '#FF9F1C';

const onColor = (c: string) => (c === blue || c === purple || c === red ? '#fff' : ink);

const Frame = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      backgroundColor: 'var(--osd-bg)',
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      padding: '64px 110px 56px',
      display: 'flex',
      flexDirection: 'column',
      gap: 26,
    }}
  >
    {children}
  </div>
);

const Heading = ({ no, color, children }: { no: number; color: string; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
    <div
      style={{
        flex: 'none',
        width: 92,
        height: 92,
        borderRadius: '50%',
        background: color,
        color: onColor(color),
        border: `6px solid ${ink}`,
        boxShadow: `6px 6px 0 ${ink}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 48,
        fontWeight: 900,
      }}
    >
      {no}
    </div>
    <h2
      style={{
        margin: 0,
        background: '#fff',
        border: `6px solid ${ink}`,
        borderRadius: 28,
        boxShadow: `8px 8px 0 ${color}`,
        padding: '8px 34px',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 900,
        lineHeight: 1.2,
      }}
    >
      {children}
    </h2>
  </div>
);

const Tile = ({
  color,
  badge,
  title,
  size = 32,
  children,
}: {
  color: string;
  badge?: string | number;
  title?: string;
  size?: number;
  children?: ReactNode;
}) => (
  <div
    style={{
      background: '#fff',
      border: `6px solid ${ink}`,
      borderRadius: 28,
      boxShadow: `8px 8px 0 ${color}`,
      padding: '18px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      boxSizing: 'border-box',
    }}
  >
    {badge !== undefined && (
      <div
        style={{
          flex: 'none',
          width: 70,
          height: 70,
          borderRadius: '50%',
          background: color,
          color: onColor(color),
          border: `5px solid ${ink}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 36,
          fontWeight: 900,
        }}
      >
        {badge}
      </div>
    )}
    <div style={{ fontSize: size, lineHeight: 1.35 }}>
      {title && <div style={{ fontWeight: 900, fontSize: size + 4 }}>{title}</div>}
      {children && <div>{children}</div>}
    </div>
  </div>
);

const Banner = ({ color, children }: { color: string; children: ReactNode }) => (
  <div
    style={{
      background: color,
      color: onColor(color),
      border: `6px solid ${ink}`,
      borderRadius: 28,
      boxShadow: `8px 8px 0 ${ink}`,
      padding: '14px 32px',
      fontSize: 34,
      fontWeight: 800,
      lineHeight: 1.3,
    }}
  >
    {children}
  </div>
);

const Panel = ({
  color,
  title,
  children,
}: {
  color: string;
  title: string;
  children: ReactNode;
}) => (
  <div
    style={{
      background: '#fff',
      border: `6px solid ${ink}`,
      borderRadius: 32,
      boxShadow: `10px 10px 0 ${color}`,
      padding: '0 0 26px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        background: color,
        color: onColor(color),
        borderBottom: `6px solid ${ink}`,
        padding: '12px 30px',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 42,
        fontWeight: 900,
      }}
    >
      {title}
    </div>
    <div
      style={{
        padding: '18px 30px 0',
        fontSize: 31,
        lineHeight: 1.4,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      {children}
    </div>
  </div>
);

const Pt = ({ color, children }: { color: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
    <div
      style={{
        flex: 'none',
        width: 22,
        height: 22,
        marginTop: 11,
        borderRadius: '50%',
        background: color,
        border: `4px solid ${ink}`,
      }}
    />
    <div>{children}</div>
  </div>
);

const grid = (cols: string, gap = 24) =>
  ({ display: 'grid', gridTemplateColumns: cols, gap, alignItems: 'stretch' }) as const;

/* 1 — Cover */
const Cover: Page = () => (
  <Frame bg={bgSky}>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34 }}>
      <div
        style={{
          alignSelf: 'flex-start',
          background: yellow,
          border: `6px solid ${ink}`,
          borderRadius: 999,
          padding: '8px 36px',
          fontSize: 34,
          fontWeight: 900,
          letterSpacing: '0.12em',
          boxShadow: `6px 6px 0 ${ink}`,
        }}
      >
        📚 BAHASA INDONESIA
      </div>
      <h1
        style={{
          margin: 0,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 900,
          lineHeight: 1.05,
          color: '#fff',
          WebkitTextStroke: `10px ${ink}`,
          paintOrder: 'stroke fill',
          textShadow: `10px 10px 0 ${red}`,
        }}
      >
        KARYA ILMIAH
      </h1>
      <Banner color="#fff">
        Pengertian, karakteristik, tujuan, jenis, dan sistematika penulisan
      </Banner>
      <div style={{ ...grid('1fr 1fr', 24), marginTop: 6 }}>
        <Tile color={red} size={30} title="Mata Kuliah">Bahasa Indonesia</Tile>
        <Tile color={green} size={30} title="Nama">…………………………</Tile>
        <Tile color={purple} size={30} title="NIM">…………………………</Tile>
        <Tile color={orange} size={30} title="Program Studi">…………………………</Tile>
      </div>
    </div>
  </Frame>
);

/* 2 — Pengertian */
const Pengertian: Page = () => (
  <Frame bg={bgSun}>
    <Heading no={2} color={red}>Pengertian Karya Ilmiah</Heading>
    <Banner color="#fff">
      Karya ilmiah adalah tulisan yang disusun berdasarkan hasil pemikiran, penelitian,
      pengamatan, atau kajian terhadap suatu permasalahan.
    </Banner>
    <div style={grid('1fr 1fr', 24)}>
      <Tile color={blue} badge="🔬" size={34}>Menggunakan metode ilmiah.</Tile>
      <Tile color={green} badge="🧩" size={34}>Disusun secara sistematis, objektif, dan logis.</Tile>
      <Tile color={orange} badge="✅" size={34}>Kebenarannya dapat dipertanggungjawabkan.</Tile>
      <Tile color={pink} badge="💡" size={34}>
        Bertujuan mengembangkan ilmu pengetahuan dan memberikan solusi terhadap permasalahan.
      </Tile>
    </div>
  </Frame>
);

/* 3 — Unsur */
const Unsur: Page = () => (
  <Frame bg={bgMint}>
    <Heading no={3} color={green}>Unsur-Unsur Karya Ilmiah</Heading>
    <div style={grid('1fr 1fr 1fr', 26)}>
      <Tile color={red} badge={1} title="Faktual" size={30}>Berdasarkan fakta dan data.</Tile>
      <Tile color={blue} badge={2} title="Objektif" size={30}>
        Tidak didasarkan pada kepentingan atau perasaan pribadi.
      </Tile>
      <Tile color={yellow} badge={3} title="Logis" size={30}>Memiliki penalaran yang masuk akal.</Tile>
      <Tile color={purple} badge={4} title="Sistematis" size={30}>
        Disusun berdasarkan struktur yang teratur.
      </Tile>
      <Tile color={orange} badge={5} title="Dapat Dipertanggungjawabkan" size={30}>
        Memiliki dasar dan sumber yang jelas.
      </Tile>
      <Tile color={pink} badge={6} title="Metodis" size={30}>
        Menggunakan metode penelitian yang sesuai.
      </Tile>
    </div>
  </Frame>
);

/* 4 — Tujuan */
const Tujuan: Page = () => (
  <Frame bg={bgPink}>
    <Heading no={4} color={purple}>Tujuan Penulisan Karya Ilmiah</Heading>
    <Tile color={red} badge="📈" size={38}>Mengembangkan ilmu pengetahuan.</Tile>
    <Tile color={blue} badge="🛠️" size={38}>Memecahkan permasalahan berdasarkan kajian ilmiah.</Tile>
    <Tile color={yellow} badge="🧪" size={38}>Menguji dan mengembangkan teori.</Tile>
    <Tile color={green} badge="📢" size={38}>Menyampaikan informasi dan hasil penelitian.</Tile>
    <Tile color={orange} badge="🧠" size={38}>
      Melatih kemampuan berpikir kritis, analitis, dan sistematis.
    </Tile>
  </Frame>
);

/* 5 — Ciri */
const Ciri: Page = () => (
  <Frame bg={bgPurple}>
    <Heading no={5} color={orange}>Ciri-Ciri Karya Ilmiah</Heading>
    <div style={grid('1fr 1fr', 26)}>
      <Tile color={red} badge="🇮🇩" size={34}>Menggunakan bahasa Indonesia baku.</Tile>
      <Tile color={blue} badge="🔤" size={34}>Menggunakan istilah ilmiah sesuai bidang kajian.</Tile>
      <Tile color={green} badge="📖" size={34}>Memiliki sumber referensi yang jelas.</Tile>
      <Tile color={pink} badge="🚫" size={34}>Tidak mengandung plagiarisme.</Tile>
      <Tile color={yellow} badge="🗂️" size={34}>Memiliki struktur dan sistematika yang jelas.</Tile>
      <Tile color={purple} badge="⚖️" size={34}>Argumentasi didukung oleh fakta dan bukti.</Tile>
    </div>
  </Frame>
);

/* 6 — Jenis */
const JenisRow = ({ color, name, children }: { color: string; name: string; children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 26,
      background: '#fff',
      border: `6px solid ${ink}`,
      borderRadius: 28,
      boxShadow: `8px 8px 0 ${color}`,
      padding: '14px 26px',
    }}
  >
    <div
      style={{
        flex: 'none',
        width: 330,
        textAlign: 'center',
        background: color,
        color: onColor(color),
        border: `5px solid ${ink}`,
        borderRadius: 999,
        padding: '8px 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 40,
        fontWeight: 900,
      }}
    >
      {name}
    </div>
    <div style={{ fontSize: 32, lineHeight: 1.35 }}>{children}</div>
  </div>
);

const Jenis: Page = () => (
  <Frame bg={bgSky}>
    <Heading no={6} color={blue}>Jenis-Jenis Karya Ilmiah</Heading>
    <JenisRow color={red} name="Makalah">Membahas suatu topik berdasarkan kajian atau analisis.</JenisRow>
    <JenisRow color={yellow} name="Artikel ilmiah">
      Menyampaikan hasil penelitian atau kajian dalam format artikel.
    </JenisRow>
    <JenisRow color={green} name="Skripsi">
      Karya ilmiah sebagai salah satu syarat penyelesaian program S1.
    </JenisRow>
    <JenisRow color={pink} name="Tesis">Karya ilmiah pada jenjang S2.</JenisRow>
    <JenisRow color={purple} name="Disertasi">
      Karya ilmiah pada jenjang S3 yang diharapkan memberikan kontribusi orisinal terhadap ilmu
      pengetahuan.
    </JenisRow>
  </Frame>
);

/* 7 — Sistematika */
const Sistematika: Page = () => (
  <Frame bg={bgSun}>
    <Heading no={7} color={red}>Sistematika Karya Ilmiah</Heading>
    <div style={grid('1fr 1.45fr 0.8fr', 28)}>
      <Panel color={blue} title="Bagian Awal">
        <Pt color={blue}>Halaman judul</Pt>
        <Pt color={blue}>Lembar pengesahan</Pt>
        <Pt color={blue}>Pernyataan keaslian</Pt>
        <Pt color={blue}>Abstrak</Pt>
        <Pt color={blue}>Kata pengantar</Pt>
        <Pt color={blue}>Daftar isi</Pt>
        <Pt color={blue}>Daftar tabel dan gambar</Pt>
      </Panel>
      <Panel color={red} title="Bagian Utama">
        <Pt color={red}>BAB I: Pendahuluan</Pt>
        <Pt color={red}>BAB II: Tinjauan Pustaka / Landasan Teori</Pt>
        <Pt color={red}>BAB III: Metodologi Penelitian</Pt>
        <Pt color={red}>BAB IV: Hasil dan Pembahasan</Pt>
        <Pt color={red}>BAB V: Penutup</Pt>
      </Panel>
      <Panel color={green} title="Bagian Akhir">
        <Pt color={green}>Daftar pustaka</Pt>
        <Pt color={green}>Lampiran</Pt>
      </Panel>
    </div>
  </Frame>
);

/* 8 — BAB I */
const Bab1: Page = () => (
  <Frame bg={bgMint}>
    <Heading no={8} color={red}>BAB I — Pendahuluan</Heading>
    <Banner color="#fff">Fungsi: menjelaskan permasalahan dan alasan penelitian dilakukan.</Banner>
    <div style={grid('1fr 1fr', 24)}>
      <Tile color={red} badge={1} title="Latar Belakang" size={28}>
        Menjelaskan fenomena, permasalahan, fakta pendukung, dan urgensi penelitian.
      </Tile>
      <Tile color={blue} badge={2} title="Rumusan Masalah" size={28}>
        Pertanyaan yang ingin dijawab melalui penelitian.
      </Tile>
      <Tile color={yellow} badge={3} title="Tujuan Penelitian" size={28}>
        Hasil yang ingin dicapai.
      </Tile>
      <Tile color={green} badge={4} title="Manfaat Penelitian" size={28}>
        Kontribusi teoretis dan praktis.
      </Tile>
      <Tile color={purple} badge={5} title="Batasan Masalah" size={28}>
        Membatasi ruang lingkup penelitian.
      </Tile>
      <Tile color={orange} badge={6} title="Sistematika Penulisan" size={28}>
        Gambaran isi setiap bab.
      </Tile>
    </div>
  </Frame>
);

/* 9 — BAB II */
const Bab2: Page = () => (
  <Frame bg={bgPink}>
    <Heading no={9} color={blue}>BAB II — Tinjauan Pustaka / Landasan Teori</Heading>
    <Banner color="#fff">Fungsi: memberikan fondasi ilmiah bagi penelitian.</Banner>
    <div style={grid('1fr 1fr', 26)}>
      <Tile color={blue} badge={1} title="Landasan Teori" size={30}>
        Menjelaskan teori dan konsep yang relevan.
      </Tile>
      <Tile color={green} badge={2} title="Penelitian Terdahulu" size={30}>
        Mengkaji penelitian sebelumnya dan menemukan perbedaan atau celah penelitian.
      </Tile>
      <Tile color={yellow} badge={3} title="Kerangka Pemikiran" size={30}>
        Menggambarkan hubungan logis antara teori, permasalahan, dan variabel.
      </Tile>
      <Tile color={red} badge={4} title="Hipotesis Penelitian" size={30}>
        Dugaan sementara yang akan diuji, apabila diperlukan.
      </Tile>
    </div>
  </Frame>
);

/* 10 — BAB III */
const Chip = ({ color, children }: { color: string; children: ReactNode }) => (
  <div
    style={{
      background: color,
      color: onColor(color),
      border: `5px solid ${ink}`,
      borderRadius: 999,
      padding: '10px 22px',
      fontSize: 30,
      fontWeight: 800,
      textAlign: 'center',
      boxShadow: `5px 5px 0 ${ink}`,
    }}
  >
    {children}
  </div>
);

const Bab3: Page = () => (
  <Frame bg={bgSun}>
    <Heading no={10} color={purple}>BAB III — Metodologi Penelitian</Heading>
    <Banner color="#fff">Fungsi: menjelaskan bagaimana penelitian dilaksanakan.</Banner>
    <div style={grid('1fr 1fr 1fr', 20)}>
      <Chip color={red}>1. Jenis dan Pendekatan</Chip>
      <Chip color={yellow}>2. Objek dan Subjek</Chip>
      <Chip color={green}>3. Populasi dan Sampel</Chip>
      <Chip color={blue}>4. Pengumpulan Data</Chip>
      <Chip color={pink}>5. Analisis Data</Chip>
      <Chip color={orange}>6. Prosedur Penelitian</Chip>
    </div>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 900 }}>
      Pendekatan penelitian:
    </div>
    <div style={grid('1fr 1fr 1fr', 24)}>
      <Tile color={blue} title="Kuantitatif" size={28}>Menggunakan data numerik dan statistik.</Tile>
      <Tile color={green} title="Kualitatif" size={28}>
        Memahami fenomena melalui data nonnumerik.
      </Tile>
      <Tile color={purple} title="Mixed Methods" size={28}>
        Menggabungkan pendekatan kuantitatif dan kualitatif.
      </Tile>
    </div>
  </Frame>
);

/* 11 — BAB IV */
const Bab4: Page = () => (
  <Frame bg={bgSky}>
    <Heading no={11} color={green}>BAB IV — Hasil dan Pembahasan</Heading>
    <Banner color="#fff">Fungsi: menyajikan temuan penelitian dan menjelaskan maknanya.</Banner>
    <div style={grid('1fr 1fr', 20)}>
      <Chip color={red}>1. Gambaran Umum Objek Penelitian</Chip>
      <Chip color={yellow}>2. Hasil Penelitian</Chip>
      <Chip color={blue}>3. Analisis Data</Chip>
      <Chip color={pink}>4. Pembahasan</Chip>
    </div>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 900 }}>
      Media penyajian hasil:
    </div>
    <div style={grid('1fr 1fr 1fr', 20)}>
      <Tile color={blue} badge="📋" size={30}>Tabel</Tile>
      <Tile color={red} badge="📊" size={30}>Grafik</Tile>
      <Tile color={green} badge="🔀" size={30}>Diagram</Tile>
      <Tile color={yellow} badge="🔢" size={30}>Statistik</Tile>
      <Tile color={purple} badge="🎤" size={30}>Hasil wawancara</Tile>
      <Tile color={orange} badge="📷" size={30}>Dokumentasi</Tile>
    </div>
  </Frame>
);

/* 12 — Hasil vs Pembahasan */
const Banding: Page = () => (
  <Frame bg={bgPurple}>
    <Heading no={12} color={pink}>Perbedaan Hasil Penelitian dan Pembahasan</Heading>
    <div style={{ ...grid('1fr 1fr', 40), position: 'relative' }}>
      <Panel color={blue} title="Hasil Penelitian">
        <Pt color={blue}>Menyajikan apa yang ditemukan.</Pt>
        <Pt color={blue}>Berorientasi pada data.</Pt>
        <Pt color={blue}>Dapat berupa tabel, grafik, atau hasil wawancara.</Pt>
      </Panel>
      <Panel color={red} title="Pembahasan">
        <Pt color={red}>Menjelaskan makna hasil penelitian.</Pt>
        <Pt color={red}>Menginterpretasikan temuan.</Pt>
        <Pt color={red}>Menghubungkan hasil dengan teori dan penelitian terdahulu.</Pt>
        <Pt color={red}>Menjelaskan kemungkinan penyebab dan implikasi temuan.</Pt>
      </Panel>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 110,
          marginLeft: -48,
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: yellow,
          border: `6px solid ${ink}`,
          boxShadow: `5px 5px 0 ${ink}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 40,
          fontWeight: 900,
        }}
      >
        VS
      </div>
    </div>
  </Frame>
);

/* 13 — BAB V */
const Bab5: Page = () => (
  <Frame bg={bgMint}>
    <Heading no={13} color={orange}>BAB V — Penutup</Heading>
    <Banner color="#fff">
      Fungsi: mengakhiri penelitian dengan memberikan jawaban dan rekomendasi.
    </Banner>
    <div style={grid('1fr 1fr', 36)}>
      <Panel color={green} title="1. Kesimpulan">
        <Pt color={green}>Menjawab rumusan masalah.</Pt>
        <Pt color={green}>Berdasarkan hasil penelitian.</Pt>
        <Pt color={green}>Tidak memasukkan data atau klaim baru.</Pt>
      </Panel>
      <Panel color={purple} title="2. Saran">
        <Pt color={purple}>Memberikan rekomendasi berdasarkan hasil penelitian.</Pt>
        <Pt color={purple}>
          Dapat ditujukan kepada mahasiswa, dosen, institusi, dan peneliti selanjutnya.
        </Pt>
      </Panel>
    </div>
  </Frame>
);

/* 14 — Awal & Akhir */
const AwalAkhir: Page = () => (
  <Frame bg={bgPink}>
    <Heading no={14} color={purple}>Bagian Awal dan Bagian Akhir</Heading>
    <div style={grid('1.5fr 1fr', 32)}>
      <Panel color={blue} title="Bagian Awal">
        <Pt color={blue}><b>Halaman judul:</b> identitas dan judul penelitian.</Pt>
        <Pt color={blue}><b>Lembar pengesahan:</b> persetujuan pihak berwenang.</Pt>
        <Pt color={blue}><b>Pernyataan keaslian:</b> menjamin orisinalitas karya.</Pt>
        <Pt color={blue}><b>Abstrak:</b> ringkasan keseluruhan penelitian.</Pt>
        <Pt color={blue}><b>Kata pengantar:</b> pengantar dan ucapan terima kasih.</Pt>
        <Pt color={blue}><b>Daftar isi, tabel, dan gambar.</b></Pt>
      </Panel>
      <Panel color={red} title="Bagian Akhir">
        <Pt color={red}><b>Daftar Pustaka:</b> seluruh sumber yang dirujuk.</Pt>
        <Pt color={red}><b>Lampiran:</b> dokumen pendukung penelitian.</Pt>
      </Panel>
    </div>
  </Frame>
);

/* 15 — Alur berpikir */
const Alur: Page = () => (
  <Frame bg={bgSky}>
    <Heading no={15} color={red}>Alur Berpikir dalam Menyusun Karya Ilmiah</Heading>
    <div style={grid('1fr 1fr 1fr 1fr', 22)}>
      <Tile color={red} badge={1} size={28}>Mengidentifikasi permasalahan.</Tile>
      <Tile color={orange} badge={2} size={28}>Menentukan latar belakang dan rumusan masalah.</Tile>
      <Tile color={yellow} badge={3} size={28}>Mempelajari teori dan penelitian terdahulu.</Tile>
      <Tile color={green} badge={4} size={28}>Menentukan metodologi penelitian.</Tile>
      <Tile color={blue} badge={5} size={28}>Mengumpulkan dan menganalisis data.</Tile>
      <Tile color={purple} badge={6} size={28}>Menyusun hasil dan pembahasan.</Tile>
      <Tile color={pink} badge={7} size={28}>Menarik kesimpulan dan memberikan saran.</Tile>
      <div
        style={{
          background: yellow,
          border: `6px solid ${ink}`,
          borderRadius: 28,
          boxShadow: `8px 8px 0 ${ink}`,
          padding: '18px 24px',
          fontSize: 28,
          lineHeight: 1.35,
        }}
      >
        <div style={{ fontWeight: 900, fontSize: 32 }}>⭐ Prinsip utama</div>
        Seluruh bab harus saling berkaitan dan menjawab tujuan penelitian.
      </div>
    </div>
  </Frame>
);

/* 16 — Kesalahan umum */
const Salah: Page = () => (
  <Frame bg={bgSun}>
    <Heading no={16} color={red}>Kesalahan Umum dalam Penulisan Karya Ilmiah</Heading>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Tile color={red} badge="❌" size={32}>Menentukan judul tanpa memahami permasalahan.</Tile>
      <Tile color={orange} badge="❌" size={32}>Menggunakan referensi yang tidak kredibel.</Tile>
      <Tile color={yellow} badge="❌" size={32}>Menulis berdasarkan opini tanpa bukti.</Tile>
      <Tile color={pink} badge="❌" size={32}>Rumusan masalah tidak sesuai dengan tujuan penelitian.</Tile>
      <Tile color={purple} badge="❌" size={32}>Pembahasan hanya mengulang hasil penelitian.</Tile>
      <Tile color={blue} badge="❌" size={32}>Kesimpulan tidak berdasarkan hasil penelitian.</Tile>
      <Tile color={green} badge="❌" size={32}>
        Tidak mencantumkan sumber referensi atau melakukan plagiarisme.
      </Tile>
    </div>
  </Frame>
);

/* 17 — Kesimpulan */
const Simpul: Page = () => (
  <Frame bg={bgPurple}>
    <Heading no={17} color={green}>Kesimpulan Materi</Heading>
    <div style={grid('1fr 1fr', 26)}>
      <Tile color={red} badge="🎓" size={29}>
        Karya ilmiah merupakan tulisan yang disusun berdasarkan metode dan prinsip ilmiah.
      </Tile>
      <Tile color={blue} badge="🔍" size={29}>
        Memiliki karakteristik objektif, logis, sistematis, dan dapat dipertanggungjawabkan.
      </Tile>
      <Tile color={yellow} badge="📄" size={29}>
        Memiliki berbagai bentuk: makalah, artikel ilmiah, skripsi, tesis, dan disertasi.
      </Tile>
      <Tile color={green} badge="🏗️" size={29}>
        Struktur lima bab: pendahuluan, tinjauan pustaka, metodologi, hasil dan pembahasan,
        serta penutup.
      </Tile>
      <Tile color={pink} badge="🔗" size={29}>Setiap bab memiliki fungsi yang saling berkaitan.</Tile>
      <Tile color={orange} badge="🏆" size={29}>
        Kualitas ditentukan oleh ketepatan metode, kekuatan argumentasi, dan validitas bukti.
      </Tile>
    </div>
  </Frame>
);

/* 18 — Evaluasi */
const Evaluasi: Page = () => (
  <Frame bg={bgMint}>
    <Heading no={18} color={blue}>Evaluasi dan Diskusi</Heading>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Tile color={red} badge={1} size={32}>Apa perbedaan utama karya ilmiah dengan tulisan opini?</Tile>
      <Tile color={yellow} badge={2} size={32}>Mengapa BAB II penting dalam sebuah penelitian?</Tile>
      <Tile color={green} badge={3} size={32}>Apa perbedaan hasil penelitian dan pembahasan?</Tile>
      <Tile color={purple} badge={4} size={32}>Mengapa kesimpulan harus menjawab rumusan masalah?</Tile>
      <Tile color={orange} badge={5} size={32}>
        Bagaimana memastikan sebuah karya ilmiah dapat dipertanggungjawabkan?
      </Tile>
    </div>
    <div
      style={{
        alignSelf: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 84,
        fontWeight: 900,
        color: '#fff',
        WebkitTextStroke: `8px ${ink}`,
        paintOrder: 'stroke fill',
        textShadow: `7px 7px 0 ${red}`,
        lineHeight: 1.1,
      }}
    >
      🎉 Terima Kasih 🎉
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: 'Karya Ilmiah (Kartun)',
  createdAt: '2026-11-30T12:22:00.871Z',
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
  Banding,
  Bab5,
  AwalAkhir,
  Alur,
  Salah,
  Simpul,
  Evaluasi,
] satisfies Page[];
