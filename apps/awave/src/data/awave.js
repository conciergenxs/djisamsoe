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
  ep('mild', 12, 'Kekuatan Berpikir Bebas', 44, 5, '/podcast/stay-ahead-3.jpg',
    'Soal berani mikir di luar kebiasaan, dan kenapa ide paling seru sering datang dari pertanyaan yang nggak biasa.'),
  ep('mild', 11, 'Usaha Gak Mengkhianati Hasil, Emang Iya?', 31, 40, '/podcast/stay-ahead-4.jpg',
    'Nguji ulang kalimat yang sering banget kita denger: kerja keras, hasil, dan semua hal lain di antaranya.'),
  ep('mild', 10, 'Punya Hobi, Mesti Diseriusin?', 39, 12, '/podcast/stay-ahead-5.jpg',
    'Nggak semua hobi harus jadi kerjaan. Ngobrolin kapan hobi cukup jadi tempat main, dan kapan layak digas.'),
  ep('mild', 9, 'Kalo Gak Dilakuin, Gak Bakal Kejadian', 47, 35, '/podcast/stay-ahead-6.jpg',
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
  ep('prima', 4, 'Let’s Figure Things Out', 33, 20, '/podcast/aspire-more-3.jpg',
    'Nggak semua orang tahu mau ke mana dari awal. Ngobrolin cara nyari arah sambil tetap jalan.'),
  ep('prima', 3, 'Yang Bikin Bangga Yang Kayak Gimana, Sih?', 38, 45, '/podcast/aspire-more-4.jpg',
    'Rasa bangga sama kerjaan sendiri: datang dari angka, dari pengakuan, atau dari prosesnya.'),
  ep('prima', 2, 'Baru Lulus, Lanjut Kerja Apa Belajar Lagi?', 29, 55, '/podcast/aspire-more-5.jpg',
    'Pilihan klasik setelah wisuda. Ngobrolin pertimbangan masing-masing tanpa harus ikut-ikutan.'),
  ep('prima', 1, 'Tips & Trik Adaptasi as Karyawan Baru', 43, 15, '/podcast/aspire-more-6.jpg',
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

/* Each playlist's songs as the client listed them (spelled as released;
   one listed song, Alkateri's "Zaman", isn't on Deezer, so it can't play
   and is left out). A song plays as its 30-second Deezer clip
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
    t('Bizarre Love Triangle \'94', 'New Order', 234, 705996, 'd268853991f812087660bfc8d54ed518'),
    t('Just Like Heaven', 'The Cure', 211, 1143636, '21d780d99cbe7eb5e1d8b5d31fce28c8'),
    t('Last Nite', 'The Strokes', 192, 958109, '700f0375d5ac8570f16a2c7eb128303f'),
    t('Melodi', 'Skandal', 216, 3050611311, '946482a03dd902d9c4ccb28cf02e6fcf'),
    t('Downtown Strut', 'Ali', 286, 1639187262, '0b8ed3b7d69d062d08780d9134c392db'),
    t('Api dan Lentera', 'Barasuara', 263, 946550332, '4c6d2697859f64646d1e17303774acb8'),
    t('Langit Tak Seharusnya Biru', 'The Jansen', 228, 3456204521, '428bfc438a2b10916f987bf15f406082'),
  ]),
  pl('mild', 'berangkat-pagi', 'Chaos Tiap Hari', 'naik', 'Hari padat, kepala tetap jalan', 'photo-1601404486297-8b8a729c2910', [
    t('Your Hand in Mine', 'Explosions in the Sky', 496, 101841559, '3a7f0cb6ddbfcbf418811b346c34576f'),
    t('Cutting My Fingers Off', 'Turnover', 196, 833189082, '76413c32dc9fa1e5dfa770047d7bfb47'),
    t('Never Meant', 'American Football', 268, 1982411167, 'bcabc8d1eae37871bdfef6fd1578ab79'),
    t('Biru', 'Barefood', 462, 142116519, 'b693040159f60b45a7266400e781dc4b'),
    t('Sway', 'Colorcode', 248, 4248739241, '5dde81002dee3e52be25df2c347ccef9'),
    t('Merry Christmas, Please Don\'t Call', 'Bleachers', 202, 3059583721, 'f644c8f3b558e955aaccbb489ca5eed5'),
  ]),
  pl('mild', 'garasi-session', 'LFG!!!', 'energi', 'Waktunya gas, mulai sekarang', 'photo-1601266290352-47021dbd51e1', [
    t('Konservatif', 'The Adams', 292, 389520491, '2195d8a5eb14c34332d0902fbedd33d8'),
    t('Bismillah', 'Basboi', 271, 1402226112, 'caef0328987f34a82a6c26d3a7fe630b'),
    t('Sambutlah', 'The Jeblogs', 301, 2584550742, '0ff608de485cfc41821928861acc8f24'),
    t('Orang-Orang di Kerumunan', 'FSTVLST', 237, 586434392, '64baaead17b6251b769c84dea05983ff'),
    t('Bertaruh Pada Api', 'Dongker', 270, 2009278427, 'f895482773e8b5ccf7a9e6c0a719f679'),
    t('Roda Gila', 'Kelompok Penerbang Roket', 211, 1138871282, '19e70cc7272d3ee06079ac07832f790a'),
    t('Konstan', 'Jangar', 268, 3283442571, 'f199516030a5f69e3fcd5b1b4140be5f'),
  ]),
  pl('volution', 'deep-work-club', 'So Much Aura', 'fokus', 'Siap-siap sebelum keluar rumah', 'photo-1642177192159-f76c78e07690', [
    t('Rocket Ship Goes By', 'Goodnight Electric', 248, 599286102, '62f37a5688ccfe9ab7f5e4b3c8f1fd67'),
    t('Lari 100', 'The Sastro', 267, 607576742, 'c59092db750c8b24a83139a1f0c9b697'),
    t('The Mother We Share', 'CHVRCHES', 191, 70775760, '861fb2bda9f1c6f36d7f1004a4c163b1'),
    t('Polypanic Rooms', 'Polyester Embassy', 284, 75082744, '60226c0e312d417b4e48ad23caaf27d8'),
    t('Youth Life', 'Milledenials', 118, 3384668851, '0ce43bf56b6dbd2c0c8f89c265cc4595'),
    t('Terbuai', 'BANK', 272, 3081504881, '1ea1abc98c5bf1e62fcc95d469130554'),
    t('Midnight Lover', 'Littlefingers, Sunwich', 215, 3381268191, '5e365dc92f3ede17c31fe3eb5fb3307a'),
  ]),
  pl('volution', 'modular-afternoon', 'Manner Please', 'fokus', 'Tetap santun, tetap stylish', 'photo-1617293109458-f51db3f9e033', [
    t('I Hope to Be Around', 'Men I Trust', 206, 2581712102, 'dff8fff467b4f0c6b747e761e88622f0'),
    t('Falling Behind', 'Laufey', 173, 1898921297, 'ce4203bf02c22e66eaf2a221fb844c87'),
    t('Over the Moon', 'The Marías', 182, 556892002, '518530bb7117ceabfd49f024df779298'),
    t('Seasons', 'wave to earth', 256, 3112429141, '4723f18343ca2ccbf07cec7390bd42c8'),
    t('Love Potion', 'Thee Marloes', 166, 1238836062, '2407fb004c7ca9f71bccda4d8229ef67'),
    t('Sio Nona', 'Jo Soegono', 209, 3645290182, '04f4715066f7566b18344b0aef0206d5'),
    t('Still Drunk', 'Jordan Susanto', 247, 3708314092, 'e049acdda18b6b37d4d723e74af9f069'),
  ]),
  pl('volution', 'warehouse-2am', 'Becoming Myself', 'naik', 'Nemuin gaya sendiri, pelan-pelan', 'photo-1762092892267-3a7e39e4bcaf', [
    t('Holiday', 'Turnstile', 172, 1461867072, '55f64d043168056c98e485907752d490'),
    t('My Own Summer (Shove It)', 'Deftones', 215, 778452, 'b0edd62e4e62455aef58a3e60474e2bb'),
    t('Boys Don\'t Cry', 'The Cure', 154, 1143625, '21d780d99cbe7eb5e1d8b5d31fce28c8'),
    t('Masa-Masa', 'The Adams', 300, 646911372, 'ad22c6f19b5ce90b2a5c0a92c50ef96b'),
    t('Happy Song', 'Bring Me The Horizon', 238, 106746750, 'dd6af81a0d098fdd32e824fd43f2635d'),
    t('Capture Me to Fantasy', 'eleventwelfth', 231, 1162376622, '3dfa9f764b65fdd3a1f7c5264fc16ad3'),
    t('Sports Between Trenches', 'Murphy Radio', 235, 559451722, '021499da9288c38c5aa462b011a2a4c8'),
  ]),
  pl('volution', 'sunday-reset', 'Make It or Break It', 'santai', 'Sebelum ambil keputusan besar', 'photo-1764081968565-c30ba2cab961', [
    t('Baangka', 'Biru Baru', 196, 1101890402, '451730f2395e6ccd0455157e05bf62b2'),
    t('Topik Semalam', 'Kunto Aji', 291, 946547502, '58a4584233befab4d501d9aad6b760f5'),
    t('Lagu Selepas Hujan', 'Dongker', 213, 4224164392, 'fd3aa58d702c259184e8d11b1f417d2a'),
    t('Take It Slow', 'Fazerdaze', 189, 346777791, 'e8eda41e04c8d2e245d4d1bab28f238f'),
    t('This Year', 'Beach Fossils', 168, 356913161, 'b627d0f1c26638e80424050f36d8aa38'),
    t('Everything Is Fine', 'Movements', 207, 4250839511, '3741904f8e7604a42424cffed2920d51'),
    t('Lower Your Eyelids to Die with the Sun', 'M83', 637, 505067162, 'd96131afc062c4703d9a349ee70ace0c'),
  ]),
  pl('prima', 'pulang-jam-2', 'Shoot Your Shot', 'santai', 'Sebelum nyoba hal baru', 'photo-1667998567867-e7d9d4c179ba', [
    t('Less Afraid', 'Sajama Cut', 241, 735573882, 'c9c00314fef838e60ff5ce3342d57873'),
    t('Pikiran yang Matang', 'Perunggu', 192, 3485870611, '934cdfb95efeb81d8eb104436ee7cf55'),
    t('Lebih Dari', 'Alkateri', 291, 2297676665, '381b22b59475dd40fb20f13b0134ca61'),
    t('When You Know You Know', 'The Beths', 249, 1725460887, '349ac5f573c3777d1e91507067aa7cab'),
    t('Dare Me', 'DIIV', 243, 4366042591, 'd1bf65b27fd38a3cfb72fb3e0cd3e295'),
    t('Take Your Time', 'Last Dinosaurs', 225, 105355152, '5902506a8ae6e7744f3123ae539decc1'),
  ]),
  pl('prima', 'hujan-kopi-vinyl', 'Lakukan Apa yang Kau Mau Sekarang', 'santai', 'Waktunya jalanin rencana sendiri', 'photo-1496293455970-f8581aae0e3b', [
    t('Lepas', 'Rub of Rub', 255, 2785528902, 'ae1457eaeb095e2b01bc372c91fe50d3'),
    t('Lost in the Sound', 'Tahiti 80', 216, 1624455202, 'c1e2ea6c206894b4c85fc778308c4418'),
    t('Gembira', 'Anjing Dub', 119, 3168901811, 'b2dbca2a226f4b018eef0fc25b3a2f1f'),
    t('Pulang', 'Float', 194, 3712688012, 'a0e29d9c5d1a6e4516366a42d173f5cd'),
    t('Rehat', 'Kunto Aji', 354, 946547512, '58a4584233befab4d501d9aad6b760f5'),
    t('I Would Hate You If I Could', 'Turnover', 243, 833189172, '76413c32dc9fa1e5dfa770047d7bfb47'),
  ]),
  pl('prima', 'slow-dance-dapur', 'Demi Masa Depan', 'naik', 'Kerja keras buat nanti', 'photo-1601148071764-8c3f50e9ab20', [
    t('Bekerja', 'Jirapah', 318, 2851820212, 'd2f27bcc17b0eee14fd08d5229d730fc'),
    t('Sujud', 'Matter Mos', 213, 3664244812, '164f271bd14947c0ac14a607f5975976'),
    t('Kita Usahakan Rumah Itu', 'Sal Priadi', 211, 2715644812, 'ddb241f21b1a7ecf03412a5c0db0a4d7'),
    t('Yang Patah Tumbuh, Yang Hilang Berganti', 'Banda Neira', 393, 3561164221, '970c8c905c9a09168fe6f7deb7dec953'),
    t('Semoga, Ya', 'Nosstress', 213, 3712237822, '1482caf76b4d76ae1a83e1afcbf30cf8'),
    t('Besok Mungkin Kita Sampai', 'Hindia', 240, 766509282, '23cc662ac90d414741c26754e0105d9d'),
  ]),
  pl('prima', 'st-manggarai', 'Biar Waras di St. Manggarai', 'santai', 'Nunggu kereta di jam pulang', 'photo-1494232410401-ad00d5433cfa', [
    t('33x', 'Perunggu', 435, 3917503121, '8cf3e55b4f010b6801dd0cbc1f9fc812'),
    t('To Endure', 'Bin Idris', 160, 3380934221, '0580e05e37457e14003c0a4e5eba5ad1'),
    t('Owl and Wolf', 'The SIGIT', 312, 76758236, '303378b8e48d63113492cb71f1653795'),
    t('Close to You / Jauh', 'Reality Club', 199, 3477172631, '7d848173c685b78f10a329ccfcea9a2f'),
    t('Senja di Ambang Pilu', 'Danilla', 297, 3217856521, '4facc5c2b6f39dbcbaef3a5d6008c367'),
    t('On the Night Like This', 'Mocca', 81, 97730272, '93c41811f1183283954e22641c31f626'),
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
