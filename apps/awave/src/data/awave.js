/**
 * A Wave content: three channels, each with podcast episodes and playlists.
 * Durations are in seconds. Photos are Unsplash ids (see lib/image.js).
 */

export const CHANNELS = [
  {
    id: 'mild',
    name: 'Stay Ahead',
    banner: { src: '/hero/stay-ahead.jpg', phone: '/hero/stay-ahead-m.jpg', chip: '/hero/stay-ahead-chip.jpg', pos: '50% 40%', posM: '56% 40%' },   /* landing hero; posM = the phone's crop; phone = the same picture cut to the phone's focal point (full height), chip = its 96px thumbnail */
    card: { src: '/channels/stay-ahead.jpg', small: '/channels/stay-ahead-1280.jpg', pos: '50% 38%' },   /* Pick Your Channel card */
    logo: { src: 'stay-ahead', w: 1084, h: 212 },
    short: 'Stay Ahead',
    no: '01',
    freq: 88.1,
    desc: 'Di titik apa kita boleh ngerasa puas?',   /* the Pick Your Channel card's line */
    photo: 'photo-1792584834671-8e0318eb1f47',
    hero: 'photo-1756310362993-894a1868c34d',
    question: 'Perlu nunggu siap dulu buat mulai?',
    // The episodes tab's title names the host.
    host: { name: 'Anton Ismael', lead: 'Satu Meja Bareng' },
  },
  {
    id: 'volution',
    name: 'Style to Amplify',
    banner: { src: '/hero/style-to-amplify.jpg', phone: '/hero/style-to-amplify-m.jpg', chip: '/hero/style-to-amplify-chip.jpg', pos: '50% 40%', posM: '100% 40%' },   /* landing hero; posM = the phone's crop */
    card: { src: '/channels/style-to-amplify.jpg', small: '/channels/style-to-amplify-1280.jpg', pos: '50% 38%' },   /* Pick Your Channel card */
    logo: { src: 'style-to-amplify', w: 1084, h: 142 },
    short: 'Style to Amplify',
    no: '02',
    freq: 96.6,
    desc: 'Keren itu banyak bentuknya.',
    photo: 'photo-1789507884818-62f79f4e186a',
    hero: 'photo-1762092892267-3a7e39e4bcaf',
    question: 'Siapa sebenarnya yang bikin skena tetap hidup?',
    host: { name: 'Andanu Prasetyo', lead: 'Ngulik Skena Bareng' },
  },
  {
    id: 'prima',
    name: 'Aspire More',
    banner: { src: '/hero/aspire-more.jpg', phone: '/hero/aspire-more-m.jpg', chip: '/hero/aspire-more-chip.jpg', pos: '50% 40%', posM: '0% 40%' },   /* landing hero; posM = the phone's crop */
    card: { src: '/channels/aspire-more.jpg', small: '/channels/aspire-more-1280.jpg', pos: '50% 38%' },   /* Pick Your Channel card */
    logo: { src: 'aspire-more', w: 1084, h: 194 },
    short: 'Aspire More',
    no: '03',
    freq: 104.2,
    desc: 'Seberapa Penting Jadi Generalist?',
    photo: 'photo-1616714109948-c74fe5029a4d',
    hero: 'photo-1496293455970-f8581aae0e3b',
    question: 'Kenapa lagu lama kerasa lebih dekat di malam hari?',
    host: { name: 'Haris Franky', lead: 'Cari Arah Bareng' },
  },
];

export const channel = (id) => CHANNELS.find((c) => c.id === id);

/* Topics: Volution lets listeners browse earlier conversations by topic. */
export const TOPICS = {
  skena: 'Skena Lokal',
  label: 'Bikin Label',
  visual: 'Visual & Desain',
  gaya: 'Gaya',
  karier: 'Karier Kreatif',
};

/* head: a different headline for the banner and the channel's billboard,
   where an episode is featured; its title stays in every list. */
const ep = (channelId, no, title, mins, secs, photo, desc, topic, head) => ({
  kind: 'episode', id: `${channelId}-ep${no}`, channelId, no, title, head, duration: mins * 60 + secs, photo, desc, topic,
});

