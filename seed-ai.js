const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!admin) {
    console.log("No ADMIN user found.");
    return;
  }

  let aiCategory = await prisma.category.findUnique({ where: { slug: 'ai' } });
  if (!aiCategory) {
    aiCategory = await prisma.category.create({
      data: {
        name: 'Artificial Intelligence',
        slug: 'ai',
        color: '#8b5cf6',
        description: 'Berita terkini seputar kecerdasan buatan, machine learning, dan teknologi masa depan.'
      }
    });
  }

  const articles = [
    {
      title: 'Perkembangan AI Generatif di Tahun 2026',
      slug: 'perkembangan-ai-generatif-2026',
      excerpt: 'Melihat sejauh mana AI dapat menciptakan karya orisinal mulai dari teks, gambar, hingga video beresolusi tinggi.',
      content: '<p>Tahun 2026 menjadi tahun emas bagi perkembangan kecerdasan buatan, terutama AI generatif. Tidak lagi sebatas asisten teks biasa, kini AI dapat membantu proses produksi perfilman berskala Hollywood hanya dalam hitungan hari. Hal ini tentu membawa angin segar, sekaligus tantangan regulasi bagi para kreator di seluruh dunia.</p><p>Para ahli memprediksi bahwa dalam beberapa tahun ke depan, AI akan menjadi "rekan kerja" yang tidak terpisahkan di setiap aspek industri kreatif dan jurnalistik.</p>',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
      published: true,
      authorId: admin.id,
      categoryId: aiCategory.id,
      likes: Math.floor(Math.random() * 50) + 15
    },
    {
      title: 'Mengenal Neural Networks: Otak di Balik AI',
      slug: 'mengenal-neural-networks',
      excerpt: 'Bagaimana jaringan saraf tiruan meniru cara kerja otak manusia untuk memproses informasi dan mengambil keputusan.',
      content: '<p>Meskipun sering terdengar rumit, konsep dasar <em>Neural Networks</em> sejatinya terinspirasi dari struktur biologis jaringan otak manusia. Jaringan ini tersusun dari jutaan "neuron" virtual yang saling terhubung, menganalisis miliaran data, dan terus belajar dari setiap kesalahan tanpa henti.</p><p>Artikel ini akan memandu Anda memahami lapisan-lapisan <em>deep learning</em> yang menjadi kunci utama di balik kecerdasan AI modern.</p>',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
      published: true,
      authorId: admin.id,
      categoryId: aiCategory.id,
      likes: Math.floor(Math.random() * 40) + 10
    },
    {
      title: 'AI dalam Dunia Medis: Diagnosa Penyakit Lebih Akurat',
      slug: 'ai-dalam-dunia-medis',
      excerpt: 'Bagaimana teknologi pengenalan citra berbasis AI membantu dokter mendeteksi penyakit langka lebih dini.',
      content: '<p>Kabar gembira dari dunia kesehatan! Algoritma AI kini telah disetujui untuk digunakan di berbagai rumah sakit besar sebagai asisten digital dokter. Dengan kemampuannya mendeteksi anomali mikroskopis pada hasil rontgen dan MRI, AI dapat mengenali potensi tumor atau penyakit langka berminggu-minggu lebih cepat dari diagnosis konvensional.</p><p>Apakah ini berarti dokter akan digantikan? Tentu tidak. AI hadir untuk melengkapi efisiensi dan mengurangi human-error, bukan mengganti keahlian dokter.</p>',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      published: true,
      authorId: admin.id,
      categoryId: aiCategory.id,
      likes: Math.floor(Math.random() * 60) + 20
    },
    {
      title: 'Etika Kecerdasan Buatan: Siapa yang Bertanggung Jawab?',
      slug: 'etika-kecerdasan-buatan',
      excerpt: 'Menelusuri batas tipis antara inovasi teknologi dan pelanggaran privasi dalam era serba otomatis.',
      content: '<p>Saat mobil otonom (<em>self-driving car</em>) yang digerakkan AI mengalami kecelakaan fatal, siapa yang harus disalahkan secara hukum? Apakah pembuat perangkat lunaknya, pabrik mobilnya, atau penumpang yang sedang tidur di dalamnya? Inilah yang menjadi perdebatan sengit para pakar etika teknologi.</p><p>Pemerintah dunia kini sedang berlomba-lomba merancang Undang-Undang AI (AI Act) yang ramah terhadap inovasi teknologi, namun tetap memastikan keamanan warga sipil.</p>',
      image: 'https://images.unsplash.com/photo-1655635643532-fa9ba2648cbe?auto=format&fit=crop&w=800&q=80',
      published: true,
      authorId: admin.id,
      categoryId: aiCategory.id,
      likes: Math.floor(Math.random() * 55) + 5
    },
    {
      title: 'Peluang Karir Baru: Menjadi Prompt Engineer',
      slug: 'peluang-karir-prompt-engineer',
      excerpt: 'Mengenal profesi "Pawang AI", pekerjaan dengan gaji menggiurkan tanpa perlu keahlian koding rumit.',
      content: '<p>Tahun ini, profesi <em>Prompt Engineer</em> menempati peringkat teratas sebagai pekerjaan teknologi yang paling dicari. Tugas utama mereka adalah "berbicara" atau merangkai instruksi yang efektif kepada model AI untuk menghasilkan *output* berkualitas tinggi dan minim halusinasi.</p><p>Uniknya, profesi ini lebih membutuhkan penguasaan bahasa (linguistik), imajinasi, dan logika berpikir ketimbang bahasa pemrograman tradisional seperti Python atau C++. Apakah Anda tertarik?</p>',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80',
      published: true,
      authorId: admin.id,
      categoryId: aiCategory.id,
      likes: Math.floor(Math.random() * 90) + 30
    }
  ];

  let count = 0;
  for (const art of articles) {
    const exists = await prisma.article.findUnique({ where: { slug: art.slug } });
    if (!exists) {
      await prisma.article.create({ data: art });
      count++;
    }
  }

  console.log(`Berhasil menyuntikkan ${count} artikel AI baru ke database.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
