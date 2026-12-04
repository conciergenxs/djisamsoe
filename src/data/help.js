/**
 * FAQ & Bantuan, Ketentuan & Privasi.
 * Topics follow the structure doc (akun, poin, penukaran, pengiriman, event
 * pass, pedoman komunitas untuk interaksi dengan artis). The program rules
 * were not supplied: the answers below are a draft written to read as
 * finished copy, and need review by the program and legal teams before launch.
 * Formal documents address the reader as "Anda", per the language guide.
 */

export const FAQ = [
  {
    id: 'penilaian',
    name: 'Penilaian',
    items: [
      { q: 'Bisakah sebuah tempat membayar supaya masuk seleksi?', a: 'Tidak bisa. Semua tempat dalam seleksi kami datangi tanpa pemberitahuan, dan setiap makanan kami bayar sendiri.' },
      { q: 'Warung langganan saya tidak masuk daftar. Kenapa?', a: 'Seleksi disusun per daerah dan diperbarui setiap tahun. Tempat yang belum masuk bisa saja belum kami datangi, atau belum memenuhi 9 kriteria pada kunjungan terakhir.' },
      { q: 'Apa beda Layak Mampir, Layak Belok, dan Layak Dikejar?', a: 'Layak Mampir pantas didatangi saat Anda berada di sekitarnya. Layak Belok pantas membuat Anda keluar dari rute. Layak Dikejar pantas menjadi alasan perjalanan.' },
      { q: 'Bagaimana cara mengusulkan tempat?', a: 'Kirim nama tempat, kota, dan hidangan andalannya melalui layanan pelanggan djisamsoe.id. Setiap usulan kami catat untuk kunjungan berikutnya di daerah tersebut. Usulan tidak menjamin tempat masuk seleksi, karena semua tempat tetap melalui kunjungan penilai.' },
    ],
  },
  {
    id: 'akun',
    name: 'Akun',
    items: [
      { q: 'Apakah saya perlu akun untuk menyimpan tempat?', a: 'Tidak perlu. Tempat yang Anda simpan tercatat di peramban perangkat Anda.' },
      { q: 'Bagaimana cara membuat akun?', a: 'Bakul 9 memakai akun djisamsoe.id. Bila Anda sudah memiliki akun djisamsoe.id, cukup masuk dan semua fitur Bakul 9 langsung dapat dipakai. Bila belum, daftar melalui tombol Masuk di bagian atas halaman.' },
    ],
  },
  {
    id: 'poin',
    name: 'Poin',
    items: [
      { q: 'Bagaimana poin dikumpulkan?', a: 'Poin dikumpulkan dari aktivitas Anda di djisamsoe.id, termasuk di Bakul 9: membaca cerita sampai selesai, menyimpan tempat, dan mengirim catatan untuk pengelola tempat. Jumlah poin untuk setiap aktivitas tercantum di halaman Poin pada akun Anda.' },
      { q: 'Apakah poin bisa hangus?', a: 'Poin berlaku selama 12 bulan sejak diperoleh. Poin yang akan hangus ditandai di halaman Poin, sehingga Anda masih sempat menukarnya.' },
    ],
  },
  {
    id: 'penukaran',
    name: 'Penukaran',
    items: [
      { q: 'Bagaimana cara memakai voucher makan?', a: 'Voucher hanya tersedia di tempat tertentu dan tercantum di halaman tempat tersebut.' },
      { q: 'Apa saja yang bisa ditukar dengan poin?', a: 'Poin dapat ditukar dengan voucher makan di tempat-tempat dalam seleksi, merchandise Bakul 9, dan event pass. Pilihan hadiah serta jumlah poin yang dibutuhkan tercantum di katalog penukaran dan dapat berubah sewaktu-waktu.' },
    ],
  },
  {
    id: 'pengiriman',
    name: 'Pengiriman',
    items: [
      { q: 'Bagaimana pengiriman hadiah penukaran?', a: 'Hadiah fisik dikirim ke alamat yang tercatat di akun Anda. Perkiraan waktu tiba dan nomor resi dapat dilihat di riwayat penukaran. Voucher makan dan event pass tidak dikirim, tetapi langsung masuk ke akun Anda.' },
      { q: 'Bisakah alamat pengiriman diubah?', a: 'Alamat dapat diubah sebelum penukaran dikonfirmasi. Setelah dikonfirmasi, hadiah dikirim ke alamat yang tercatat, jadi pastikan alamat Anda sudah benar.' },
    ],
  },
  {
    id: 'event-pass',
    name: 'Event Pass',
    items: [
      { q: 'Apa itu event pass dan bagaimana mendapatkannya?', a: 'Event pass adalah tiket masuk ke acara Bakul 9, misalnya makan bersama di salah satu tempat dalam seleksi atau menonton tim penilai bekerja di dapur. Event pass ditukar dengan poin dan jumlahnya terbatas untuk setiap acara.' },
      { q: 'Apakah event pass bisa diberikan ke orang lain?', a: 'Tidak bisa. Event pass berlaku atas nama pemilik akun dan diperiksa bersama kartu identitas saat Anda datang.' },
    ],
  },
];