export const EPISODES = [
  // Stay Ahead (A Mild), host Anton Ismael.
  ep('mild', 14, 'Wregas Bhanuteja dan Obsesinya Buat Karya', 42, 10, '/podcast/stay-ahead-1.jpg',
    'Ngobrol bareng Wregas Bhanuteja yang selalu nyari perspektif beda buat diangkat jadi karyanya.', undefined, 'Ada Aja yang Dipelajarin'),
  ep('mild', 13, 'Di Titik Apa Kita Boleh Ngerasa Puas?', 36, 20, '/podcast/stay-ahead-2.jpg',
    'Anton Ismael ngobrolin kapan sebuah pencapaian boleh dirayain, dan kapan waktunya gas lagi.'),
  ep('mild', 12, 'Kekuatan Berpikir Bebas', 44, 5, 'photo-1631420507528-a2808e887005',
    'Soal berani mikir di luar kebiasaan, dan kenapa ide paling seru sering datang dari pertanyaan yang nggak biasa.'),
  ep('mild', 11, 'Usaha Gak Mengkhianati Hasil, Emang Iya?', 31, 40, 'photo-1688039763592-19d77744322e',
    'Nguji ulang kalimat yang sering banget kita denger: kerja keras, hasil, dan semua hal lain di antaranya.'),
  ep('mild', 10, 'Punya Hobi, Mesti Diseriusin?', 39, 12, 'photo-1723294916375-8c8b744f7e33',
    'Nggak semua hobi harus jadi kerjaan. Ngobrolin kapan hobi cukup jadi tempat main, dan kapan layak digas.'),
  ep('mild', 9, 'Kalo Gak Dilakuin, Gak Bakal Kejadian', 47, 35, 'photo-1601266290352-47021dbd51e1',
    'Rencana sematang apa pun nggak ada artinya kalau nggak dimulai. Ngobrolin langkah pertama yang sering ketunda.'),
  // Style to Amplify (A Volution), host Andanu Prasetyo.
  ep('volution', 9, 'Algoritma Boleh Kasih Referensi, Style Tetap di Tangan Sendiri', 38, 45, '/podcast/style-to-amplify-1.jpg',
    'Algoritma boleh kasih referensi, tapi style tetap di tangan sendiri.', 'gaya', 'Style Gak Perlu Disetir Algoritma'),
  ep('volution', 8, 'Keren Itu Banyak Bentuknya', 51, 20, '/podcast/style-to-amplify-2.jpg',
    'Andanu Prasetyo ngobrolin kenapa keren nggak punya satu standar, dari cara berpakaian sampai cara berkarya.', 'skena'),
  ep('volution', 7, 'Stylish Tapi Effortless. Emang Bisa?', 33, 10, '/podcast/style-to-amplify-3.jpg',
    'Kelihatan santai padahal dipikirin. Ngobrolin cara tampil rapi tanpa kelihatan berusaha keras.', 'gaya'),
  ep('volution', 6, 'Ngomongin Bisnis Tipis-tipis', 46, 0, '/podcast/style-to-amplify-4.jpg',
    'Dari hobi ke brand kecil-kecilan: modal, partner, dan hal-hal yang baru kepikiran setelah jalan.', 'karier'),
  ep('volution', 5, 'Shoes Rotation Rule yang Baik dan Benar', 40, 30, '/podcast/style-to-amplify-5.jpg',
    'Sepatu apa buat hari apa. Aturan rotasi biar koleksi awet dan outfit tetap nyambung.', 'gaya'),
  ep('volution', 4, 'Tabrak Warna yang Gak Norak', 37, 15, '/podcast/style-to-amplify-6.jpg',
    'Berani main warna tanpa bikin mata capek: kombinasi, proporsi, dan kapan harus berhenti.', 'gaya'),
  // Aspire More (A Prima), host Haris Franky.
  ep('prima', 6, 'Jurusannya Begini, Kerjanya Begitu', 35, 30, '/podcast/aspire-more-1.jpg',
    'Dulu belajarnya A, sekarang malah sibuknya B. Ganti haluan bukan berarti salah jalan.'),
  ep('prima', 5, 'Seberapa Penting Jadi Generalist?', 41, 0, '/podcast/aspire-more-2.jpg',
    'Haris Franky ngobrolin untung-ruginya bisa banyak hal dibanding jago di satu bidang.'),
  ep('prima', 4, 'Let’s Figure Things Out', 33, 20, 'photo-1627667050069-43757d48d6eb',
    'Nggak semua orang tahu mau ke mana dari awal. Ngobrolin cara nyari arah sambil tetap jalan.'),
  ep('prima', 3, 'Yang Bikin Bangga Yang Kayak Gimana, Sih?', 38, 45, 'photo-1764081968565-c30ba2cab961',
    'Rasa bangga sama kerjaan sendiri: datang dari angka, dari pengakuan, atau dari prosesnya.'),
  ep('prima', 2, 'Baru Lulus, Lanjut Kerja Apa Belajar Lagi?', 29, 55, 'photo-1496293455970-f8581aae0e3b',
    'Pilihan klasik setelah wisuda. Ngobrolin pertimbangan masing-masing tanpa harus ikut-ikutan.'),
  ep('prima', 1, 'Tips & Trik Adaptasi as Karyawan Baru', 43, 15, 'photo-1667998567867-e7d9d4c179ba',
    'Minggu-minggu pertama di kantor baru: kenalan, banyak nanya, dan nunjukin diri tanpa kebanyakan gaya.'),
];

