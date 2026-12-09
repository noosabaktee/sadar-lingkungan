/* =========================================================
   DATA KONTEN — Sadar Lingkungan
   Ubah teks di file ini untuk memperbarui isi website
   tanpa perlu menyentuh logika di main.js / games.js.
   ========================================================= */

const DATA = {};

/* Alamat email penerima formulir Kontak & Saran.
   Pesan dikirim lewat layanan gratis FormSubmit (https://formsubmit.co), jadi tidak perlu server.
   - Pengiriman PERTAMA memicu email "Activate Form" ke alamat ini. Klik tautannya sekali,
     setelah itu semua pesan langsung masuk ke inbox.
   - FormSubmit tidak bekerja jika index.html dibuka langsung sebagai file (file:///...).
     Website harus diakses lewat hosting (GitHub Pages, Netlify, dll.) atau server lokal.
   - Kosongkan ("") untuk mematikan pengiriman: pesan hanya disimpan di perangkat pengunjung. */
DATA.contactEmail = "qawisaid3@gmail.com";

/* ---------- 7 jenis plastik (kode resin) ---------- */
DATA.resin = [
  { code: 1, name: "PET / PETE", full: "Polyethylene Terephthalate",
    examples: "Botol air mineral, botol minuman ringan, botol kecap & minyak goreng",
    recycle: 3, recycleText: "Mudah didaur ulang",
    tip: "Dirancang untuk sekali pakai. Jangan diisi ulang berkali-kali dan jangan dijemur di bawah terik matahari. Setelah kosong, bilas, pipihkan, lalu setor." },
  { code: 2, name: "HDPE", full: "High-Density Polyethylene",
    examples: "Botol sampo, botol deterjen cair, botol susu, wadah oli",
    recycle: 3, recycleText: "Mudah didaur ulang",
    tip: "Plastik yang kuat dan relatif aman. Banyak diterima bank sampah karena nilainya cukup baik." },
  { code: 3, name: "PVC / V", full: "Polyvinyl Chloride",
    examples: "Pipa paralon, selang, kabel, beberapa mainan & pembungkus",
    recycle: 1, recycleText: "Sulit didaur ulang",
    tip: "Hindari untuk wadah makanan dan jangan pernah dibakar karena asapnya sangat berbahaya." },
  { code: 4, name: "LDPE", full: "Low-Density Polyethylene",
    examples: "Kantong kresek, plastik pembungkus makanan, plastik wrap",
    recycle: 2, recycleText: "Bisa, tapi jarang diterima",
    tip: "Paling sering mencemari selokan. Kurangi dengan membawa tas sendiri, atau pakai ulang kresek yang masih bagus." },
  { code: 5, name: "PP", full: "Polypropylene",
    examples: "Wadah makanan, tutup botol, gelas plastik minuman, sedotan",
    recycle: 2, recycleText: "Cukup mudah didaur ulang",
    tip: "Tahan panas, sehingga sering dipakai untuk wadah makanan. Cuci bersih jika ingin dipakai ulang." },
  { code: 6, name: "PS", full: "Polystyrene (termasuk styrofoam)",
    examples: "Styrofoam kotak makan, gelas kopi sekali pakai, sendok & garpu plastik",
    recycle: 1, recycleText: "Sulit didaur ulang",
    tip: "Hindari untuk makanan panas atau berminyak. Bawa wadah sendiri saat membeli makanan." },
  { code: 7, name: "OTHER / O", full: "Lainnya (campuran berbagai plastik)",
    examples: "Galon air, kemasan sachet berlapis, beberapa botol bayi & peralatan elektronik",
    recycle: 1, recycleText: "Umumnya sulit didaur ulang",
    tip: "Kemasan berlapis seperti sachet sulit dipisahkan. Pilih kemasan besar atau isi ulang." }
];

