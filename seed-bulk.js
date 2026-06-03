const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const images = [
  "1495020689067-958852a7765e",
  "1490645935967-10de6ba17061",
  "1515879218367-8466d910aaa4",
  "1517649763962-0c623066013b",
  "1489599849927-2ee91cede3ba",
  "1593941707882-a5bba14938c7",
  "1498654896293-37aacf113fd9",
  "1501139083538-0139583c060f",
  "1512058564366-18510be2db19",
  "1494438639946-1ebd1d20bf85",
  "1519389950473-47ba0277781c",
  "1522708323590-d24dbb6b0267",
  "1579532537598-459ecdaf39cc",
  "1544367567-0f2fcb009e0b",
  "1511707171634-5f897ff02aa9",
  "1619641772635-4309e4f509e5",
  "1462331940025-496dfbfc7564",
  "1550453303-316447e09968",
  "1558769132-cb1fac08c04b"
];

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!admin) return;

  const categories = await prisma.category.findMany();
  let count = 0;

  for (const cat of categories) {
    for (let i = 1; i <= 5; i++) {
      const title = `Perkembangan Terkini Seputar ${cat.name} Bagian ${i}`;
      // Slug unik dengan timestamp agar tidak bentrok
      const slug = `perkembangan-${cat.slug}-bagian-${i}-${Date.now()}-${Math.floor(Math.random()*1000)}`;
      const imageId = images[Math.floor(Math.random() * images.length)];
      const image = `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=800&q=80`;
      
      // Random date dalam 60 hari terakhir
      const randomTime = Date.now() - Math.floor(Math.random() * (60 * 24 * 60 * 60 * 1000));
      const createdAt = new Date(randomTime);

      await prisma.article.create({
        data: {
          title,
          slug,
          excerpt: `Ini adalah artikel liputan mendalam mengenai berbagai aspek penting dalam dunia ${cat.name} yang sedang hangat diperbincangkan saat ini.`,
          content: `<p>Dunia <strong>${cat.name}</strong> terus mengalami perubahan yang dinamis seiring berjalannya waktu. Para pengamat setuju bahwa kuartal ini membawa banyak kejutan tak terduga yang patut untuk dicermati oleh seluruh lapisan masyarakat.</p><p>Dalam laporan khusus ini, kami menyoroti berbagai tren utama yang sedang berkembang, opini dari para pakar industri, serta prediksi arah pergerakan pasar ke depannya. Terus ikuti pembaruan berita kami untuk mendapatkan wawasan terlengkap yang dikurasi khusus untuk Anda.</p>`,
          image,
          published: true,
          authorId: admin.id,
          categoryId: cat.id,
          likes: Math.floor(Math.random() * 30),
          createdAt
        }
      });
      count++;
    }
  }

  console.log(`Berhasil menyuntikkan ${count} artikel massal ke seluruh kategori.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
