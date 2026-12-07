/**
 * A Wave content: three channels, each with podcast episodes and playlists.
 * Durations are in seconds. Photos are Unsplash ids (see lib/image.js).
 */

export const CHANNELS = [
  {
    id: 'mild',
    name: 'A Wave Mild',
    short: 'Mild',
    no: '01',
    freq: 88.1,
    desc: 'Real talk soal mulai dari nol, gagal, dan nyoba lagi.',
    photo: 'photo-1792584834671-8e0318eb1f47',
    hero: 'photo-1756310362993-894a1868c34d',
    question: 'Perlu nunggu siap dulu buat mulai?',
  },
  {
    id: 'volution',
    name: 'A Wave Volution',
    short: 'Volution',
    no: '02',
    freq: 96.6,
    desc: 'Ide-ide fresh dari mereka yang lagi ngubah skena.',
    photo: 'photo-1789507884818-62f79f4e186a',
    hero: 'photo-1762092892267-3a7e39e4bcaf',
    question: 'Siapa sebenarnya yang bikin skena tetap hidup?',
  },
  {
    id: 'prima',
    name: 'A Wave Prima',
    short: 'Prima',
    no: '03',
    freq: 104.2,
    desc: 'Lagu dan cerita buat malam yang slow.',
    photo: 'photo-1616714109948-c74fe5029a4d',
    hero: 'photo-1496293455970-f8581aae0e3b',
    question: 'Kenapa lagu lama kerasa lebih dekat di malam hari?',
  },
];

export const channel = (id) => CHANNELS.find((c) => c.id === id);

/* Topics: Volution lets listeners browse earlier conversations by topic. */
export const TOPICS = {
  skena: 'Skena Lokal',
  label: 'Bikin Label',
  visual: 'Visual & Desain',
  karier: 'Karier Kreatif',
};

const ep = (channelId, no, title, mins, secs, photo, desc, topic) => ({
  kind: 'episode', id: `${channelId}-ep${no}`, channelId, no, title, duration: mins * 60 + secs, photo, desc, topic,
});

