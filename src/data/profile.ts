/**
 * Single source of truth for Nana's portfolio content.
 * Only facts supplied by Nana live here. Anything not yet confirmed is
 * left out and flagged with `todo: true` / TODO(konfirmasi) so it is never guessed.
 *
 * PRIVACY: never add NPM / student ID, home address, or personal phone number.
 */

export const profile = {
  fullName: 'Selvianna Devina Aulia Putri',
  nickname: 'Nana',
  status: 'Mahasiswi Kebidanan',
  institution: 'Institut Kesehatan Rajawali',
  portrait: {
    src: '/nana-portrait.jpeg',
    alt: 'Potret Nana',
    // Source photo is landscape; this keeps her and the mirror in the 4:5 crop.
    position: '48% center',
  },
};

/** Public contact / social links. Add only links Nana wants public. Empty = section shows none. */
export interface ContactLink {
  label: string;
  href: string;
}
// TODO(konfirmasi): isi dengan tautan publik yang tersedia, contoh:
// { label: 'Instagram', href: 'https://instagram.com/...' }
// { label: 'Email', href: 'mailto:...' }
// { label: 'Wattpad', href: 'https://www.wattpad.com/user/...' }
export const contactLinks: ContactLink[] = [];

export interface JourneyItem {
  title: string;
  detail?: string;
  /** true = periode / jabatan / deskripsi belum dikonfirmasi */
  todo?: boolean;
}
export interface JourneyChapter {
  label: string;
  title: string;
  intro: string;
  items: JourneyItem[];
}

// Not chronological on purpose: dates and order were not provided.
export const journey: JourneyChapter[] = [
  {
    label: 'Belajar',
    title: 'Tempat aku bertumbuh',
    intro: 'Dua bangku belajar yang membentuk caraku melihat dunia.',
    items: [
      { title: 'Program Studi Kebidanan', detail: 'Institut Kesehatan Rajawali · sedang ditempuh' },
      { title: 'Madrasah Diniyah', detail: 'Lulusan terbaik' },
    ],
  },
  {
    label: 'Berorganisasi',
    title: 'Belajar bersama orang lain',
    intro: 'Organisasi yang pernah kuikuti.',
    items: [
      // TODO(konfirmasi): periode, jabatan, dan deskripsi tiap organisasi
      { title: 'OSIS', todo: true },
      { title: 'PMR', todo: true },
      { title: 'Science Club', todo: true },
    ],
  },
  {
    label: 'Bergerak',
    title: 'Pengalaman kegiatan',
    intro: 'Kegiatan yang membawaku turun langsung belajar.',
    items: [
      // TODO(konfirmasi): periode, peran, dan deskripsi kegiatan
      { title: 'Rajawali Emergency Team', todo: true },
    ],
  },
];

export interface Achievement {
  kind: 'Penghargaan' | 'Sertifikat' | 'Prestasi';
  title: string;
  year?: string;
  /** Public path of the certificate/photo. Missing file => clear placeholder. */
  image?: string;
  placeholderLabel: string;
}
// To add a real file: put it in /public/certificates/ with the filename below.
export const achievements: Achievement[] = [
  {
    kind: 'Penghargaan',
    title: 'Best Staff Kominfo',
    year: '2026',
    image: '/certificates/best-staff-kominfo-2026.jpg',
    placeholderLabel: 'Berkas penghargaan belum ditambahkan',
  },
  {
    kind: 'Sertifikat',
    title: 'Sertifikat Damkar',
    year: '2026',
    image: '/certificates/damkar-2026.jpg',
    placeholderLabel: 'Berkas sertifikat belum ditambahkan',
  },
  {
    kind: 'Prestasi',
    title: 'Lulusan Terbaik Madrasah Diniyah',
    image: '/certificates/madrasah-diniyah.jpg',
    placeholderLabel: 'Dokumentasi belum ditambahkan',
  },
];

export interface Interest {
  title: string;
  note: string;
}
export const interests: Interest[] = [
  { title: 'Membaca', note: 'terutama cerita bergenre romance' },
  { title: 'Menulis', note: 'Wattpad termasuk dunia yang kusuka' },
  { title: 'Fotografi', note: 'menangkap momen lewat kamera' },
  { title: 'Musik', note: 'Shawn Mendes' },
];

export interface LensPhoto {
  src: string;
  alt: string;
  position?: string;
}
// To update: replace the files in /public (same names) or edit this list.
export const lensPhotos: LensPhoto[] = [
  { src: '/photo-01.jpeg', alt: 'Langit senja yang gelap dengan bulan sabit kecil dan tulisan “I see the pretty moon.”', position: 'center 80%' },
  { src: '/photo-02.jpeg', alt: 'Langit berawan dengan semburat merah muda, ungu, dan biru', position: 'center 40%' },
  { src: '/photo-03.jpeg', alt: 'Langit senja jingga kemerahan di atas siluet atap rumah', position: 'center 50%' },
  { src: '/photo-04.jpeg', alt: 'Pelangi melengkung di atas lapangan rumput dan deretan rumah', position: 'center 55%' },
];