/* ---------- Mesin waktu: perkiraan lama terurai (tahun) ---------- */
DATA.decay = [
  { name: "Kulit pisang", years: 0.1, label: "± 1 bulan", emoji: "🍌" },
  { name: "Kantong plastik", years: 20, label: "± 20 tahun", emoji: "🛍️" },
  { name: "Gelas styrofoam", years: 50, label: "± 50 tahun", emoji: "🥡" },
  { name: "Sedotan plastik", years: 200, label: "± 200 tahun", emoji: "🥤" },
  { name: "Ring kaleng minuman", years: 400, label: "± 400 tahun", emoji: "⭕" },
  { name: "Botol plastik", years: 450, label: "± 450 tahun", emoji: "🧴" },
  { name: "Popok sekali pakai", years: 450, label: "± 450 tahun", emoji: "👶" },
  { name: "Tali pancing", years: 600, label: "± 600 tahun", emoji: "🎣" }
];

/* ---------- Kalkulator jejak plastik ---------- */
/* berat dalam gram per barang (perkiraan rata-rata) */
DATA.calc = [
  { id: "kresek", name: "Kantong kresek", grams: 6, start: 3, emoji: "🛍️", swap: "Bawa tas kain lipat di tas atau motor." },
  { id: "botol", name: "Botol minum kemasan", grams: 18, start: 3, emoji: "🧴", swap: "Bawa tumbler dan isi ulang di rumah atau kantor." },
  { id: "gelas", name: "Gelas plastik minuman", grams: 12, start: 2, emoji: "🥤", swap: "Bawa tumbler saat jajan kopi atau es teh." },
  { id: "sedotan", name: "Sedotan", grams: 0.5, start: 3, emoji: "🥢", swap: "Bilang \"tanpa sedotan, ya\" saat memesan minuman." },
  { id: "sachet", name: "Bungkus sachet / camilan", grams: 2, start: 5, emoji: "🍬", swap: "Pilih kemasan besar atau isi ulang (refill)." },
  { id: "styro", name: "Wadah makanan sekali pakai", grams: 10, start: 1, emoji: "🥡", swap: "Bawa rantang atau kotak makan saat membeli makanan." }
];

/* ---------- Kartu tukar kebiasaan ---------- */
DATA.swaps = [
  { from: "Kantong kresek", fromEmoji: "🛍️", to: "Tas belanja kain", toEmoji: "👜", why: "Satu tas kain bisa dipakai ratusan kali." },
  { from: "Air minum kemasan", fromEmoji: "🧴", to: "Tumbler isi ulang", toEmoji: "🫗", why: "Lebih hemat uang dan mengurangi botol bekas." },
  { from: "Sedotan plastik", fromEmoji: "🥤", to: "Minum langsung / sedotan bambu", toEmoji: "🎋", why: "Kebanyakan minuman sebenarnya tidak butuh sedotan." },
  { from: "Styrofoam makanan", fromEmoji: "🥡", to: "Rantang / kotak makan", toEmoji: "🍱", why: "Makanan tetap hangat dan tidak bercampur zat dari kemasan." },
  { from: "Sendok plastik", fromEmoji: "🥄", to: "Alat makan sendiri", toEmoji: "🍴", why: "Simpan satu set di tas kerja atau sekolah." },
  { from: "Sabun sachet", fromEmoji: "🧼", to: "Isi ulang (refill)", toEmoji: "♻️", why: "Satu botol dipakai terus, cukup diisi ulang." },
  { from: "Plastik bungkus sayur", fromEmoji: "🥬", to: "Kantong jaring / wadah sendiri", toEmoji: "🧺", why: "Sayur tetap segar dan pasar jadi bebas kresek." },
  { from: "Tisu basah", fromEmoji: "🧻", to: "Sapu tangan / lap kain", toEmoji: "🧣", why: "Banyak tisu basah mengandung serat plastik." }
];

/* ---------- Tip harian ---------- */
DATA.tips = [
  "Taruh tas kain lipat di dalam tas atau jok motor, supaya tidak lupa saat belanja mendadak.",
  "Saat memesan minuman, katakan \"tanpa sedotan\" sebelum pesanan dibuat.",
  "Saat pesan makanan daring, matikan pilihan alat makan plastik jika tersedia.",
  "Isi tumbler di rumah sebelum berangkat. Hemat uang, hemat botol.",
  "Pilih kemasan besar daripada banyak kemasan kecil. Sampahnya lebih sedikit.",
  "Simpan kresek yang masih bagus untuk dipakai lagi sebagai kantong sampah.",
  "Bawa wadah sendiri saat membeli gorengan, bakso, atau lauk di warung.",
  "Siapkan dua tempat sampah di dapur: satu untuk organik, satu untuk anorganik.",
  "Bilas botol dan gelas plastik sebelum dibuang supaya bisa diterima pendaur ulang.",
  "Ajak satu anggota keluarga ikut tantangan 7 hari tanpa kantong plastik.",
  "Ubah sisa sayur dan kulit buah menjadi kompos untuk tanaman di rumah.",
  "Belanja di pasar? Bawa keranjang atau kantong jaring untuk sayur dan buah."
];