export const EPISODES = [
  // Mild: real talk soal mulai dari nol, gagal, dan nyoba lagi.
  ep('mild', 14, 'Nunggu Siap Itu Jebakan', 42, 10, 'photo-1756310362993-894a1868c34d',
    'Lajur Kiri manggung pertama kali cuma bawa dua lagu dan satu gitar pinjaman. Ngobrolin kenapa mulai duluan lebih penting daripada nunggu semuanya rapi.'),
  ep('mild', 13, 'Ditolak 3 Kali ft. Rawa Biru', 36, 20, 'photo-1572474042672-ca8483614a8b',
    'Tiga kali gagal lolos kurasi festival sebelum akhirnya dapat slot pembuka. Rawa Biru cerita apa yang mereka ubah, dan apa yang sengaja nggak diubah.'),
  ep('mild', 12, 'Kerja 9 to 5, Latihan Jam 10 Malam', 44, 5, 'photo-1631420507528-a2808e887005',
    'Bagi energi antara kantor dan band tanpa dua-duanya keteteran, plus jadwal latihan yang beneran bisa dijalanin.'),
  ep('mild', 11, 'Demo Pertama Direkam di Kamar Kos', 31, 40, 'photo-1688039763592-19d77744322e',
    'Satu HP, mic murah, dan selimut buat redam suara. Nayla Kirana cerita kenapa demo jelek tetap lebih baik daripada nggak ada demo sama sekali.'),
  ep('mild', 10, 'Penontonnya Cuma Tujuh Orang', 39, 12, 'photo-1723294916375-8c8b744f7e33',
    'Panggung pertama di kafe kecil, sound seadanya, dan tujuh orang yang ternyata datang lagi minggu depannya.'),
  ep('mild', 9, 'Band Bubar, Terus Gimana?', 47, 35, 'photo-1601266290352-47021dbd51e1',
    'Lima tahun bareng, Fasad bubar sebelum album pertama keluar. Soal mulai lagi dari nol, kali ini sendirian.'),
  // Volution: ide-ide fresh dari mereka yang lagi ngubah skena.
  ep('volution', 9, 'Siapa yang Bikin Skena Hidup?', 38, 45, 'photo-1627667050069-43757d48d6eb',
    'Bukan cuma band. Ada yang fotokopi zine, ada yang ngangkut sound system, ada yang jaga pintu. Ngobrol bareng orang-orang di belakang gig kecil.', 'skena'),
  ep('volution', 8, 'Bikin Label Modal 5 Juta', 51, 20, 'photo-1617293109458-f51db3f9e033',
    'Tiga rilisan pertama, cetak seratus kaset, dan pelajaran soal distribusi yang nggak diajarin di mana-mana.', 'label'),
  ep('volution', 7, 'Zine Fotokopian Belum Mati', 33, 10, 'photo-1494232410401-ad00d5433cfa',
    'Kenapa kertas fotokopi masih jadi media paling jujur buat skena lokal, dan siapa aja yang masih rutin bikin.', 'visual'),
  ep('volution', 6, 'Dari Laptop Bekas ke Klub ft. Maura Lin', 46, 0, 'photo-1642177192159-f76c78e07690',
    'Maura Lin mulai produksi pakai laptop lungsuran kakaknya. Sekarang main tiap Jumat. Ngobrolin jam terbang, bukan alat.', 'karier'),
  ep('volution', 5, 'Gig Kapasitas 50 Orang', 40, 30, 'photo-1574154894072-18ba0d48321b',
    'Ruang kecil, tiket murah, dan kenapa justru gig kayak gini yang paling sering ngelahirin band baru.', 'skena'),
  ep('volution', 4, 'Rilis Sendiri Tanpa Label', 37, 15, 'photo-1531651008558-ed1740375b39',
    'Rilis mandiri dari nol: mastering, sampul, upload ke platform, sampai ngajuin lagu ke playlist kurasi.', 'label'),
  // Prima: lagu dan cerita buat malam yang slow.
  ep('prima', 6, 'Lagu Lama di Jalan Pulang', 35, 30, 'photo-1616714109948-c74fe5029a4d',
    'Pendengar cerita soal satu lagu lama yang selalu diputar di perjalanan pulang tengah malam, dan kenapa malam bikin lagu itu kerasa lebih dekat.'),
  ep('prima', 5, 'Vinyl Pertama dari Pasar Loak', 41, 0, 'photo-1601148071764-8c3f50e9ab20',
    'Mulai ngumpulin piringan hitam dari lapak loak, dan kenapa ritual ganti sisi bikin dengerin jadi lebih pelan.'),
  ep('prima', 4, 'Telepon Pendengar Jam 2 Pagi', 33, 20, 'photo-1627667050069-43757d48d6eb',
    'Penyiar malam cerita soal pendengar setia yang rutin nelpon lewat tengah malam, cuma buat request satu lagu.'),
  ep('prima', 3, 'Lagu yang Nggak Pernah Mau Dirilis', 38, 45, 'photo-1764081968565-c30ba2cab961',
    'Rindu Rupa nulis lagu cuma buat disimpan sendiri. Dua tahun kemudian, lagu itu jadi yang paling sering diputar.'),
  ep('prima', 2, 'Buat yang Susah Tidur', 29, 55, 'photo-1496293455970-f8581aae0e3b',
    'Lagu-lagu yang pas buat jam segini: pelan, nggak banyak kata, dan nggak nuntut apa-apa.'),
  ep('prima', 1, 'Kaset Rekaman Radio dari Bapak', 43, 15, 'photo-1667998567867-e7d9d4c179ba',
    'Satu kaset berisi lagu-lagu yang direkam langsung dari radio tahun 90-an, lengkap sama suara penyiarnya.'),
];

/* Episode videos: each channel has a few clips that take turns. */
const CLIPS = { mild: 2, volution: 2, prima: 2 };
CHANNELS.forEach((c) => EPISODES.filter((e) => e.channelId === c.id).forEach((e, k) => {
  e.video = `/video/${c.id}-${(k % CLIPS[c.id]) + 1}.mp4`;
}));

