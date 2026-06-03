const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!admin) {
    console.log("No ADMIN user found.");
    return;
  }

  const articlesData = [
    {
      catName: 'Finansial',
      catSlug: 'finansial',
      catColor: '#10b981',
      title: 'Panduan Investasi Reksa Dana untuk Pemula di Tahun 2026',
      slug: 'investasi-reksa-dana-pemula-2026',
      excerpt: 'Langkah demi langkah memulai investasi reksa dana dengan modal minim dan minim risiko.',
      content: '<p>Tahun 2026 menghadirkan banyak platform investasi yang semakin ramah untuk anak muda. Bagi Anda yang baru mulai bekerja, reksa dana pasar uang masih menjadi rekomendasi instrumen terbaik untuk dana darurat.</p><p>Kuncinya adalah konsistensi. Tidak perlu menunggu nominal besar; menyisihkan 10% dari gaji setiap bulan secara konsisten akan memberikan hasil *compounding* yang luar biasa dalam 5 tahun ke depan.</p>',
      image: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Kesehatan Mental',
      catSlug: 'kesehatan-mental',
      catColor: '#f43f5e',
      title: 'Menjaga Kewarasan di Era Serba Cepat: Detoks Media Sosial',
      slug: 'menjaga-kewarasan-detoks-medsos',
      excerpt: 'Mengenal manfaat berhenti sejenak dari hiruk-pikuk dunia maya untuk kesehatan mental Anda.',
      content: '<p>Layar gawai kita dipenuhi oleh berita kilat, pameran kesuksesan orang lain, hingga perdebatan tak berujung. Akibatnya? Banyak orang dewasa muda mengalami *burnout* parah yang bersumber murni dari paparan media sosial berlebihan.</p><p>Para psikolog sangat menyarankan praktik "Puasa Layar" selama akhir pekan. Cobalah habiskan hari Minggu Anda murni di alam bebas tanpa notifikasi apapun.</p>',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Gadget',
      catSlug: 'gadget',
      catColor: '#3b82f6',
      title: 'Review iPhone 18 Pro: Akhir dari Era Kamera DSLR?',
      slug: 'review-iphone-18-pro',
      excerpt: 'Membahas teknologi sensor kamera terbaru dari seri unggulan Apple yang rilis bulan ini.',
      content: '<p>Setiap tahun perdebatan mengenai apakah kamera *smartphone* bisa mengalahkan kamera profesional terus berlanjut. Namun, peluncuran seri *Pro* terbaru ini seakan memberikan jawaban yang definitif untuk mayoritas konsumen biasa.</p><p>Dengan fitur AI internal yang mampu menyesuaikan fokus pasca-pengambilan dan resolusi optik hingga 100x tanpa pecah, banyak konten kreator yang kini beralih sepenuhnya ke ekosistem ini.</p>',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Otomotif',
      catSlug: 'otomotif',
      catColor: '#f97316',
      title: 'Motor Listrik Kini Mulai Mendominasi Jalanan Jakarta',
      slug: 'motor-listrik-mendominasi-jakarta',
      excerpt: 'Dukungan pemerintah dan kesadaran lingkungan memicu lonjakan adopsi kendaraan roda dua bertenaga baterai.',
      content: '<p>Polusi udara perlahan berkurang dan jalanan ibukota terasa sedikit lebih hening belakangan ini. Hal ini disebabkan oleh ledakan angka pengguna sepeda motor listrik selama dua tahun terakhir.</p><p>Berbagai insentif pajak serta stasiun pertukaran baterai yang masif menjamur di mini-market membuat masa transisi dari bensin ke listrik ini berjalan sangat lancar.</p>',
      image: 'https://images.unsplash.com/photo-1619641772635-4309e4f509e5?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Sains',
      catSlug: 'sains',
      catColor: '#0ea5e9',
      title: 'Teleskop James Webb Temukan Galaksi Mirip Bumi',
      slug: 'teleskop-webb-temukan-galaksi-baru',
      excerpt: 'Misi luar angkasa terbaru kembali menemukan exoplanet yang memiliki komposisi air dan oksigen.',
      content: '<p>Teleskop legendaris James Webb baru saja menangkap gambar spektakuler dari sebuah gugus bintang yang berjarak 40 juta tahun cahaya. Yang mengejutkan, sensor mereka mendeteksi adanya pantulan spektrum yang sangat identik dengan air, awan, dan vegetasi karbon.</p><p>Para ahli astrofisika sedang menyelidiki temuan bersejarah ini untuk menjawab satu pertanyaan kuno: Apakah kita benar-benar sendirian di alam semesta?</p>',
      image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Kuliner',
      catSlug: 'kuliner',
      catColor: '#eab308',
      title: 'Deretan Kopi Susu Gula Aren Terbaik di Selatan Jakarta',
      slug: 'kopi-susu-gula-aren-terbaik-jaksel',
      excerpt: 'Dari yang manis lembut hingga *creamy* kental, inilah ulasan jujur kedai kopi paling hits bulan ini.',
      content: '<p>Meskipun tren silih berganti, minuman kopi susu gula aren tetap memegang takhtanya sebagai minuman santai wajib warga urban. Akhir pekan lalu, tim liputan kuliner kami berkeliling Jakarta Selatan untuk berburu "harta karun" kafein ini.</p><p>Mulai dari racikan *house-blend* biji kopi Sumatra, hingga perpaduan aren organik pegunungan, berikut adalah 5 kafe independen yang berhasil menaklukkan lidah kami.</p>',
      image: 'https://images.unsplash.com/photo-1550453303-316447e09968?auto=format&fit=crop&w=800&q=80',
    },
    {
      catName: 'Gaya Hidup',
      catSlug: 'gaya-hidup',
      catColor: '#84cc16',
      title: 'Tren Fashion Daur Ulang Ramah Lingkungan Mulai Dilirik Gen-Z',
      slug: 'fashion-daur-ulang-gen-z',
      excerpt: 'Menolak *fast fashion*, anak muda kini lebih bangga mengenakan pakaian *thrift* dan sisa kain daur ulang.',
      content: '<p>Limbah tekstil menjadi salah satu penyumbang polusi terbesar di dunia. Sadar akan hal itu, Generasi Z kini mempelopori pergerakan "Slow Fashion" atau menolak pembelian pakaian murah yang diproduksi massal.</p><p>Brand-brand lokal yang menggunakan pewarna alami dan merajut kembali sisa-sisa kain perca kini merajai pasar malam pameran gaya hidup. Tampil modis kini sejalan dengan tampil peduli bumi.</p>',
      image: 'https://images.unsplash.com/photo-1558769132-cb1fac08c04b?auto=format&fit=crop&w=800&q=80',
    }
  ];

  let count = 0;
  for (const item of articlesData) {
    // Check or create category
    let category = await prisma.category.findUnique({ where: { slug: item.catSlug } });
    if (!category) {
      category = await prisma.category.create({
        data: {
          name: item.catName,
          slug: item.catSlug,
          color: item.catColor,
          description: `Berita dan artikel menarik seputar ${item.catName}.`
        }
      });
    }

    // Check or create article
    const exists = await prisma.article.findUnique({ where: { slug: item.slug } });
    if (!exists) {
      await prisma.article.create({
        data: {
          title: item.title,
          slug: item.slug,
          excerpt: item.excerpt,
          content: item.content,
          image: item.image,
          published: true,
          authorId: admin.id,
          categoryId: category.id,
          likes: Math.floor(Math.random() * 40) + 5
        }
      });
      count++;
    }
  }

  console.log(`Berhasil menyuntikkan ${count} artikel baru dari berbagai kategori.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