/* ---------- Siklus (Pilar 2) ---------- */
DATA.cycle = [
  { title: "Mencegah", tag: "Tips Harian", color: "sage",
    text: "Langkah paling penting: kurangi plastik sejak awal. Bawa tas belanja dan tumbler, hindari sedotan sekali pakai, dan pilih produk dengan kemasan seminimal mungkin.",
    link: "#tips", linkText: "Lihat tips harian" },
  { title: "Memilah", tag: "Panduan Daur Ulang", color: "clay",
    text: "Pisahkan sampah berdasarkan jenisnya, lalu bersihkan kemasan sebelum didaur ulang. Sampah yang tercampur sisa makanan sulit diolah dan akhirnya dibuang ke TPA.",
    link: "#daur-ulang-game", linkText: "Latihan lewat game" },
  { title: "Menyalurkan", tag: "Sirkulasi", color: "sky",
    text: "Bawa plastik yang sudah dipilah ke bank sampah, pengepul, atau fasilitas daur ulang. Dengan begitu plastik kembali menjadi bahan baku, bukan pencemar.",
    link: "#artikel", linkText: "Baca soal bank sampah" }
];

/* ---------- Game Pilah Sampah ---------- */
DATA.sortItems = [
  { name: "Kulit pisang", emoji: "🍌", bin: "organik", why: "Kulit buah mudah membusuk dan bisa jadi kompos." },
  { name: "Sisa nasi", emoji: "🍚", bin: "organik", why: "Sisa makanan termasuk sampah organik." },
  { name: "Daun kering", emoji: "🍂", bin: "organik", why: "Daun akan terurai alami dan bagus untuk kompos." },
  { name: "Kulit telur", emoji: "🥚", bin: "organik", why: "Kulit telur bisa dihancurkan untuk pupuk tanaman." },
  { name: "Ampas kopi", emoji: "☕", bin: "organik", why: "Ampas kopi adalah bahan kompos yang baik." },
  { name: "Tulang ikan", emoji: "🐟", bin: "organik", why: "Sisa hewan termasuk sampah organik." },
  { name: "Botol plastik", emoji: "🧴", bin: "anorganik", why: "Botol PET mudah didaur ulang. Bilas dulu, ya." },
  { name: "Kaleng minuman", emoji: "🥫", bin: "anorganik", why: "Kaleng aluminium punya nilai jual tinggi di bank sampah." },
  { name: "Kardus", emoji: "📦", bin: "anorganik", why: "Kardus kering bisa didaur ulang jadi kertas baru." },
  { name: "Koran bekas", emoji: "📰", bin: "anorganik", why: "Kertas yang kering dan bersih bisa didaur ulang." },
  { name: "Gelas plastik", emoji: "🥤", bin: "anorganik", why: "Gelas plastik (PP/PET) bisa didaur ulang setelah dibilas." },
  { name: "Botol kaca", emoji: "🍾", bin: "anorganik", why: "Kaca bisa dilebur dan dibuat ulang berkali-kali." },
  { name: "Baterai bekas", emoji: "🔋", bin: "b3", why: "Baterai mengandung logam berat yang berbahaya." },
  { name: "Lampu bekas", emoji: "💡", bin: "b3", why: "Lampu hemat energi mengandung merkuri." },
  { name: "Obat kedaluwarsa", emoji: "💊", bin: "b3", why: "Obat bisa mencemari air tanah jika dibuang sembarangan." },
  { name: "Kaleng semprot", emoji: "🧯", bin: "b3", why: "Kaleng aerosol bertekanan dan bisa mengandung bahan kimia." },
  { name: "Popok bekas", emoji: "👶", bin: "residu", why: "Popok sekali pakai tidak bisa didaur ulang." },
  { name: "Puntung rokok", emoji: "🚬", bin: "residu", why: "Filter rokok mengandung plastik dan racun, tidak bisa diolah." },
  { name: "Tisu bekas", emoji: "🧻", bin: "residu", why: "Tisu kotor tidak bisa didaur ulang." },
  { name: "Bungkus sachet", emoji: "🍬", bin: "residu", why: "Sachet berlapis plastik dan aluminium, sangat sulit didaur ulang." },
  { name: "Styrofoam kotor", emoji: "🥡", bin: "residu", why: "Styrofoam bekas makanan yang berminyak sulit diolah." }
];
DATA.binNames = { organik: "Organik", anorganik: "Anorganik", b3: "B3", residu: "Residu" };