// Guest stars, by episode: shown as an "ft." badge on the episode's hero and card.
const GUESTS = {
  'mild-ep14': 'Wregas Bhanuteja',
};
EPISODES.forEach((e) => { e.guest = GUESTS[e.id]; });

/* Episode videos: each channel has a few clips that take turns. */
const CLIPS = { mild: 2, volution: 2, prima: 2 };
CHANNELS.forEach((c) => EPISODES.filter((e) => e.channelId === c.id).forEach((e, k) => {
  e.video = `/video/${c.id}-${(k % CLIPS[c.id]) + 1}.mp4`;
}));

/* Real songs, all by artists on the client's reference list, picked to fit
   each playlist's title and mood. A song plays as its 30-second Deezer clip
   (dz is the Deezer track id); duration is the full song, for display;
   art is the album cover's id on Deezer's image server. */
const t = (title, artist, duration, dz, art) => ({ title, artist, duration, dz, art });

export const MOODS = {
  energi: 'Energi penuh',
  fokus: 'Fokus',
  naik: 'Naik pelan-pelan',
  santai: 'Santai',
};

const pl = (channelId, slug, title, mood, occasion, photo, tracks) => ({
  kind: 'playlist', id: `${channelId}-${slug}`, channelId, title, mood, occasion, photo, tracks,
  duration: tracks.reduce((a, x) => a + x.duration, 0),
});