/* Real songs by Indonesian bands. A song plays as its 30-second Deezer clip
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
  pl('mild', 'moshpit-hours', 'Pogo di Gang Sempit', 'energi', 'Pemanasan sebelum gig', 'photo-1666032078743-598b22133e37', [
    t('Black Amplifier', 'The SIGIT', 156, 74505622, 'd658a194e7c36fdefc60f7b9d76c492b'),
    t('Tafsir Mistik', 'The Panturas', 249, 1228248682, 'f5c0c8f68781f5131142c752f7d27eff'),
    t('Akselerasi Maksimum', 'Seringai', 204, 663003532, 'a2e7869f0ed4a93fba5e097160abc1d5'),
    t('HAAI', 'Kelompok Penerbang Roket', 281, 103697916, 'f5da15815ca665d7c6cb7ad4ecc310eb'),
    t('Jadilah Legenda', 'Superman Is Dead', 300, 71090948, '295bd2aac74cccaf2dc8879e3f5119e7'),
    t('Dream Grrrl', 'Grrrl Gang', 207, 2675276012, 'e18a9a81932e05d895d668bc9dd2b502'),
    t('Planet Berbeda', 'Morfem', 258, 1640036262, '8f27f65e6562aab5b982b5f8b8198231'),
  ]),
  pl('mild', 'berangkat-pagi', 'KRL Pertama, Volume Penuh', 'naik', 'Berangkat pagi, earphone sebelah', 'photo-1601404486297-8b8a729c2910', [
    t('Konservatif', 'The Adams', 292, 389520491, '2195d8a5eb14c34332d0902fbedd33d8'),
    t('Is It The Answer', 'Reality Club', 232, 2138214677, 'd80b4ae38c8f320cbc2028690f64ab51'),
    t('Terbuang Dalam Waktu', 'Barasuara', 279, 2386760975, '5414d0f98f582437934f93860f2a0429'),
    t('Cinta Melulu', 'Efek Rumah Kaca', 263, 133543972, 'c09546d124959331a16fb05a8c54ab31'),
    t('Rangkum', 'Polka Wars', 265, 577817372, '0405b0605bbedc4dd49561a90fad5c1d'),
    t('Kitalah Penjelajahnya!', 'The Jansen', 258, 3460768961, '5707e430227de8c39c9baf2273f80779'),
    t('Hari Untukmu', 'Rocket Rockers', 217, 3708898722, 'e3214eb13c7de47c4f290e473f13c78a'),
  ]),
  pl('mild', 'garasi-session', 'Patungan Sewa Studio', 'energi', 'Latihan bareng band, dua jam doang', 'photo-1601266290352-47021dbd51e1', [
    t('Bahas Bahasa', 'Barasuara', 268, 946550312, '4c6d2697859f64646d1e17303774acb8'),
    t('Conundrum', 'The SIGIT', 379, 76758241, '303378b8e48d63113492cb71f1653795'),
    t('Serigala Militia', 'Seringai', 279, 74427008, '1aa37fffba2c188a78dcc05dd65648e8'),
    t('Sunshine', 'The Panturas', 254, 2739345441, '1f9560c295877a2f4e6c81a5c96f57fd'),
    t('Berita Angkasa', 'Kelompok Penerbang Roket', 397, 663064482, 'cd1d67f446230c23c33e93d1acff3cf2'),
    t('Di Pinggir Marjin', 'The Brandals', 292, 3883208611, 'c5b5592ac8390ee33f3021e580a74e17'),
    t('Hitam Semesta', 'Komunal', 258, 4444902221, '91d19fc67abc7322ff38329120dcd185'),
  ]),
  pl('volution', 'deep-work-club', 'Deadline Zine Besok', 'fokus', 'Ngerjain project sampai beres', 'photo-1642177192159-f76c78e07690', [
    t('Nebula', 'Gardika Gigih', 190, 3051594641, '231021978ff5d88f6f3311c14a32e044'),
    t('Lucid Pillow', 'Bottlesmoker', 320, 3284782071, '5f0c15a147419163a48ad1073a1f9202'),
    t('Dawn Blue', 'Kimokal', 520, 2403681295, '16bdac7aff042f5a124a0e45d1d73423'),
    t('Planetarium', 'Jirapah', 481, 2851820202, 'd2f27bcc17b0eee14fd08d5229d730fc'),
    t('terabas', 'Lafa Pratomo', 305, 4418776771, '6959347b8be33ad32f9e7ab8eb9be11f'),
    t('Bank of the River', 'Mantra Vutura', 249, 781478762, '322d0560f801ebdbf8a4e4c1531ddbf3'),
    t('Library Of My Mind', 'Stars and Rabbit', 241, 1226346062, '38a81201c1918dbe41c923d433bb59a1'),
  ]),
  pl('volution', 'modular-afternoon', 'Noise Siang Bolong', 'fokus', 'Eksperimen di studio', 'photo-1617293109458-f51db3f9e033', [
    t('Pada Siang Hari', 'Senyawa', 142, 75199278, 'c572b462ab731deb11b1e6b3cd3e2909'),
    t('Sangkakala', 'Gabber Modus Operandi', 108, 571682152, 'a77ea3ec0dfdcd2824fa6b74ee90a98d'),
    t('Caruk', 'Uwalmassa', 175, 1641450442, 'f2985b8bf63954187c25405a3601a284'),
    t('The Gravitation', 'Mantra Vutura', 360, 3416636461, '4dfc8ca6d9373934898b2e0b962a5b0b'),
    t('Galactic', 'Bottlesmoker', 483, 2467329215, '82997b113219d58e9e84ae9a1650648d'),
    t('565', 'Tesla Manaf', 528, 3591688242, '249f47cc74a81b50d176c0d142a1b3ca'),
    t('Fatamorgana', 'Polka Wars', 264, 1239164902, '3e5bf2e795bdd95f9382f3fdb7ac6538'),
  ]),
  pl('volution', 'warehouse-2am', 'Gudang Pinggir Rel', 'naik', 'Gudang, lampu strobo, sampai subuh', 'photo-1762092892267-3a7e39e4bcaf', [
    t('Eling-Eling', 'Feel Koplo', 213, 3839009981, 'b8e7e622c2913e5f515e2cf775f20c48'),
    t('Lantai Dansa (Just Dance)', 'Midnight Quickie', 213, 1121469102, 'a7451eca97cac7065f07d2685dcf355e'),
    t('Serenata Jiwa Lara', 'Diskoria', 279, 897467402, '7501f9930d41d9f3117ece8c3798c45c'),
    t('Take Control', 'Kimokal', 327, 2403675845, 'b17c65a441c10213ce554d03266a326e'),
    t('Moonstone', 'Gizpel', 271, 2849220642, '2ae90dc7e9565986675a0e8072a8f457'),
    t('All Good', 'Dipha Barus', 193, 3664244722, 'ce71a5c834c7808f68a4a8c5140b62ad'),
    t('Tortuga II', 'Bottlesmoker', 238, 2467329165, '82997b113219d58e9e84ae9a1650648d'),
  ]),
  pl('volution', 'sunday-reset', 'Minggu Tanpa Notifikasi', 'santai', 'Minggu sore, beres-beres kamar', 'photo-1764081968565-c30ba2cab961', [
    t('Pop Princess', 'Grrrl Gang', 159, 2675275982, 'e18a9a81932e05d895d668bc9dd2b502'),
    t('Alexandra', 'Reality Club', 238, 2818440562, '16fdcccc0324d7a37ad2331aeff0eb20'),
    t('Timur', 'The Adams', 300, 646911462, 'ad22c6f19b5ce90b2a5c0a92c50ef96b'),
    t('Rehat', 'Kunto Aji', 354, 946547512, '58a4584233befab4d501d9aad6b760f5'),
    t('Secukupnya', 'Hindia', 205, 766509332, '23cc662ac90d414741c26754e0105d9d'),
    t('Semua Orang Pernah Sakit Hati', 'Lomba Sihir', 200, 1262636492, '2d4522350f5c69024d0cfcd119d50abf'),
    t('Désolé, Du Soleil', 'Bedchamber', 215, 2856947032, '249019222ec71944e82069abd167d8fd'),
  ]),
  pl('prima', 'pulang-jam-2', 'Lampu Kuning Flyover', 'santai', 'Perjalanan pulang tengah malam', 'photo-1667998567867-e7d9d4c179ba', [
    t('Kuning', 'Rumahsakit', 278, 4114389861, '250a428e58bcde403f5dd77b23f36dab'),
    t('Dan Bila...', 'Mondo Gascaro', 316, 136345768, 'c8b38a58a966e1f0e2fce1f8a2de5010'),
    t('Dalam Gelap', 'Bin Idris', 334, 3380934231, '0580e05e37457e14003c0a4e5eba5ad1'),
    t('Berdistraksi', 'Danilla', 211, 3217856591, '4facc5c2b6f39dbcbaef3a5d6008c367'),
    t('Angin Malam', 'Ikkubaru', 184, 1844525117, 'aa0fcceeb6ffc9ca225b88164c7dbde5'),
    t('Walking Back Home', 'Vira Talisa', 133, 134783496, '1153dc73c828dd7b1f374157acf2cbcb'),
    t('Riddle of The Night', 'Pamungkas', 202, 3154740041, '7294b02b7b91a34c537f8928996d343c'),
  ]),
  pl('prima', 'hujan-kopi-vinyl', 'Sisi B Musim Hujan', 'santai', 'Sore hujan di rumah, ganti piringan', 'photo-1496293455970-f8581aae0e3b', [
    t('Angin Pujaan Hujan', 'Payung Teduh', 212, 89506547, 'c9e97cb6cd3446a1e8d315daf7a2fd9c'),
    t('Musim Ujan', 'Sore', 287, 1340746132, 'f7db4703c7fd927be92f412415802147'),
    t('Tiap Senja', 'Float', 368, 3710783712, '90859ec2e34d71ad429f9350934f9aba'),
    t('Di Beranda', 'Banda Neira', 396, 3561307801, '33a189acdad167e362ef5864e61dcf63'),
    t('Alang-Alang', 'Tigapagi', 232, 2885535392, '808a0a449466e86b018452bb0281bbac'),
    t('Beranda Taman Hati', 'Dialog Dini Hari', 206, 140048089, '9e1af48c2f4b04a9073e90655eac72d9'),
    t('Ada Di Sana', 'Danilla', 198, 3217856511, '4facc5c2b6f39dbcbaef3a5d6008c367'),
  ]),
  pl('prima', 'slow-dance-dapur', 'Dansa Pelan Depan Kulkas', 'naik', 'Malam berdua di rumah', 'photo-1601148071764-8c3f50e9ab20', [
    t('Senandung Maaf', 'White Shoes & The Couples Company', 243, 2762585241, '9c056c440df447b328f11f15c6b43cc6'),
    t('Setengah Lima', 'Sore', 255, 473688772, '32f4f77338a64dc5209c893ce218152d'),
    t('Like It Was Meant To Be', 'Vira Talisa', 209, 2455547755, '5368330b4f88f6d81a16d72678c84d0d'),
    t('Love is a Holiday', 'Kurosuke', 240, 2484247341, '90a506331b00cf0430d84b900928ac3a'),
    t('Mesra-mesraannya kecil-kecilan dulu', 'Sal Priadi', 209, 1670251432, '3575ed089ea01115a8a327689b9baf62'),
    t('Saujana', 'Bilal Indrajaya', 202, 2332815175, '0578c282b1c6f5b53819c6a1284f5e17'),
    t('Balada Insan Muda', 'Diskoria', 293, 626745782, '2740fc417b6f9f89534c8d0ab1893d31'),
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