/* ---------- Tantangan ---------- */
DATA.challenges = [
  { id: "c1", text: "7 hari tanpa kantong plastik", pts: 20 },
  { id: "c2", text: "Bawa tumbler minuman setiap hari", pts: 20 },
  { id: "c3", text: "Memilah sampah mandiri di rumah", pts: 20 },
  { id: "c4", text: "Bersihkan lingkungan bersama teman", pts: 20 },
  { id: "c5", text: "Menolak sedotan plastik seminggu", pts: 20 },
  { id: "c6", text: "Bawa wadah sendiri saat beli makanan", pts: 20 },
  { id: "c7", text: "Setor sampah ke bank sampah", pts: 20 },
  { id: "c8", text: "Ajak 1 orang ikut tantangan ini", pts: 20 }
];
DATA.badges = [
  { need: 1, name: "Langkah Pertama", desc: "Selesaikan 1 tantangan", icon: "i-sprout" },
  { need: 3, name: "Pejuang Hijau", desc: "Selesaikan 3 tantangan", icon: "i-leaf" },
  { need: 6, name: "Penjaga Bumi", desc: "Selesaikan 6 tantangan", icon: "i-heart" },
  { need: 8, name: "Pahlawan Lingkungan", desc: "Selesaikan semua tantangan", icon: "i-trophy" }
];
DATA.weekDays = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