export const PLAYLISTS = [
  pl('mild', 'moshpit-hours', 'Extra to the Ordinary', 'energi', 'Bikin hari biasa jadi nggak biasa', 'photo-1666032078743-598b22133e37', [
    t('Italo Disco', 'Last Dinosaurs', 226, 1586866742, '5a5988e496966f41580350862db6dc7e'),
    t('Silence Is Golden', 'The Beths', 176, 1725460827, '349ac5f573c3777d1e91507067aa7cab'),
    t('Area Lepas Pantai', 'The Panturas', 169, 1456987502, '834566e3309a624b33cc999b89e0506d'),
    t('Antafunky', 'Feel Koplo', 241, 3911654091, 'dbd37dcfb5b90157adab64e4fda42a8a'),
    t('Segar', 'Swellow', 180, 2302477085, 'fee56cc4c9180f9ca71891787a52464f'),
    t('Happy!', 'Mocca', 168, 74306516, '7867a54a63adf223cf8eb1e71d0deaa9'),
    t('Watermelon Ham', 'Elephant Kind', 258, 633434992, 'da81c3e49a23d6681a0c861dd279bbcb'),
  ]),
  pl('mild', 'berangkat-pagi', 'Chaos Tiap Hari', 'naik', 'Hari padat, kepala tetap jalan', 'photo-1601404486297-8b8a729c2910', [
    t('Akhir Bulan', 'Kunto Aji', 206, 2486140751, '09355e4b29645ad2c74eaa3e0ea06c0f'),
    t('Is It The Answer', 'Reality Club', 232, 2138214677, 'd80b4ae38c8f320cbc2028690f64ab51'),
    t('Weird Situation', 'Radioshifter', 192, 3159690301, '46c7c6802ca2ac9de2363401b9b51e02'),
    t('Frog In Boiling Water', 'DIIV', 237, 2752466821, '64dcc2977802858aa569bc7d001cb8ae'),
    t('Tired Song', 'Murphy Radio', 158, 559451782, '021499da9288c38c5aa462b011a2a4c8'),
    t('Plan', 'Elephant Kind', 173, 3644008132, 'e43fb8e6026c8a9e3328e84a2272e9c3'),
    t('Apollo', 'Last Dinosaurs', 205, 105355162, '5902506a8ae6e7744f3123ae539decc1'),
  ]),
  pl('mild', 'garasi-session', 'LFG!!!', 'energi', 'Waktunya gas, mulai sekarang', 'photo-1601266290352-47021dbd51e1', [
    t('Anak Kampung Lifestyle Rockstar', 'Poris', 218, 2866434782, '369a81839e41ae9969193d895876c26c'),
    t('Amplifier', 'Seringai', 156, 74427005, '1aa37fffba2c188a78dcc05dd65648e8'),
    t('Black Amplifier', 'The SIGIT', 156, 74505622, 'd658a194e7c36fdefc60f7b9d76c492b'),
    t('Tafsir Mistik', 'The Panturas', 248, 1456987532, '834566e3309a624b33cc999b89e0506d'),
    t('Disko Darurat (Live)', 'The Upstairs', 266, 529250161, '091643e8b6a3804f6d17b347f041ed03'),
    t('Tipu Daya (Berisik!)', 'Dear9three', 234, 3316271431, '1e9443c9b02ec14811634b01b9527969'),
    t('Son of Sam', 'The SIGIT', 182, 76758233, '303378b8e48d63113492cb71f1653795'),
  ]),
  pl('volution', 'deep-work-club', 'So Much Aura', 'fokus', 'Siap-siap sebelum keluar rumah', 'photo-1642177192159-f76c78e07690', [
    t('MMG (My Mine Gueh)', 'Naykilla', 193, 4094530461, '8ce7f646d387a6eb37da308dea16c6a2'),
    t('G Thang', 'OG Avamato', 177, 2853788082, '41cc697f66628ab3a22be9154434e824'),
    t('Di Hotel Malibu', 'Thee Marloes', 152, 3855164341, '7e6179152d04f785babace047019f4d1'),
    t('I Know', 'White Chorus', 159, 3549516991, '00db3887fb7bb1760632b58b4d3200c7'),
    t('Baile Endah', 'Feel Koplo', 196, 3911654121, 'dbd37dcfb5b90157adab64e4fda42a8a'),
    t('Crush!', 'Tahiti 80', 205, 88195933, 'c2e4ce6a91e4d85605a975906e9ddbe7'),
    t('Matraman (Remix)', 'The Upstairs', 321, 81899724, '4128f5fcbfe9cc25511f30df66486199'),
  ]),
  pl('volution', 'modular-afternoon', 'Manner Please', 'fokus', 'Tetap santun, tetap stylish', 'photo-1617293109458-f51db3f9e033', [
    t('The Ability to Listen Before You Speak', 'Elephant Kind', 219, 3644008162, 'e43fb8e6026c8a9e3328e84a2272e9c3'),
    t('Lost in the Sound', 'Tahiti 80', 216, 1624455202, 'c1e2ea6c206894b4c85fc778308c4418'),
    t('Your Smile', 'Soulvibe', 217, 8545277, 'e57b8fdf2eb0a104f79d447516bd4078'),
    t('Sio Nona', 'Jo Soegono', 209, 3645290182, '04f4715066f7566b18344b0aef0206d5'),
    t('True Love', 'Thee Marloes', 173, 2747492841, '3892b94ff86bd0b747b88ae71da47c19'),
    t('Telephone', 'Mocca', 262, 74515884, 'b7606051b928fac875cb271fb6ee3ba5'),
    t('Mesra Tanpa Kata', 'Rangkai', 256, 3217899931, '3984e7592783f2f8ac230d8863b30870'),
  ]),
  pl('volution', 'warehouse-2am', 'Becoming Myself', 'naik', 'Nemuin gaya sendiri, pelan-pelan', 'photo-1762092892267-3a7e39e4bcaf', [
    t('Aku', 'White Chorus', 267, 3549516971, '00db3887fb7bb1760632b58b4d3200c7'),
    t('Dari planet lain', 'Sal Priadi', 169, 2715644842, 'ddb241f21b1a7ecf03412a5c0db0a4d7'),
    t('Kontras', 'Radioshifter', 200, 3617082192, 'bcf72411905d3d15fe977a7aa5ee69e7'),
    t('Where\'s My Wings', 'Bottlesmoker', 281, 2290055855, '150375a17eb669e819b4f8fb2bd8d72f'),
    t('Sementara', 'Float', 246, 3710783772, '90859ec2e34d71ad429f9350934f9aba'),
    t('Egosentris', 'Alkateri', 278, 1890829407, '7948a9a4b940c65dc69ae1180a743e72'),
    t('I Will Keep on Dreaming', 'Psychotic Villager', 233, 2849591842, 'c477ddee9edeafcdc6e66d4f12b43966'),
  ]),
  pl('volution', 'sunday-reset', 'Make It or Break It', 'santai', 'Sebelum ambil keputusan besar', 'photo-1764081968565-c30ba2cab961', [
    t('Ekspektasi', 'Kunto Aji', 267, 2486140771, '09355e4b29645ad2c74eaa3e0ea06c0f'),
    t('Expert In A Dying Field', 'The Beths', 251, 1725460807, '349ac5f573c3777d1e91507067aa7cab'),
    t('Godspeed', 'Murphy Radio', 287, 559451802, '021499da9288c38c5aa462b011a2a4c8'),
    t('Tak Terkalkulasi', 'Santo Nash', 216, 3124979511, '56b4e46eb7be8342a00530e3eb6b52b4'),
    t('Siapa Sangka', 'Rangkai', 219, 1667722892, '83492c8dfa4cc3d3c723aa886b2ddce4'),
    t('Waiting', 'The Adams', 240, 389520541, '2195d8a5eb14c34332d0902fbedd33d8'),
    t('Melankolia', 'Efek Rumah Kaca', 316, 133543968, 'c09546d124959331a16fb05a8c54ab31'),
  ]),
  pl('prima', 'pulang-jam-2', 'Shoot Your Shot', 'santai', 'Sebelum nyoba hal baru', 'photo-1667998567867-e7d9d4c179ba', [
    t('Flying', 'Last Dinosaurs', 208, 905621582, 'a1ae331ca07d967e2d221311187667cf'),
    t('Kasih Aba Aba', 'Naykilla', 176, 3349051701, '6a134796f998e3ea9777e41a0b2ac8a8'),
    t('Terlalu Lama Sendiri', 'Kunto Aji', 241, 2486140791, '09355e4b29645ad2c74eaa3e0ea06c0f'),
    t('Am I Bothering You?', 'Reality Club', 225, 2290898665, '579abc7382403bf0cbbbf53058dc78bd'),
    t('Once Upon A Time / Secret Admirer', 'Mocca', 240, 74515880, 'b7606051b928fac875cb271fb6ee3ba5'),
    t('Matahari', 'Endah N Rhesa', 205, 4427316941, '7b70a205decb0a95a1d29293e564a796'),
    t('What\'s On Your Mind', 'Thee Marloes', 158, 3977711771, '4fdc3b7203007a36441319367f916a33'),
  ]),
  pl('prima', 'hujan-kopi-vinyl', 'Lakukan Apa yang Kau Mau Sekarang', 'santai', 'Waktunya jalanin rencana sendiri', 'photo-1496293455970-f8581aae0e3b', [
    t('Anything You Want', 'Reality Club', 236, 1721664407, '2c92acf74dc35e15b64dfbe471727a99'),
    t('Forget Jakarta', 'Adhitia Sofyan', 401, 16508449, 'e56011b0b198f7fbf276be598b206849'),
    t('Ke Sana', 'Float', 265, 3758006332, 'ebd1867d854c7c4e5d4a32119719433b'),
    t('Lepas Kendali', 'Jo Soegono', 190, 4012077731, '8dbd18a723ea4c10ca8a10b5b75b2a3c'),
    t('Everyone Out', 'DIIV', 292, 2710745992, '0ef196f67149a7da3fe6f0e3b4fb7a09'),
    t('pagi', 'Swellow', 198, 3056382501, '480b13ddac62989d32e85437a0a73b9d'),
    t('Ada Di Sana', 'Danilla', 198, 3217856511, '4facc5c2b6f39dbcbaef3a5d6008c367'),
  ]),
  pl('prima', 'slow-dance-dapur', 'Demi Masa Depan', 'naik', 'Kerja keras buat nanti', 'photo-1601148071764-8c3f50e9ab20', [
    t('Kita usahakan rumah itu', 'Sal Priadi', 211, 2715644812, 'ddb241f21b1a7ecf03412a5c0db0a4d7'),
    t('Better Days', 'Elephant Kind', 354, 633435012, 'da81c3e49a23d6681a0c861dd279bbcb'),
    t('Graduation Song', 'Murphy Radio', 336, 559451792, '021499da9288c38c5aa462b011a2a4c8'),
    t('Makin\' Money', 'OG Avamato', 171, 2628267572, '3fe5db4b6c39b4bab7e2f7d31e4161a4'),
    t('Saat Harus Lapang', 'Rangkai', 251, 1667722902, '83492c8dfa4cc3d3c723aa886b2ddce4'),
    t('8 Tahun', 'Adhitia Sofyan', 173, 375936201, '5a41c28dfd416f85f0a72c4d478c3b8f'),
    t('All The Money That I Need', 'Psychotic Villager', 335, 2849591832, 'c477ddee9edeafcdc6e66d4f12b43966'),
  ]),
];

