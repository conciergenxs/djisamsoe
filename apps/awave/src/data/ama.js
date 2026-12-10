/**
 * Ask Me Anything: each channel's live session with one guest star, about
 * two hours long, run like a discussion thread. Fans ask, everyone upvotes,
 * the guest answers the questions they pick, live.
 *
 * AMA_NAME is the program's working name; the final one comes later, so it
 * lives here and nowhere else.
 *
 * A session:
 * - since: minutes the session has been live when a visitor first opens it.
 * - op: the guest's opening post, pinned on top of the thread.
 * - thread: questions already asked. ago: minutes before that first visit.
 *   answer: the guest's answer (after: minutes after the question).
 *   replies: other fans chiming in.
 * - soon: questions the guest answers while the visitor is on the page, in
 *   this order (question id and answer).
 * - incoming: new questions arriving from other fans while the page is open.
 * - next: the channel's next session.
 */

export const AMA_NAME = 'Ask Me Anything';
export const AMA_SHORT = 'AMA';
export const AMA_LENGTH = 120; // minutes

export const AMA = {
  mild: {
    id: 'mild-2026-12-08',
    since: 47,
    viewers: 1284,
    photo: 'photo-1688039763592-19d77744322e',
    guest: { name: 'Nayla Kirana', short: 'Nayla', role: 'Penyanyi & penulis lagu' },
    title: 'Gw Nayla Kirana. Album pertama gw direkam di kamar kos. Tanya apa aja!',
    op: 'Halo semua! Album pertama gw, Kamar Nomor 7, gw rekam sendiri di kamar kos: satu mic, satu laptop, dan selimut buat redam suara. Dua jam ke depan gw di sini. Tanya apa aja soal mulai bikin lagu, manggung pertama, atau gagal-gagalnya. Yang paling banyak di-upvote gw jawab duluan ya.',
    thread: [
      { id: 'm1', by: 'anakkos.bdg', ago: 44, votes: 342, text: 'Kak, pas rekam di kamar kos gimana ngakalin suara tetangga sama motor lewat? Kos gw deket jalan raya.',
        answer: { after: 3, text: 'Rekam jam 2 sampai 4 pagi, itu jam paling sepi. Selimut tebel digantung di belakang mic, bukan di depannya. Dan jangan takut ada noise dikit, kadang itu yang bikin lagunya kerasa hidup.' },
        replies: [{ by: 'rizkywav', ago: 38, votes: 41, text: 'jam 2 pagi tapi tetangga kos gw malah lagi main gitar wkwk' }] },
      { id: 'm2', by: 'dikadrum', ago: 41, votes: 287, text: 'Lagu pertama yang lo tulis masih lo nyanyiin sampai sekarang nggak?',
        answer: { after: 6, text: 'Masih, tapi chord-nya udah gw ganti semua haha. Liriknya sengaja nggak gw ubah, biar inget dulu gw nulisnya pas umur berapa.' } },
      { id: 'm3', by: 'si.tiara', ago: 36, votes: 198, text: 'Gimana cara ngumpulin keberanian buat manggung pertama kali? Gw udah punya 5 lagu tapi takut banget.',
        replies: [{ by: 'jalur.kiri', ago: 30, votes: 18, text: 'sama, gw juga nungguin jawaban ini' }] },
      { id: 'm4', by: 'bassbetot', ago: 33, votes: 156, text: 'Pernah ditolak kurasi festival nggak? Gimana nyikapinnya?',
        answer: { after: 4, text: 'Pernah, tiga kali berturut-turut. Yang gw lakuin: minta feedback, rapihin demo, kirim lagi tahun depannya. Ditolak itu jawaban buat tahun itu, bukan buat selamanya.' } },
      { id: 'm5', by: 'nadiaa_', ago: 27, votes: 121, text: 'Rekomendasi mic buat pemula dong kak, budget pas-pasan.' },
      { id: 'm6', by: 'jalur.kiri', ago: 22, votes: 88, text: 'Lo nulis lirik dulu atau musik dulu?',
        answer: { after: 5, text: 'Hampir selalu melodi dulu, sambil gumam asal. Lirik nyusul pas gw udah tahu lagunya mau ngomong apa.' } },
      { id: 'm7', by: 'kopisusu.malam', ago: 16, votes: 64, text: 'Gimana bagi waktu antara kerja kantoran sama bikin musik? Gw sering burnout.' },
      { id: 'm8', by: 'arga.p', ago: 9, votes: 37, text: 'Ada rencana tur ke luar Jawa nggak?' },
      { id: 'm9', by: 'mutiara.s', ago: 4, votes: 22, text: 'Lagu favorit lo di album sendiri yang mana?' },
    ],
    soon: [
      ['m3', 'Lima lagu itu udah lebih dari cukup! Gig pertama gw cuma bawa tiga. Cari open mic yang penontonnya dikit dulu, anggap aja latihan di depan orang. Grogi nggak bakal hilang, lo cuma makin jago bawanya.'],
      ['m5', 'Nggak usah mahal. Mic dinamis yang harganya sejutaan ke bawah udah cukup buat vokal, apalagi kalau ruangannya belum diredam. Yang lebih ngaruh itu posisi lo nyanyi, bukan mereknya.'],
      ['m7', 'Gw pernah di posisi itu. Kuncinya kecil tapi rutin: 30 menit tiap malam lebih ngaruh daripada begadang seminggu sekali. Istirahat juga bagian dari proses, bukan kemunduran.'],
      ['m9', 'Lagu terakhir di album. Gw tulis paling belakangan, pas semua lagu lain udah jadi, jadi rasanya kayak nutup satu bab.'],
    ],
    incoming: [
      ['yogi.gtr', 'Lo pakai tuning standar atau suka utak-atik?'],
      ['salsabila', 'Lagu apa yang bikin lo pengen nulis lagu pertama kali?'],
      ['wawan.drum', 'Pernah ngerasa mau berhenti bikin musik nggak kak?'],
      ['dewi.r', 'Gimana cara dapetin feedback jujur dari orang lain?'],
      ['farhan_', 'Demo pertama lo diupload di mana kak?'],
      ['tasya.m', 'Lebih seneng manggung kecil atau festival gede?'],
      ['bayu.k', 'Ada tips biar suara nggak cepet serak pas manggung?'],
      ['raka.s', 'Kapan rilis lagu baru kak?'],
      ['nina.w', 'Lo nulis lagu pas lagi sedih atau pas sedihnya udah lewat?'],
      ['ilham.bdg', 'Kalau bisa milih, mau kolaborasi sama siapa?'],
    ],
    next: { name: 'Dimas Arya', role: 'Vokalis Rawa Biru', at: '2026-12-12T20:00:00+07:00' },
  },

  volution: {
    id: 'volution-2026-12-08',
    since: 63,
    viewers: 976,
    photo: 'photo-1642177192159-f76c78e07690',
    guest: { name: 'Maura Lin', short: 'Maura', role: 'Produser & DJ' },
    title: 'Gw Maura Lin. Mulai dari laptop bekas, sekarang main tiap Jumat. AMA!',
    op: 'Halo, gw Maura. Gw mulai bikin beat pakai laptop lungsuran kakak gw, sekarang main tiap Jumat di klub kecil di Jakarta Selatan. Dua jam ke depan bebas tanya soal produksi, manggung, atau bangun komunitas. Upvote yang mau lo dengar jawabannya duluan.',
    thread: [
      { id: 'v1', by: 'beatkamar', ago: 60, votes: 412, text: 'DAW pertama lo apa? Sekarang masih pakai yang sama?',
        answer: { after: 4, text: 'Dulu pakai versi gratisan yang udah ada di laptop. Sekarang udah ganti, tapi jujur lagu gw yang paling banyak diputar dibikin pas masih pakai yang gratisan itu. Alat itu belakangan.' },
        replies: [{ by: 'lofi.anak', ago: 52, votes: 52, text: 'setuju banget, keterbatasan malah bikin kreatif' }] },
      { id: 'v2', by: 'sinta.dj', ago: 55, votes: 301, text: 'Gimana cara dapet slot main pertama kali di klub?',
        answer: { after: 5, text: 'Datang terus ke acaranya sebelum minta main. Kenalan sama yang ngurus, bantu-bantu, kasih mixtape. Slot pertama gw jam 9 malam pas klub masih kosong, dan itu nggak papa.' } },
      { id: 'v3', by: 'noise.pinggiran', ago: 48, votes: 233, text: 'Menurut lo skena elektronik lokal sekarang lagi ke arah mana?' },
      { id: 'v4', by: 'rani.visual', ago: 42, votes: 176, text: 'Lo bikin visual sendiri buat set lo?',
        answer: { after: 6, text: 'Awalnya iya, seadanya. Sekarang kolaborasi sama temen VJ. Saran gw: cari partner visual dari awal, dua skena itu saling ngangkat.' } },
      { id: 'v5', by: 'kevin.mix', ago: 35, votes: 140, text: 'Tips biar transisi nggak berantakan pas mixing live?',
        replies: [{ by: 'gudang.rel', ago: 31, votes: 9, text: 'ini penting banget buat gw minggu depan main pertama' }] },
      { id: 'v6', by: 'ayu.synth', ago: 27, votes: 97, text: 'Hardware pertama yang worth dibeli buat pemula apa?' },
      { id: 'v7', by: 'gudang.rel', ago: 19, votes: 71, text: 'Pernah main di acara yang penontonnya cuma lima orang?',
        answer: { after: 3, text: 'Sering! Salah satu set terbaik gw malah di depan tujuh orang. Main buat yang dateng, bukan buat yang nggak dateng.' } },
      { id: 'v8', by: 'dimas.k', ago: 11, votes: 40, text: 'Genre apa yang lagi sering lo dengerin buat referensi?' },
      { id: 'v9', by: 'putri.ln', ago: 5, votes: 18, text: 'Ada rencana bikin label sendiri?' },
    ],
    soon: [
      ['v3', 'Lagi seru banget, karena makin banyak yang nyampur bunyi lokal kayak koplo, gamelan, sampai dangdut ke dance music tanpa malu-malu. Itu yang bikin kita beda dari skena di negara lain.'],
      ['v5', 'Latihan phrasing. Hitung 8 bar, 16 bar, sampai lo nggak perlu ngitung lagi. Rekam set latihan lo sendiri terus dengerin ulang besoknya. Itu guru paling jujur.'],
      ['v6', 'Jangan buru-buru beli hardware. Satu controller sederhana plus headphone yang jujur udah cukup buat setahun pertama. Duitnya mending buat dateng ke gig orang lain dan belajar.'],
      ['v9', 'Kepikiran, tapi pelan-pelan. Mungkin mulai dari rilis kompilasi temen-temen satu tongkrongan dulu.'],
    ],
    incoming: [
      ['fajar.bpm', 'BPM favorit lo buat opening set berapa?'],
      ['lala.vinyl', 'Lo main pakai vinyl juga nggak?'],
      ['tegar.s', 'Gimana cara nolak gig yang bayarannya nggak layak?'],
      ['rina.k', 'Produser lokal siapa yang lagi lo pantau?'],
      ['bimo.808', 'Boleh nggak sih pakai sample dari lagu lain buat rilis?'],
      ['citra.p', 'Gimana jaga energi kalau main sampai subuh?'],
      ['hadi.w', 'Lo nyiapin setlist atau lebih banyak improvisasi?'],
      ['eka.m', 'Track lo yang paling susah diselesaiin yang mana?'],
      ['johan.r', 'Mulai belajar produksi umur berapa kak?'],
      ['mira.s', 'Rekomendasi tempat gig kecil di Jakarta dong.'],
    ],
    next: { name: 'Laras Pinta', role: 'Desainer poster gig', at: '2026-12-13T19:00:00+07:00' },
  },

  prima: {
    id: 'prima-2026-12-08',
    since: 38,
    viewers: 842,
    photo: 'photo-1496293455970-f8581aae0e3b',
    guest: { name: 'Tara Wening', short: 'Tara', role: 'Penyanyi' },
    title: 'Gw Tara Wening. Hampir semua lagu gw ditulis lewat tengah malam. Tanya apa aja.',
    op: 'Halo, Tara di sini. Hampir semua lagu gw ditulis lewat tengah malam, jadi jam segini pas banget buat ngobrol. Dua jam ke depan gw jawab sebanyak yang gw bisa. Pelan-pelan aja, nggak usah buru-buru.',
    thread: [
      { id: 'p1', by: 'tengah.malam', ago: 35, votes: 276, text: 'Kenapa lagu-lagu lo kerasa lebih masuk kalau didengerin malam?',
        answer: { after: 4, text: 'Mungkin karena gw nulisnya juga malam. Jam segitu kepala lebih jujur, dan gw nggak sempat sok-sokan. Lagunya jadi ngikut.' } },
      { id: 'p2', by: 'kaset.lama', ago: 31, votes: 214, text: 'Lagu lama apa yang paling sering lo puter pas jalan pulang?' },
      { id: 'p3', by: 'insomnia.club', ago: 28, votes: 190, text: 'Ada ritual khusus sebelum nulis lagu?',
        answer: { after: 3, text: 'Matiin lampu utama, nyalain lampu meja, bikin teh. Terus duduk aja tanpa maksa. Kalau sejam nggak keluar apa-apa, ya udah, tidur.' },
        replies: [{ by: 'senja.sore', ago: 22, votes: 29, text: 'lampu meja itu beneran ngaruh sih' }] },
      { id: 'p4', by: 'vinyl.loak', ago: 24, votes: 151, text: 'Album yang wajib didengerin utuh dari awal sampai akhir menurut lo?' },
      { id: 'p5', by: 'rumah.jauh', ago: 19, votes: 118, text: 'Gimana caranya nulis lagu sedih tanpa ikut tenggelam?',
        answer: { after: 5, text: 'Gw kasih jarak. Nulis pas lagi sedih boleh, tapi ngerapihinnya nanti pas udah lebih tenang. Lagu sedih yang bagus biasanya ditulis sama orang yang udah bisa ngelihat sedihnya dari luar.' } },
      { id: 'p6', by: 'lampu.kuning', ago: 14, votes: 86, text: 'Dulu suka request lagu ke radio nggak?' },
      { id: 'p7', by: 'hujan.rintik', ago: 9, votes: 52, text: 'Lagu lo yang paling personal yang mana?' },
      { id: 'p8', by: 'nanda.p', ago: 6, votes: 31, text: 'Bakal ada konser akustik nggak?' },
      { id: 'p9', by: 'gilang.r', ago: 2, votes: 14, text: 'Lo dengerin podcast A Wave Prima juga nggak?' },
    ],
    soon: [
      ['p2', 'Lagu-lagu dari kaset rekaman radio yang dulu sering diputar di mobil keluarga. Kualitasnya jelek, ada suara penyiarnya motong di tengah, tapi justru itu yang bikin nyaman.'],
      ['p6', 'Sering banget! Dulu nelpon radio jam 11 malam cuma buat request satu lagu, terus nungguin sampai diputar. Kadang baru diputar jam 1. Sabar itu kebentuk dari situ.'],
      ['p4', 'Album yang urutannya disusun kayak cerita. Coba dengerin satu album tanpa shuffle minggu ini, terus rasain bedanya. Gw nggak mau sebut satu judul, nanti yang lain ngambek haha.'],
      ['p9', 'Dengerin dong, apalagi episode yang ngobrolin kaset rekaman dari radio. Kena banget.'],
    ],
    incoming: [
      ['sekar.m', 'Lagu yang pas buat nemenin begadang ngerjain skripsi apa kak?'],
      ['tio.a', 'Lebih suka nyanyi diiringi gitar atau piano?'],
      ['rahma.n', 'Pernah nulis lagu buat orang tertentu?'],
      ['adit.w', 'Gimana biar nggak overthinking tiap mau rilis?'],
      ['wulan.s', 'Playlist malam lo isinya apa aja?'],
      ['bagus.h', 'Ada lagu yang nyesel lo rilis?'],
      ['intan.k', 'Kalau bukan penyanyi, lo mau jadi apa?'],
      ['reza.f', 'Lagu terakhir yang bikin lo nangis apa?'],
      ['dina.l', 'Tips nyanyi pelan tapi tetap kedengeran jelas?'],
      ['yoga.p', 'Kapan terakhir lo dengerin radio?'],
    ],
    next: { name: 'Bagas Lirih', role: 'Penyiar radio malam', at: '2026-12-14T22:00:00+07:00' },
  },
};