/* ---------- Kuis ---------- */
DATA.quiz = [
  { q: "Berapa lama perkiraan botol plastik bisa terurai di alam?",
    options: ["Sekitar 5 tahun", "Sekitar 50 tahun", "Sekitar 450 tahun", "Tidak sampai setahun"], answer: 2,
    explain: "Botol plastik diperkirakan butuh sekitar 450 tahun untuk terurai. Itu pun hanya pecah menjadi mikroplastik." },
  { q: "Apa yang dimaksud dengan mikroplastik?",
    options: ["Plastik khusus untuk alat elektronik", "Potongan plastik berukuran kurang dari 5 mm", "Plastik yang mudah terurai", "Plastik berbahan alami"], answer: 1,
    explain: "Mikroplastik adalah potongan plastik yang sangat kecil (di bawah 5 mm) dan bisa masuk ke rantai makanan." },
  { q: "Angka 1 di dalam segitiga daur ulang (PET) biasanya ada pada…",
    options: ["Pipa paralon", "Botol air mineral", "Kantong kresek", "Styrofoam"], answer: 1,
    explain: "Kode 1 (PET) paling sering dipakai untuk botol air mineral dan minuman ringan." },
  { q: "Sebelum botol bekas disetor ke bank sampah, sebaiknya…",
    options: ["Langsung dibuang bersama sisa makanan", "Dibilas, dikeringkan, lalu dipipihkan", "Dibakar agar lebih kecil", "Diisi pasir"], answer: 1,
    explain: "Botol yang bersih dan kering lebih mudah diterima dan didaur ulang. Dipipihkan supaya hemat tempat." },
  { q: "Tempat sampah berwarna merah biasanya untuk sampah jenis apa?",
    options: ["Organik", "Kertas", "B3 (bahan berbahaya dan beracun)", "Botol plastik"], answer: 2,
    explain: "Warna merah dipakai untuk sampah B3 seperti baterai, lampu bekas, dan kaleng semprot." },
  { q: "Apa yang dimaksud dengan bank sampah?",
    options: ["Tempat pembuangan akhir sampah", "Tempat menabung sampah terpilah yang ditimbang dan dihargai", "Bank yang dibangun dari sampah", "Gudang penyimpanan plastik baru"], answer: 1,
    explain: "Di bank sampah, sampah terpilah ditimbang, dihargai sesuai jenisnya, lalu dicatat sebagai tabungan." },
  { q: "Dari prinsip 3R (Reduce, Reuse, Recycle), mana yang paling diutamakan?",
    options: ["Reduce (mengurangi)", "Reuse (memakai ulang)", "Recycle (mendaur ulang)", "Semuanya sama saja"], answer: 0,
    explain: "Mengurangi adalah yang terbaik, karena sampah yang tidak pernah dibuat tidak perlu diolah sama sekali." },
  { q: "Mengapa membakar sampah plastik di halaman rumah berbahaya?",
    options: ["Karena boros korek api", "Karena asapnya mengandung zat beracun seperti dioksin", "Karena plastik tidak bisa terbakar", "Tidak berbahaya sama sekali"], answer: 1,
    explain: "Asap pembakaran plastik mengandung zat beracun yang buruk bagi pernapasan dan lingkungan." },
  { q: "Kemasan sachet (kopi, sampo) sulit didaur ulang karena…",
    options: ["Ukurannya terlalu kecil untuk dilihat", "Terbuat dari lapisan plastik dan aluminium yang menyatu", "Warnanya terlalu terang", "Mudah larut dalam air"], answer: 1,
    explain: "Sachet terdiri dari beberapa lapisan bahan yang menempel sehingga sulit dipisahkan untuk didaur ulang." },
  { q: "Mengapa penyu sering memakan kantong plastik di laut?",
    options: ["Karena rasanya manis", "Karena kantong plastik yang melayang mirip ubur-ubur", "Karena penyu suka warna putih", "Karena tidak ada makanan lain"], answer: 1,
    explain: "Kantong plastik yang melayang di air terlihat seperti ubur-ubur, salah satu makanan penyu." },
  { q: "Sampah kulit buah dan sisa sayur termasuk jenis sampah…",
    options: ["Anorganik", "Residu", "B3", "Organik"], answer: 3,
    explain: "Kulit buah dan sisa sayur adalah sampah organik yang bisa diolah menjadi kompos." },
  { q: "Cara paling sederhana mengurangi kantong kresek adalah…",
    options: ["Meminta kresek dobel", "Membawa tas belanja sendiri", "Membuang kresek ke sungai", "Membeli kresek warna hitam"], answer: 1,
    explain: "Membawa tas belanja sendiri bisa menghindarkan ratusan kresek setiap tahun." }
];

/* ---------- Mitos atau Fakta ---------- */
DATA.myths = [
  { text: "Semua jenis plastik bisa didaur ulang.", ans: "mitos",
    explain: "Banyak plastik sulit didaur ulang, misalnya sachet berlapis dan styrofoam kotor." },
  { text: "Mikroplastik sudah ditemukan di garam dan air minum.", ans: "fakta",
    explain: "Berbagai penelitian menemukan mikroplastik di garam dapur, air minum, dan makanan laut." },
  { text: "Membakar plastik adalah cara aman untuk memusnahkannya.", ans: "mitos",
    explain: "Membakar plastik menghasilkan asap beracun yang berbahaya untuk kesehatan." },
  { text: "Membilas kemasan sebelum didaur ulang itu penting.", ans: "fakta",
    explain: "Kemasan kotor bisa membuat satu tumpukan bahan daur ulang ikut tercemar dan ditolak." },
  { text: "Kantong berlabel \"biodegradable\" pasti aman dibuang di mana saja.", ans: "mitos",
    explain: "Banyak yang hanya terurai di fasilitas pengomposan khusus, bukan di selokan atau laut." },
  { text: "Angka dalam segitiga daur ulang menunjukkan jenis plastiknya.", ans: "fakta",
    explain: "Angka 1 sampai 7 adalah kode jenis plastik, bukan jaminan bahwa barang itu pasti didaur ulang." },
  { text: "Satu orang yang menolak sedotan tidak membawa perubahan apa pun.", ans: "mitos",
    explain: "Satu orang bisa menghindari ratusan sedotan setahun, dan kebiasaan itu menular ke orang lain." },
  { text: "Sisa sayur dan kulit buah bisa diolah menjadi kompos di rumah.", ans: "fakta",
    explain: "Dengan wadah sederhana, sampah organik bisa menjadi pupuk dalam beberapa minggu." }
];