export const episodesOf = (id) => EPISODES.filter((e) => e.channelId === id);
export const playlistsOf = (id) => PLAYLISTS.filter((p) => p.channelId === id);
export const featuredEpisode = (id) => episodesOf(id)[0];

/** Find any playable item by id. */
export const findItem = (id) => EPISODES.find((e) => e.id === id) || PLAYLISTS.find((p) => p.id === id) || null;

/* New on A Wave, newest first: podcasts and playlists. */
export const NEW_PODCASTS = ['mild-ep14', 'volution-ep9', 'prima-ep6', 'volution-ep8', 'mild-ep13'].map(findItem);
export const NEW_PLAYLISTS = [
  'prima-pulang-jam-2', 'mild-moshpit-hours', 'prima-hujan-kopi-vinyl', 'volution-warehouse-2am', 'volution-deep-work-club',
].map(findItem);

/* Release dates (shown on cards). The New on A Wave items are the latest;
   everything else steps back three days at a time. */
const RELEASED = {
  'mild-ep14': '2026-12-05', 'volution-ep9': '2026-12-04', 'prima-ep6': '2026-12-03', 'volution-ep8': '2026-12-01', 'mild-ep13': '2026-11-28',
  'prima-pulang-jam-2': '2026-12-05', 'mild-moshpit-hours': '2026-12-04', 'prima-hujan-kopi-vinyl': '2026-12-02',
  'volution-warehouse-2am': '2026-11-30', 'volution-deep-work-club': '2026-11-27',
};
[EPISODES, PLAYLISTS].forEach((list) => {
  let d = new Date('2026-11-25T12:00:00');
  list.forEach((x) => {
    if (RELEASED[x.id]) { x.released = RELEASED[x.id]; return; }
    x.released = d.toISOString().slice(0, 10);
    d = new Date(d.getTime() - 3 * 864e5);
  });
});
