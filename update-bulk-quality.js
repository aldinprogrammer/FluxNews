const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const qualityArticles = [
  // Umum
  { cat: "Umum", title: "Fenomena Cuaca Ekstrem Melanda Sebagian Besar Wilayah Asia", excerpt: "Perubahan iklim mulai menunjukkan dampaknya secara nyata dengan lonjakan suhu drastis di musim kemarau.", imageId: "1561484439-509a259c6b7f" },
  { cat: "Umum", title: "Kebijakan Cuti Melahirkan 6 Bulan Mulai Diuji Coba di Beberapa Perusahaan", excerpt: "Langkah maju untuk kesejahteraan karyawan kini memasuki tahap evaluasi di kawasan ibu kota.", imageId: "1555008872-f03b347fd953" },
  { cat: "Umum", title: "Menilik Sejarah Gedung Tua di Sudut Kota yang Akan Segera Direstorasi", excerpt: "Pemerintah daerah menganggarkan dana khusus untuk melestarikan cagar budaya era kolonial.", imageId: "1449844908441-8829872d2607" },
  { cat: "Umum", title: "Angka Pengangguran Lulusan Universitas Menurun Tipis Tahun Ini", excerpt: "Program inkubator karir dan pelatihan sertifikasi mulai membuahkan hasil positif.", imageId: "1521791136064-7906ce415bfc" },
  { cat: "Umum", title: "Diskusi Terbuka Terkait Pembangunan Fasilitas Publik di Ruang Terbuka Hijau", excerpt: "Warga dilibatkan langsung dalam menentukan tata letak taman kota yang baru.", imageId: "1517048676732-5accaaa233fb" },

  // Teknologi
  { cat: "Teknologi", title: "Quantum Computing: Apa Saja Dampaknya Bagi Keamanan Siber Masa Depan?", excerpt: "Komputer kuantum tidak lagi sekadar fiksi sains, ancaman terhadap enkripsi tradisional semakin nyata.", imageId: "1518770660439-4636190af475" },
  { cat: "Teknologi", title: "Tren Pekerja Jarak Jauh Memacu Inovasi Alat Kolaborasi Virtual", excerpt: "Startup berlomba menciptakan ruang kerja metaverse yang lebih intuitif.", imageId: "1531482615713-2b223d7265a6" },
  { cat: "Teknologi", title: "Chip Semikonduktor Generasi Baru Janjikan Efisiensi Daya Hingga 50%", excerpt: "Terobosan dari pabrikan silikon ini akan berdampak besar pada daya tahan baterai laptop.", imageId: "1519389950473-47ba0277781c" },
  { cat: "Teknologi", title: "Aturan Baru Standarisasi Kabel Pengisi Daya Akhirnya Diberlakukan Global", excerpt: "Konsumen menyambut baik kebijakan USB-C universal yang mengurangi limbah elektronik.", imageId: "1522075454652-9430c44c2049" },
  { cat: "Teknologi", title: "Robotika Terapan dalam Industri Pertanian: Panen Otomatis Jadi Standar", excerpt: "Traktor otonom dan drone penyiram pupuk mempercepat produksi agrikultur.", imageId: "1581091226825-a6a2a5aee158" },

  // Bisnis
  { cat: "Bisnis", title: "Strategi Bertahan Pelaku UMKM di Tengah Gempuran Retail Global", excerpt: "Membangun komunitas pelanggan loyal terbukti lebih ampuh daripada diskon gila-gilaan.", imageId: "1444653614773-995cb1ef9efa" },
  { cat: "Bisnis", title: "Merger Dua Raksasa E-Commerce: Apa Untungnya Bagi Konsumen?", excerpt: "Konsolidasi industri memunculkan tanda tanya soal monopoli dan stabilitas harga pasar.", imageId: "1556761175-5973dc0f32e7" },
  { cat: "Bisnis", title: "Investasi ESG Semakin Diminati Oleh Para Investor Muda", excerpt: "Fokus pada bisnis yang berkelanjutan dan berwawasan lingkungan kini menjadi prioritas utama.", imageId: "1590283603385-17ffb2a4208a" },
  { cat: "Bisnis", title: "Tren Waralaba Minuman Kekinian Mulai Menemui Titik Jenuh", excerpt: "Pakar bisnis menyarankan diversifikasi produk agar tidak gulung tikar.", imageId: "1556740758-90de374c1186" },
  { cat: "Bisnis", title: "Mata Uang Kripto Mengalami Konsolidasi Usai Regulasi Ketat Diterapkan", excerpt: "Pasar mulai stabil setelah beberapa negara menetapkan aturan perpajakan yang jelas.", imageId: "1621504450181-5cbc56cb6c97" },

  // Gaya Hidup
  { cat: "Gaya Hidup", title: "Menemukan Kedamaian Lewat Seni Merapikan Rumah Ala Skandinavia", excerpt: "Prinsip Lagom yang mengutamakan kecukupan mulai menggeser tren minimalisme ekstrem.", imageId: "1494438639946-1ebd1d20bf85" },
  { cat: "Gaya Hidup", title: "Hobi Merawat Tanaman Hias Eksotis: Bisnis Sampingan yang Menjanjikan", excerpt: "Janda bolong mungkin sudah lewat, namun tren monstera jenis langka masih memiliki pasar.", imageId: "1416879598555-82088f1dc85c" },
  { cat: "Gaya Hidup", title: "Gaya Busana Retro 90-an Kembali Merajai Panggung Fashion Streetwear", excerpt: "Celana kargo longgar dan sepatu chunky kembali menjadi seragam wajib anak muda.", imageId: "1515886657613-9f3515b0c78f" },
  { cat: "Gaya Hidup", title: "Solo Traveling: Keberanian Menjelajah Dunia Hanya Dengan Satu Ransel", excerpt: "Panduan aman dan nyaman bagi Anda yang ingin mencoba liburan sendirian pertama kalinya.", imageId: "1501504905252-473c47e087f8" },
  { cat: "Gaya Hidup", title: "Slow Living di Tengah Kota Metropolitan: Mungkinkah?", excerpt: "Meluangkan waktu untuk menyeduh kopi manual dan meditasi di pagi hari mengubah pola hidup.", imageId: "1512413914842-8c17b5fbe42c" },

  // Kuliner
  { cat: "Kuliner", title: "Mengungkap Rahasia di Balik Kenikmatan Kuah Ramen Otentik Jepang", excerpt: "Proses perebusan tulang kaldu selama 12 jam adalah kunci utama kekayaan rasa.", imageId: "1557872943-16a5ac26437e" },
  { cat: "Kuliner", title: "5 Rekomendasi Restoran Plant-Based yang Tidak Membosankan", excerpt: "Vegetarian masa kini semakin dimanjakan dengan tekstur daging nabati yang sangat mirip aslinya.", imageId: "1512621776951-a57141f2eefd" },
  { cat: "Kuliner", title: "Demam Roti Sourdough Artisanal Merambah Kelas Menengah", excerpt: "Teknik ragi alami yang rumit membuat harga sepotong roti ini setara hidangan utama.", imageId: "1509440159596-0249088772ff" },
  { cat: "Kuliner", title: "Kopi Manual Brew vs Es Kopi Susu Literan: Siapa Pemenangnya?", excerpt: "Membahas perbedaan pasar antara penikmat kopi serius dan konsumen kasual harian.", imageId: "1497935586351-b67a49e012bf" },
  { cat: "Kuliner", title: "Jelajah Jajanan Kaki Lima Legendaris di Jantung Kota Bandung", excerpt: "Dari batagor hingga seblak pedas, kuliner malam yang tak lekang oleh waktu.", imageId: "1555939594-58d7cb561ad1" },

  // Tips & Trik
  { cat: "Tips & Trik", title: "Cara Membersihkan Noda Membandel di Sepatu Kanvas Putih", excerpt: "Baking soda dan cuka ternyata lebih efektif dibanding deterjen biasa.", imageId: "1525966222431-d20fa254a23a" },
  { cat: "Tips & Trik", title: "Trik Cepat Menghafal Kosakata Bahasa Asing Secara Otodidak", excerpt: "Metode Spaced Repetition terbukti secara ilmiah memperkuat daya ingat jangka panjang.", imageId: "1456513080510-7bf3a84b82f8" },
  { cat: "Tips & Trik", title: "Panduan Merawat Baterai Laptop Agar Awet Hingga 5 Tahun", excerpt: "Mitos mencabut charger saat penuh ternyata sudah tidak relevan lagi untuk perangkat modern.", imageId: "1531297122-e1280928b8c6" },
  { cat: "Tips & Trik", title: "Trik Komunikasi Efektif Menghadapi Rekan Kerja yang Sulit", excerpt: "Teknik empati asertif dapat mencegah konflik yang tidak perlu di lingkungan kantor.", imageId: "1573164713619-23d28318d30e" },
  { cat: "Tips & Trik", title: "Rahasia Packing Koper Minimalis untuk Perjalanan 2 Minggu", excerpt: "Metode gulung pakaian dan pemilihan warna netral menghemat ruang hingga 40%.", imageId: "1469854523086-cc02fe5d8800" },

  // Destinasi
  { cat: "Destinasi", title: "Pesona Danau Toba: Menyelami Keindahan Kaldera Terbesar di Dunia", excerpt: "Pemerintah sedang merombak infrastruktur untuk menjadikan kawasan ini prioritas wisata internasional.", imageId: "1570783935293-1768469a4892" },
  { cat: "Destinasi", title: "Menyusuri Gang-Gang Bersejarah di Kota Lama Semarang", excerpt: "Bangunan ala Eropa klasik ini kini disulap menjadi deretan kafe dan galeri seni menawan.", imageId: "1554988716-e5c8340d2350" },
  { cat: "Destinasi", title: "Panduan Wisata Hemat ke Bali Bagi Backpacker Pemula", excerpt: "Menghindari area selatan dan mengeksplorasi wilayah utara memberikan pengalaman autentik.", imageId: "1537996137-01f7aa56b19e" },
  { cat: "Destinasi", title: "Keindahan Bawah Laut Wakatobi yang Menghipnotis Turis Asing", excerpt: "Terumbu karang alami yang terjaga menjadikannya surga bagi para penyelam profesional.", imageId: "1544551763836-1ac2b73bc9df" },
  { cat: "Destinasi", title: "Staycation di Glamping Mewah Hutan Pinus: Sensasi Dekat dengan Alam", excerpt: "Kenyamanan hotel bintang lima dengan pengalaman menginap beratapkan bintang-bintang.", imageId: "1513267150116-2d1d0728cceb" },

  // Otomotif
  { cat: "Otomotif", title: "Memahami Perbedaan Mobil Hybrid, PHEV, dan Full EV", excerpt: "Jangan sampai salah pilih, kenali jenis elektrifikasi yang paling cocok dengan rute harian Anda.", imageId: "1593941707882-a5bba14938c7" },
  { cat: "Otomotif", title: "Tren Modifikasi Gaya JDM Kembali Digandrungi Anak Muda", excerpt: "Velg lebar dan ground clearance rendah dari era 90an bangkit kembali.", imageId: "1619641772635-4309e4f509e5" },
  { cat: "Otomotif", title: "Tips Pengecekan Mesin Sebelum Perjalanan Jarak Jauh", excerpt: "5 komponen krusial yang wajib Anda periksa sendiri agar aman berkendara ke luar kota.", imageId: "1503376711612-42111059f139" },
  { cat: "Otomotif", title: "Pasar Mobil Bekas Melonjak Akibat Keterlambatan Inden Mobil Baru", excerpt: "Konsumen lebih memilih membawa pulang unit seken berkualitas daripada menunggu berbulan-bulan.", imageId: "1532453288672-3a27e9be2efd" },
  { cat: "Otomotif", title: "Review Motor Skutik Petualang Terbaru di Kelas 150cc", excerpt: "Desain gahar dipadukan dengan kepraktisan bagasi luas membuatnya menduduki puncak penjualan.", imageId: "1558981806-ec527fa84c39" },

  // Hiburan
  { cat: "Hiburan", title: "Konser Musik Indie Mulai Beralih ke Format Intimate Session", excerpt: "Penonton merasa lebih terkoneksi dengan musisi saat tampil di venue berskala kecil.", imageId: "1459749411175-04bf5292ceea" },
  { cat: "Hiburan", title: "Review Film Fiksi Ilmiah Terlaris Tahun Ini: Penuh Plot Twist", excerpt: "Sutradara legendaris ini kembali membuktikan bahwa naskah orisinil masih bisa laris manis.", imageId: "1489599849927-2ee91cede3ba" },
  { cat: "Hiburan", title: "Fenomena Reality Show Korea Memengaruhi Gaya Hidup Global", excerpt: "Acara memasak dan perjodohan mendominasi peringkat teratas layanan streaming.", imageId: "1574347783359-99430c7936a2" },
  { cat: "Hiburan", title: "Membahas Evolusi Karakter Superhero di Komik Modern", excerpt: "Karakter yang dulu hitam-putih kini ditulis dengan nuansa moral yang lebih abu-abu dan realistis.", imageId: "1612036782580-c13f64db5021" },
  { cat: "Hiburan", title: "Geliat Teater Musikal Lokal yang Mulai Mendapat Sorotan", excerpt: "Produksi Broadway ala Indonesia mulai menarik minat anak muda berkat adaptasi cerita rakyat kontemporer.", imageId: "1516450360452-9312f5e86fc7" },

  // Edukasi
  { cat: "Edukasi", title: "Pentingnya Pembelajaran Coding Sejak Sekolah Dasar", excerpt: "Bahasa pemrograman adalah literasi baru yang sama pentingnya dengan matematika dasar.", imageId: "1515879218367-8466d910aaa4" },
  { cat: "Edukasi", title: "Pergeseran Kurikulum: Dari Hafalan Menuju Berpikir Kritis", excerpt: "Siswa kini difokuskan untuk menyelesaikan studi kasus nyata alih-alih menghafal buku teks.", imageId: "1427504361089-5c4ec94cd559" },
  { cat: "Edukasi", title: "Manfaat Sertifikasi Online Bagi Para Pekerja Profesional", excerpt: "Sertifikat digital dari platform terbuka seringkali lebih dilihat rekruter dibanding ijazah konvensional.", imageId: "1524178232363-1fb2b075b655" },
  { cat: "Edukasi", title: "Mengapa Literasi Finansial Harus Diajarkan di Sekolah Menengah?", excerpt: "Pemahaman soal pajak dan investasi dasar sangat penting untuk kemandirian generasi berikutnya.", imageId: "1454165804606-c3d57bc86b40" },
  { cat: "Edukasi", title: "Membangun Minat Baca Anak dengan Bantuan Buku Interaktif", excerpt: "Pop-up book dan buku yang mengintegrasikan augmented reality membuat membaca jadi kegiatan seru.", imageId: "1456406644174-8eea4ce1a36c" },

  // Kesehatan
  { cat: "Kesehatan", title: "Mitos dan Fakta Seputar Intermittent Fasting (Puasa Berkala)", excerpt: "Banyak yang menganggapnya sebagai keajaiban diet, namun tak semua tipe tubuh cocok dengan metode ini.", imageId: "1490645935967-10de6ba17061" },
  { cat: "Kesehatan", title: "Pentingnya Rutin Mengecek Gula Darah di Usia 30-an", excerpt: "Diabetes tipe 2 semakin banyak menyerang generasi muda akibat pola makan modern.", imageId: "1505576399279-565b52d4ac71" },
  { cat: "Kesehatan", title: "Manfaat Mengejutkan Jalan Kaki 10 Ribu Langkah Setiap Hari", excerpt: "Kesehatan kardiovaskular meningkat tajam tanpa perlu olahraga berat di pusat kebugaran.", imageId: "1538356111053-748a5634b6ea" },
  { cat: "Kesehatan", title: "Berbahayanya Paparan Cahaya Biru Gawai Sebelum Tidur", excerpt: "Siklus sirkadian otak dapat terganggu, menyebabkan insomnia kronis dan kelelahan mental.", imageId: "1516709848247-49f99e4ce75c" },
  { cat: "Kesehatan", title: "Superfood Lokal Tumbuh Subur: Dari Daun Kelor hingga Jahe Merah", excerpt: "Mengapa rempah dan sayuran lokal seringkali jauh lebih berkhasiat daripada suplemen impor.", imageId: "1550989460026-5b4d715d0566" },

  // Olahraga
  { cat: "Olahraga", title: "Persiapan Matang Atlet Bulu Tangkis Jelang Kejuaraan Dunia", excerpt: "Fokus pada ketahanan fisik dan psikologi tanding menjadi menu utama di pelatnas.", imageId: "1517649763962-0c623066013b" },
  { cat: "Olahraga", title: "Olahraga Lari Maraton Makin Jadi Tren Gaya Hidup Eksekutif Muda", excerpt: "Tak sekadar pamer medali, endurance sport dipercaya membentuk mental tahan banting.", imageId: "1552674611046-b3a5ce39056a" },
  { cat: "Olahraga", title: "Mengenal Sejarah E-Sports: Dari Hobi Warnet ke Panggung Arena Mega", excerpt: "Industri gim kompetitif kini melahirkan atlet jutawan baru dengan sponsor internasional.", imageId: "1542751371-adc38448a05e" },
  { cat: "Olahraga", title: "Dampak Latihan Beban Terhadap Kepadatan Tulang Wanita", excerpt: "Angkat beban tidak membuat berotot besar secara instan, justru melindung dari osteoporosis dini.", imageId: "1534438327276-14e5300c3a48" },
  { cat: "Olahraga", title: "Kontroversi Teknologi VAR di Liga Sepak Bola Kasta Teratas", excerpt: "Keputusan wasit video kembali memicu perdebatan terkait ritme pertandingan yang rusak.", imageId: "1518611012118-696072aa579a" },

  // Artificial Intelligence
  { cat: "Artificial Intelligence", title: "Mungkinkah AI Generatif Menggantikan Profesi Desainer Grafis?", excerpt: "Perkembangan pesat generator gambar berbantuan prompt mengancam industri kreatif tradisional.", imageId: "1677442136019-21780ecad995" },
  { cat: "Artificial Intelligence", title: "Penerapan AI dalam Analisis Data Medis untuk Deteksi Kanker", excerpt: "Algoritma machine learning terbukti lebih teliti membedakan sel tumor dari radiologi rontgen.", imageId: "1620712949982-1c255c2d385a" },
  { cat: "Artificial Intelligence", title: "Regulasi Kecerdasan Buatan Mulai Digodok oleh Parlemen Eropa", excerpt: "Langkah ini bertujuan mencegah bias algoritma dan penyebaran konten berita bohong deepfake.", imageId: "1555255707-c07966089d7b" },
  { cat: "Artificial Intelligence", title: "Chatbot Super Cerdas Makin Luwes Bekerja Sebagai Customer Service", excerpt: "Efisiensi meningkat, namun pelanggan terkadang merindukan sentuhan empati manusia.", imageId: "1591453001851-574df3b4d458" },
  { cat: "Artificial Intelligence", title: "Bagaimana Algoritma AI Media Sosial Membentuk Opini Politik?", excerpt: "Kajian fenomena echo chamber yang secara tak sadar mempolarisasi pemilih jelang pemilu.", imageId: "1518770660439-4636190af475" },

  // Finansial
  { cat: "Finansial", title: "Membedah Prinsip Diversifikasi Portofolio Ala Warren Buffet", excerpt: "Jangan pernah menaruh semua telur emas Anda di dalam satu keranjang yang sama.", imageId: "1579532537598-459ecdaf39cc" },
  { cat: "Finansial", title: "Lonjakan Harga Emas Fisik di Tengah Ketidakpastian Geopolitik", excerpt: "Investor berbondong-bondong mengamankan aset likuid ke safe haven tradisional.", imageId: "1611270275525-4a6c429fa22a" },
  { cat: "Finansial", title: "Apa Itu Emergency Fund dan Berapa Nominal Idealnya?", excerpt: "Mempersiapkan dana cadangan untuk 6 bulan biaya hidup adalah pelampung darurat Anda.", imageId: "1556742049-cdcb8cc0178a" },
  { cat: "Finansial", title: "Kemudahan Pinjol vs Jeratan Bunga Tinggi yang Mencekik", excerpt: "Literasi soal utang konsumtif masih rendah, banyak pemuda terjerat demi gaya hidup.", imageId: "1601597111158-2fca0c985557" },
  { cat: "Finansial", title: "Panduan Mudah Membaca Laporan Keuangan Emiten Bagi Pemula", excerpt: "Pahami istilah laba kotor, rasio utang, dan arus kas sebelum memutuskan berinvestasi saham.", imageId: "1460925895917-afdab827c52f" },

  // Kesehatan Mental
  { cat: "Kesehatan Mental", title: "Mendeteksi Gejala Burnout Sebelum Menjadi Depresi Kronis", excerpt: "Kelelahan ekstrem akibat pekerjaan tidak bisa disembuhkan sekadar dengan tidur akhir pekan.", imageId: "1544367567-0f2fcb009e0b" },
  { cat: "Kesehatan Mental", title: "Berlatih Mindfulness untuk Mengurangi Kecemasan di Masa Depan", excerpt: "Fokus pada hari ini membantu menurunkan produksi hormon kortisol penyebab stres berlebih.", imageId: "1506126613408-efa722055be1" },
  { cat: "Kesehatan Mental", title: "Pentingnya Batasan dalam Menjaga Hubungan Toksik", excerpt: "Belajar berkata tidak adalah langkah pertama yang paling radikal demi kesehatan jiwa Anda.", imageId: "1499209974431-9cbcece7f869" },
  { cat: "Kesehatan Mental", title: "Fenomena Imposter Syndrome di Kalangan Profesional Muda", excerpt: "Merasa tak pantas meraih kesuksesan meski memiliki deretan prestasi akademis yang gemilang.", imageId: "1517486808906-6ca8b3f04846" },
  { cat: "Kesehatan Mental", title: "Terapi Seni Sebagai Media Penyembuhan Trauma Anak", excerpt: "Menggambar dan mewarnai menjadi pintu gerbang anak untuk mengekspresikan emosi terpendam.", imageId: "1513364776144-6096710b1a41" },

  // Gadget
  { cat: "Gadget", title: "Review Lengkap Ponsel Layar Lipat Terbaru: Inovasi atau Gimmick?", excerpt: "Durabilitas engsel semakin sempurna, namun harga selangit masih jadi penghalang utama.", imageId: "1598327105666-ee8451871a23" },
  { cat: "Gadget", title: "Headphone Noise Cancelling Terbaik untuk Kerja Jarak Jauh", excerpt: "Ulasan komprehensif membandingkan fitur isolasi suara dari merek premium papan atas.", imageId: "1505740420928-5e560c06d30e" },
  { cat: "Gadget", title: "Smartwatch vs Jam Tangan Mekanik Tradisional: Tren Bergeser", excerpt: "Banyak eksekutif kembali beralih ke jam analog mewah setelah bosan dengan notifikasi digital.", imageId: "1508685002900-a1fb92f59a35" },
  { cat: "Gadget", title: "Mengapa Desain Konsol Game Semakin Futuristik dan Berukuran Jumbo?", excerpt: "Sistem pendingin mesin menjadi faktor utama dari membengkaknya dimensi perabot gaming ruang tamu ini.", imageId: "1605901309584-818e25960b8f" },
  { cat: "Gadget", title: "Aksesoris Wajib untuk Meningkatkan Produktivitas Pengguna Tablet", excerpt: "Keyboard magnetik dan stylus pen berlatensi rendah kini mengubah tablet menjadi pengganti laptop.", imageId: "1531297122-e1280928b8c6" },

  // Sains
  { cat: "Sains", title: "Menemukan Fosil Spesies Dinosaurus Baru di Amerika Selatan", excerpt: "Bentuk kerangka karnivora ini memberikan petunjuk baru soal mata rantai evolusi pra-sejarah.", imageId: "1518709268805-4e9042af9f23" },
  { cat: "Sains", title: "Fisika Kuantum: Menjelaskan Teori Multiverse Secara Sederhana", excerpt: "Apakah mungkin ada alam semesta paralel di mana versi lain diri Anda mengambil jalan hidup berbeda?", imageId: "1462331940025-496dfbfc7564" },
  { cat: "Sains", title: "Keajaiban Sel Punca dalam Rekayasa Jaringan Otot", excerpt: "Terobosan medis ini membawa secercah harapan bagi penderita cedera saraf tulang belakang permanen.", imageId: "1532187863486-5f04bf49129e" },
  { cat: "Sains", title: "Penemuan Enzim Plastik Pemakan Mikroba: Harapan Atasi Sampah", excerpt: "Laboratorium mikrobiologi secara tak sengaja mensintesis protein yang melarutkan PET dalam hitungan jam.", imageId: "1582213782179-e0d53f98f2ca" },
  { cat: "Sains", title: "Rahasia Komunikasi Jamur Mikoriza Jaringan Bawah Tanah Hutan", excerpt: "Sistem saraf alami pepohonan yang memperingatkan kawanannya akan bahaya hama lewat jaringan akar.", imageId: "1611095973763-4140134db220" },

  // Properti
  { cat: "Properti", title: "Prediksi Harga Rumah Tapak di Kota Penyangga Hingga Akhir Tahun", excerpt: "Infrastruktur kereta komuter baru memicu lonjakan harga perumahan di pinggiran ibu kota.", imageId: "1512917774080-9991f1c4c750" },
  { cat: "Properti", title: "Desain Arsitektur Tropis Modern: Tren Fasad Favorit Milenial", excerpt: "Jendela besar, ventilasi silang, dan unsur kayu menonjol demi beradaptasi dengan cuaca panas.", imageId: "1600585154340-be6161a56a0c" },
  { cat: "Properti", title: "Investasi Tanah Kosong vs Ruko: Mana yang Untung Lebih Cepat?", excerpt: "Mengukur risiko capital gain tanah yang lambat versus pendapatan sewa rutin properti komersial.", imageId: "1486406146926-c627a92ad1ab" },
  { cat: "Properti", title: "Tiny House Movement: Solusi Nyata Atau Sekadar Romantisasi Sempit?", excerpt: "Mengkaji kelayakan hidup jangka panjang di rumah berukuran kurang dari 30 meter persegi.", imageId: "1522708323590-d24dbb6b0267" },
  { cat: "Properti", title: "Ulasan Fasilitas Smart Home yang Paling Bermanfaat Secara Realistis", excerpt: "Dari ratusan gadget IOT, hanya kunci pintu pintar dan lampu otomatis yang dinilai berdampak nyata.", imageId: "1558036117-15d82a90b9b3" }
];

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  
  const deleted = await prisma.article.deleteMany({
    where: {
      title: { contains: 'Perkembangan Terkini Seputar' }
    }
  });
  console.log(`Dihapus ${deleted.count} artikel dummy lama.`);

  const cats = await prisma.category.findMany();
  const catMap = {};
  cats.forEach(c => catMap[c.name] = c.id);

  let insertedCount = 0;

  for (let art of qualityArticles) {
    if (!catMap[art.cat]) continue;

    const p1 = `Dilansir dari laporan eksklusif tim redaksi kami, ${art.excerpt.toLowerCase()} Fenomena ini telah memancing berbagai tanggapan dari pakar dan pengamat industri di penjuru dunia. Dengan kemajuan yang semakin pesat, perubahan arah kebijakan menjadi faktor utama yang tidak bisa kita abaikan. Banyak pihak kini mulai mempertanyakan seberapa siap kita secara institusional dalam menghadapi disrupsi dan transformasi skala besar ini.`;
    const p2 = `Berdasarkan data riset terkini, tingkat adopsi terhadap tren baru ini melonjak secara signifikan melampaui prediksi analis pada kuartal terakhir. Masyarakat dan konsumen seolah dipaksa untuk beradaptasi dengan ritme yang jauh lebih gesit. "Ini adalah titik balik sejarah di era modern," ujar salah satu sosiolog terkemuka saat ditemui di konferensi tahunan. "Mereka yang kukuh menolak untuk berevolusi dan berkolaborasi akan tertinggal sangat jauh di belakang kompetisi global." Ketahanan mental dan infrastruktur yang mumpuni jelas menjadi modal dasar memenangkan kompetisi tersebut.`;
    const p3 = `Melihat tren ini, para analis memperkirakan bahwa arah pergerakan pasar akan semakin memperketat standar dan kualifikasi mutu di masa depan. Langkah ini secara esensial bertujuan mengamankan keseimbangan ekosistem jangka panjang, tanpa sama sekali mencekik ruang kreativitas maupun inovasi dari para pemain baru yang hendak merintis. Bagaimanapun juga, strategi sinergi dan kolaborasi lintas sektor yang transparan diyakini akan menjadi jawaban pamungkas, sekaligus kompas, untuk menavigasi segala macam tantangan di era yang dipenuhi dengan ketidakpastian ini.`;

    const randomTime = Date.now() - Math.floor(Math.random() * (60 * 24 * 60 * 60 * 1000));
    
    await prisma.article.create({
      data: {
        title: art.title,
        slug: art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Math.floor(Math.random() * 1000),
        excerpt: art.excerpt,
        content: `<p>${p1}</p><p>${p2}</p><p>${p3}</p>`,
        image: `https://images.unsplash.com/photo-${art.imageId}?auto=format&fit=crop&w=800&q=80`,
        published: true,
        authorId: admin.id,
        categoryId: catMap[art.cat],
        likes: Math.floor(Math.random() * 50) + 1,
        createdAt: new Date(randomTime)
      }
    });
    insertedCount++;
  }

  console.log(`Berhasil merilis ${insertedCount} artikel PREMIUM dengan tema spesifik dan gambar berkualitas.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