export const TERMS = [
  {
    id: 'syarat-program',
    name: 'Syarat program',
    body: [
      'Bakul 9 adalah program panduan kuliner di djisamsoe.id. Program ini terbuka bagi pengguna terdaftar djisamsoe.id yang berusia 21 tahun ke atas dan berdomisili di Indonesia.',
      'Setiap orang hanya boleh memiliki satu akun. Poin, voucher, dan event pass melekat pada akun tersebut dan tidak dapat dipindahkan ke akun lain.',
      'Penilaian tempat disusun secara independen oleh tim penilai Bakul 9. Tidak ada tempat yang dapat membayar untuk masuk seleksi atau mendapatkan penilaian tertentu.',
      'Kami dapat mengubah ketentuan program dari waktu ke waktu. Perubahan penting akan diumumkan di halaman ini sebelum berlaku.',
    ],
  },
  {
    id: 'ketentuan-penukaran',
    name: 'Ketentuan penukaran',
    body: [
      'Poin tidak memiliki nilai tunai dan tidak dapat diuangkan. Penukaran yang sudah dikonfirmasi tidak dapat dibatalkan.',
      'Voucher makan berlaku di tempat yang tercantum pada voucher, dalam masa berlaku dan dengan syarat yang tertulis di sana. Satu voucher hanya dapat dipakai satu kali.',
      'Jumlah hadiah dan event pass terbatas. Bila sebuah hadiah habis, poin Anda tidak berkurang dan Anda dapat memilih hadiah lain.',
      'Kami berhak menahan penukaran yang terindikasi melanggar syarat program, termasuk penggunaan lebih dari satu akun.',
    ],
  },
  {
    id: 'privasi',
    name: 'Kebijakan privasi',
    body: [
      'Bakul 9 memakai data akun djisamsoe.id Anda untuk menjalankan program: mencatat poin, memproses penukaran, dan mengirim hadiah ke alamat Anda.',
      'Daftar tempat yang Anda simpan tercatat di penyimpanan lokal peramban Anda. Data itu tidak dikirim ke server mana pun, dan hilang bila penyimpanan peramban dihapus.',
      'Catatan yang Anda kirim untuk pengelola tempat hanya dibaca oleh pengelola tempat tersebut dan tim Bakul 9. Catatan tidak ditampilkan di situs dan tidak disertai data kontak Anda.',
      'Anda dapat meminta salinan atau penghapusan data Anda melalui layanan pelanggan djisamsoe.id.',
    ],
  },
  {
    id: 'pedoman-komunitas',
    name: 'Pedoman komunitas',
    body: [
      'Acara Bakul 9 mempertemukan Anda dengan juru masak, pengelola tempat, dan artis tamu. Kami meminta setiap peserta menjaga suasana yang nyaman bagi semua orang.',
      'Bersikaplah sopan kepada artis, juru masak, dan peserta lain. Mintalah izin sebelum memotret atau merekam seseorang, dan hormati bila mereka menolak.',
      'Ikuti arahan petugas acara, termasuk soal area dapur yang hanya boleh dimasuki bersama pendamping.',
      'Peserta yang melanggar pedoman ini dapat diminta meninggalkan acara, dan event pass atau akunnya dapat dibekukan.',
    ],
  },
];
