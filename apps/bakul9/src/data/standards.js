/**
 * Bakul 9 standards vocabulary.
 * Terms follow "Pedoman Bahasa: Lembaga Rating DSS (Draft)".
 * No numeric scores or thresholds exist: none were defined by the brief.
 */

export const LEVELS = [
  {
    id: 'mampir',
    name: 'Layak Mampir',
    stars: 1,
    line: 'Kalau sedang lewat, berhenti.',
    body: 'Tempat yang memenuhi standar kami dan pantas didatangi saat berada di sekitarnya.',
  },
  {
    id: 'belok',
    name: 'Layak Belok',
    stars: 2,
    line: 'Pantas memutar sedikit.',
    body: 'Hidangannya sepadan dengan jalan yang sedikit lebih jauh.',
  },
  {
    id: 'dikejar',
    name: 'Layak Dikejar',
    stars: 3,
    line: 'Pantas jadi alasan perjalanan.',
    body: 'Tingkat tertinggi. Tempat yang layak didatangi dengan sengaja, dari kota lain sekalipun.',
  },
];

export const levelById = (id) => LEVELS.find((l) => l.id === id);

/** The 9 assessment criteria, in the order supplied in the brief.
 *  `short` is a one-line version for compact layouts (the About page). */
export const CRITERIA = [
  { id: 'rasa', n: 1, name: 'Rasa autentik', short: 'Setia pada pakem daerah asal hidangannya.', body: 'Rasa yang setia pada asal hidangannya. Penilai membandingkan dengan pakem daerah, lalu mencatat bila ada penyimpangan.' },
  { id: 'bumbu', n: 2, name: 'Teknik mengolah bumbu', short: 'Bumbu ditumis sampai matang dan tidak langu.', body: 'Cara bumbu dihaluskan dan ditumis sampai matang. Bumbu yang matang tidak meninggalkan rasa langu.' },
  { id: 'keunikan', n: 3, name: 'Keunikan', short: 'Resep keluarga, bahan lokal, atau cara masak yang jarang ditemukan.', body: 'Hal yang hanya ditemukan di tempat itu. Resep keluarga, bahan lokal, atau cara masak yang jarang dipakai lagi.' },
  { id: 'kesegaran', n: 4, name: 'Kesegaran bahan', short: 'Daging, sayur, dan rempah yang dipakai hari itu.', body: 'Daging, sayur, dan rempah yang dipakai hari itu. Penilai memeriksa tekstur dan aromanya.' },
  { id: 'tampilan', n: 5, name: 'Tampilan', short: 'Penyajian rapi dan jujur, sesuai yang tertulis di menu.', body: 'Penyajian yang rapi dan jujur. Hidangan datang seperti yang tertulis di menu.' },
  { id: 'porsi', n: 6, name: 'Porsi', short: 'Sesuai harga, untuk makan sendiri maupun berbagi.', body: 'Porsi yang sesuai harga. Kami mencatat porsi untuk satu orang dan porsi untuk berbagi.' },
  { id: 'harga', n: 7, name: 'Harga', short: 'Wajar untuk bahan dan tenaga yang dipakai.', body: 'Harga yang wajar untuk bahan dan tenaga yang dipakai. Setiap makanan kami bayar sendiri.' },
  { id: 'pelayanan', n: 8, name: 'Pelayanan', short: 'Cara tamu disambut dan dilayani, juga pada jam ramai.', body: 'Cara tamu disambut dan dilayani, termasuk pada jam paling ramai.' },
  { id: 'kebersihan', n: 9, name: 'Kebersihan', short: 'Dapur dan alat makan, dilihat dari kursi tamu.', body: 'Dapur yang terlihat, alat makan, dan area makan. Penilai memeriksa dari kursi tamu.' },
];

/** The 9 criteria in their three places (2 + 3 + 4), as on the About page.
 *  Articles list them from the plate outwards: rasa, meja, ruang makan. */
export const CRITERIA_GROUPS = [
  { name: 'Di dalam rasa', ids: ['rasa', 'bumbu', 'keunikan', 'kesegaran'] },
  { name: 'Di atas meja', ids: ['tampilan', 'porsi', 'harga'] },
  { name: 'Di ruang makan', ids: ['pelayanan', 'kebersihan'] },
];

/** Dining collections ("Mau makan sama siapa?"). */
export const COLLECTIONS = [
  {
    id: 'keluarga',
    name: 'Makan Bersama Keluarga',
    short: 'Keluarga',
    image: 'mejaBerbagi',
    imageAlt: 'Beberapa piring lauk dan nasi di atas meja, dilihat dari atas, siap dibagi',
    line: 'Meja besar, menu untuk berbagi, dan catatan reservasi grup.',
    intro: 'Untuk makan bersama lebih dari empat orang. Kami mencatat ukuran meja terbesar, hidangan yang enak dibagi, dan kapan reservasi grup perlu dibuat.',
    watch: [
      { label: 'Meja besar', body: 'Jumlah kursi terbanyak dalam satu meja, dan apakah meja bisa digabung.' },
      { label: 'Menu untuk berbagi', body: 'Hidangan yang datang dalam porsi besar atau mudah dibagi di tengah meja.' },
      { label: 'Reservasi grup', body: 'Kapan perlu memesan tempat, dan berapa hari sebelumnya.' },
    ],
  },
  {
    id: 'berdua',
    name: 'Makan Berdua',
    short: 'Berdua',
    image: 'joglo',
    imageAlt: 'Ruang makan berlantai kayu di bawah atap joglo, diterangi lampu gantung pada malam hari',
    line: 'Suasana, tingkat keramaian, dan perkiraan biaya untuk dua orang.',
    intro: 'Untuk makan berdua, dari makan malam biasa sampai pertama kali bertemu calon mertua. Kami mencatat suasana, jam paling tenang, dan perkiraan biaya untuk dua orang.',
    watch: [
      { label: 'Suasana', body: 'Pencahayaan, tingkat suara, dan jarak antarmeja.' },
      { label: 'Keramaian', body: 'Jam paling ramai dan jam paling tenang dari kunjungan kami.' },
      { label: 'Biaya berdua', body: 'Perkiraan biaya dua orang untuk hidangan yang kami sarankan.' },
    ],
  },
  {
    id: 'sendiri',
    name: 'Makan Sendiri',
    short: 'Sendiri',
    subtitle: 'Solo Traveller',
    image: 'warungKonter',
    imageAlt: 'Seorang pembeli menunggu di depan etalase warung nasi',
    line: 'Porsi satu orang, kursi yang nyaman untuk sendiri, dan hidangan khas kota.',
    intro: 'Untuk yang makan sendiri atau sedang singgah di kota lain. Kami mencatat porsi satu orang, tempat duduk yang nyaman tanpa rombongan, dan hidangan yang menjadi ciri kota itu.',
    watch: [
      { label: 'Porsi satu orang', body: 'Apakah menu tersedia dalam porsi tunggal, dan berapa harganya.' },
      { label: 'Tempat duduk', body: 'Kursi konter, meja kecil, atau bangku panjang yang nyaman untuk satu orang.' },
      { label: 'Khas kota', body: 'Hidangan yang sulit ditemukan dengan rasa yang sama di kota lain.' },
    ],
  },
];

export const collectionById = (id) => COLLECTIONS.find((c) => c.id === id);