/* ---------- Galeri ---------- */
/* Ganti "src" dengan foto kegiatan kalian sendiri (jpg/png) */
DATA.gallery = [
  { src: "assets/img/galeri/bersih-pantai.svg", cat: "pantai", title: "Aksi bersih pantai", desc: "Warga dan relawan memungut sampah plastik yang terbawa ombak." },
  { src: "assets/img/galeri/gotong-royong.svg", cat: "gotong", title: "Gotong royong membersihkan selokan", desc: "Selokan bebas sampah mencegah banjir saat musim hujan." },
  { src: "assets/img/galeri/kampanye-sekolah.svg", cat: "sekolah", title: "Kampanye di sekolah", desc: "Siswa mengajak teman-temannya membawa botol minum sendiri." },
  { src: "assets/img/galeri/bank-sampah.svg", cat: "gotong", title: "Menimbang di bank sampah", desc: "Sampah terpilah ditimbang dan dicatat sebagai tabungan warga." },
  { src: "assets/img/galeri/menanam.svg", cat: "sekolah", title: "Menanam pohon di kampus", desc: "Mahasiswa menanam bibit di lahan kosong kampus." },
  { src: "assets/img/galeri/pantai-sore.svg", cat: "pantai", title: "Memilah hasil bersih pantai", desc: "Sampah dipilah di tempat: plastik, kaca, dan residu." }
];

/* ---------- Artikel ---------- */
DATA.articles = [
  { id: "a1", cat: "Wawasan", title: "Mikroplastik: kecil, tak terlihat, ada di mana-mana", min: 3, color: "sky", icon: "i-droplet", img: "assets/img/laut.png",
    excerpt: "Plastik tidak hilang. Ia hanya pecah menjadi potongan kecil yang sekarang ditemukan di laut, tanah, bahkan makanan kita.",
    body: `
<p>Saat sebuah botol atau kantong plastik terkena panas matahari, gesekan ombak, dan cuaca, ia tidak membusuk. Ia <b>retak dan pecah menjadi potongan yang semakin kecil</b>. Potongan yang ukurannya kurang dari 5 milimeter disebut <b>mikroplastik</b>.</p>
<h3>Dari mana asalnya?</h3>
<ul>
<li><b>Pecahan sampah plastik besar</b> seperti botol, kresek, dan styrofoam.</li>
<li><b>Serat pakaian sintetis</b> (poliester, nilon) yang lepas saat dicuci.</li>
<li><b>Gesekan ban kendaraan</b> di jalan raya.</li>
<li>Butiran kecil (<i>microbeads</i>) yang dulu banyak dipakai pada beberapa produk perawatan tubuh.</li>
</ul>
<h3>Mengapa berbahaya?</h3>
<p>Karena sangat kecil, mikroplastik mudah dimakan plankton dan ikan kecil, lalu berpindah ke hewan yang lebih besar. Para peneliti di berbagai negara sudah menemukannya di garam dapur, air minum, dan makanan laut. Dampaknya bagi kesehatan manusia masih terus diteliti, tetapi para ahli sepakat bahwa jumlahnya perlu ditekan.</p>
<h3>Apa yang bisa kita lakukan?</h3>
<p>Cara paling efektif adalah <b>mencegah plastik besar masuk ke alam</b>: kurangi plastik sekali pakai, buang sampah pada tempatnya, dan pilah agar plastik bisa didaur ulang. Setiap kresek yang tidak berakhir di selokan berarti ribuan potongan mikroplastik yang tidak pernah terbentuk.</p>` },
  { id: "a2", cat: "Inovasi", title: "Kemasan dari rumput laut: bisa terurai, bahkan bisa dimakan", min: 3, color: "sage", icon: "i-leaf",
    excerpt: "Indonesia termasuk penghasil rumput laut terbesar di dunia. Peluang ini dimanfaatkan untuk membuat pengganti plastik.",
    body: `
<p>Indonesia memiliki garis pantai yang sangat panjang dan termasuk salah satu <b>produsen rumput laut terbesar di dunia</b>. Selain untuk makanan dan kosmetik, rumput laut kini diteliti sebagai bahan <b>kemasan pengganti plastik</b>.</p>
<h3>Bagaimana cara kerjanya?</h3>
<p>Rumput laut mengandung zat alami yang bisa diolah menjadi lembaran tipis mirip plastik. Lembaran ini bisa dipakai untuk membungkus bumbu, kopi, atau makanan kering. Beberapa jenisnya bahkan <b>aman untuk dimakan</b> atau bisa larut di air hangat.</p>
<h3>Kelebihan</h3>
<ul>
<li>Terurai jauh lebih cepat daripada plastik biasa.</li>
<li>Bahan bakunya bisa dibudidayakan dan tidak perlu lahan pertanian.</li>
<li>Membuka peluang penghasilan bagi petani rumput laut di pesisir.</li>
</ul>
<h3>Tantangannya</h3>
<p>Harganya masih lebih mahal daripada plastik biasa, dan daya tahannya terhadap air serta udara lembap masih terus dikembangkan. Karena itu, peneliti, usaha rintisan, dan pemerintah terus bekerja sama agar kemasan ini bisa dipakai lebih luas.</p>
<p><b>Pelajarannya:</b> inovasi itu penting, tetapi kebiasaan kita sendiri tetap kunci. Kemasan terbaik adalah kemasan yang tidak perlu dibuang.</p>` },
  { id: "a3", cat: "Kebijakan", title: "Daerah-daerah yang sudah membatasi kantong plastik", min: 2, color: "clay", icon: "i-bag",
    excerpt: "Dari Banjarmasin hingga Bali dan Jakarta, berbagai daerah sudah membuat aturan untuk mengurangi kantong plastik sekali pakai.",
    body: `
<p>Beberapa tahun terakhir, sejumlah pemerintah daerah di Indonesia membuat aturan untuk <b>membatasi atau melarang kantong plastik sekali pakai</b> di toko modern, pusat perbelanjaan, dan pasar.</p>
<h3>Beberapa contohnya</h3>
<ul>
<li><b>Kota Banjarmasin</b> termasuk kota pertama yang menerapkan pembatasan kantong plastik di ritel modern.</li>
<li><b>Kota Bogor</b> menerapkan aturan serupa di pusat perbelanjaan dan toko modern.</li>
<li><b>Provinsi Bali</b> membatasi plastik sekali pakai, termasuk kantong plastik, styrofoam, dan sedotan, melalui Peraturan Gubernur Bali Nomor 97 Tahun 2018.</li>
<li><b>DKI Jakarta</b> mewajibkan kantong belanja ramah lingkungan di pusat perbelanjaan, toko swalayan, dan pasar rakyat melalui Peraturan Gubernur Nomor 142 Tahun 2019.</li>
</ul>
<h3>Apa artinya untuk kita?</h3>
<p>Aturan membantu, tetapi perubahan sebenarnya terjadi saat kita <b>terbiasa membawa tas sendiri</b>, bahkan di tempat yang belum punya aturan. Cek juga apakah daerahmu sudah punya kebijakan serupa melalui situs resmi pemerintah daerah atau dinas lingkungan hidup setempat.</p>` },
  { id: "a4", cat: "Komunitas", title: "Membentuk bank sampah di lingkungan RT", min: 4, color: "sand", icon: "i-bank",
    excerpt: "Bank sampah tidak harus besar. Dengan beberapa warga, timbangan, dan buku catatan, kamu sudah bisa memulai.",
    body: `
<p>Bank sampah adalah tempat warga <b>menabung sampah yang sudah dipilah</b>. Sampah ditimbang, dihargai sesuai jenisnya, lalu dicatat di buku tabungan. Hasilnya bisa diambil sebagai uang, sembako, atau bahkan untuk membayar iuran.</p>
<h3>Langkah memulai</h3>
<ol>
<li><b>Kumpulkan beberapa warga</b> yang peduli. Lima orang pun sudah cukup sebagai pengurus awal.</li>
<li><b>Bicarakan dengan ketua RT/RW</b> dan cari tempat sederhana untuk menyimpan sampah, misalnya pos ronda atau teras balai warga.</li>
<li><b>Hubungi pengepul atau bank sampah induk</b> di daerahmu untuk mengetahui jenis sampah yang diterima dan harganya.</li>
<li><b>Siapkan alat</b>: timbangan, karung, dan buku tabungan untuk setiap nasabah.</li>
<li><b>Tentukan jadwal setor</b>, misalnya setiap Minggu pagi.</li>
<li><b>Sosialisasikan</b> cara memilah kepada warga: bersih, kering, dan dipisah menurut jenisnya.</li>
</ol>
<h3>Tips agar bertahan lama</h3>
<p>Catat dengan rapi dan terbuka agar warga percaya. Libatkan ibu-ibu PKK, karang taruna, dan anak-anak sekolah. Rayakan pencapaian kecil, misalnya saat tabungan warga mencapai target tertentu.</p>
<p>Untuk pendampingan, kamu bisa bertanya ke <b>dinas lingkungan hidup kabupaten/kota</b> setempat.</p>` },
  { id: "a5", cat: "Inovasi", title: "Isi ulang (refill): cara lama yang kembali tren", min: 2, color: "sky", icon: "i-refresh",
    excerpt: "Dulu kita membeli minyak dan kecap dengan membawa botol sendiri. Kini konsep isi ulang hadir lagi dengan wajah baru.",
    body: `
<p>Generasi orang tua kita mungkin masih ingat membeli minyak goreng atau minyak tanah dengan <b>membawa botol sendiri</b> ke warung. Cara sederhana ini ternyata adalah solusi yang sangat ramah lingkungan.</p>
<h3>Isi ulang zaman sekarang</h3>
<p>Kini mulai banyak <b>toko isi ulang</b> yang menjual sabun cuci, sampo, deterjen, minyak, beras, dan bumbu tanpa kemasan sekali pakai. Pembeli cukup membawa wadah sendiri, menimbang, lalu membayar sesuai jumlah yang dibeli.</p>
<h3>Keuntungannya</h3>
<ul>
<li><b>Sampah sachet berkurang drastis</b>, padahal sachet termasuk sampah yang paling sulit didaur ulang.</li>
<li>Beli <b>secukupnya</b>, jadi lebih hemat.</li>
<li>Banyak toko isi ulang dikelola usaha kecil di lingkungan sekitar.</li>
</ul>
<h3>Mulai dari rumah</h3>
<p>Tidak ada toko isi ulang di dekatmu? Pilih <b>kemasan ukuran besar</b> lalu tuang ke botol kecil di rumah. Hasilnya hampir sama: lebih sedikit kemasan yang terbuang.</p>` },
  { id: "a6", cat: "Komunitas", title: "Ecobrick: mengubah plastik sisa menjadi bata", min: 3, color: "sage", icon: "i-users",
    excerpt: "Plastik yang tidak laku dijual bisa dipadatkan ke dalam botol dan dipakai untuk membuat kursi, meja, atau taman.",
    body: `
<p><b>Ecobrick</b> adalah botol plastik yang diisi padat dengan sampah plastik bersih dan kering hingga keras seperti bata. Ecobrick bisa disusun menjadi bangku, meja, pembatas taman, atau dekorasi sekolah.</p>
<h3>Cara membuatnya</h3>
<ol>
<li>Siapkan <b>botol plastik bekas</b> berukuran sama (misalnya 600 ml atau 1,5 liter).</li>
<li>Kumpulkan <b>plastik lunak</b> seperti bungkus camilan, sachet, dan kresek. Pastikan <b>bersih dan kering</b>.</li>
<li>Gunting kecil-kecil, lalu masukkan ke dalam botol.</li>
<li>Padatkan dengan <b>tongkat kayu</b> sampai botol keras dan tidak bisa ditekan.</li>
<li>Tutup rapat. Ecobrick siap disusun.</li>
</ol>
<h3>Yang perlu diingat</h3>
<p>Ecobrick bukan alasan untuk terus memakai plastik. Ia adalah cara <b>mengamankan plastik yang sudah terlanjur ada</b> agar tidak mencemari lingkungan. Prioritas tetap: kurangi dulu, pakai ulang, baru olah.</p>
<p>Kegiatan ini sangat cocok dilakukan bersama anak-anak, siswa, atau kelompok karang taruna.</p>` }
];
