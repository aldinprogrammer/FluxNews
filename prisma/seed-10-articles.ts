import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.findFirst({
    where: { role: 'ADMIN' }
  })

  if (!admin) {
    console.error("Admin user tidak ditemukan.")
    return
  }

  const categories = ['Bisnis', 'Gaya Hidup', 'Kuliner', 'Tips & Trik', 'Destinasi', 'Otomotif', 'Hiburan', 'Edukasi', 'Kesehatan', 'Olahraga']
  const catIds: Record<string, string> = {}

  // Create Categories
  for (const catName of categories) {
    const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const cat = await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name: catName, slug }
    })
    catIds[catName] = cat.id
  }

  const articlesData = [
    {
      title: 'Strategi Jitu Memulai Bisnis Startup di Era Digital',
      cat: 'Bisnis',
      excerpt: 'Membangun startup dari nol membutuhkan lebih dari sekadar ide brilian. Pelajari strategi fundamental yang dibutuhkan untuk bertahan di kerasnya industri digital saat ini.',
      img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-20')
    },
    {
      title: 'Tren Minimalisme: Cara Hidup Lebih Tenang dengan Barang Sedikit',
      cat: 'Gaya Hidup',
      excerpt: 'Gaya hidup minimalis semakin digemari. Temukan bagaimana memilah barang bisa berdampak besar pada kesehatan mental dan produktivitas Anda.',
      img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-18')
    },
    {
      title: '5 Resep Rahasia Nasi Goreng Nusantara yang Wajib Dicoba',
      cat: 'Kuliner',
      excerpt: 'Nasi goreng bukan sekadar makanan, tapi warisan budaya. Intip 5 variasi resep otentik dari berbagai daerah di Indonesia yang kaya akan rempah.',
      img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-15')
    },
    {
      title: 'Cara Efektif Mengatur Waktu dengan Metode Pomodoro',
      cat: 'Tips & Trik',
      excerpt: 'Kesulitan fokus saat bekerja atau belajar? Teknik Pomodoro mungkin bisa menjadi jawaban yang Anda cari selama ini untuk melipatgandakan efisiensi.',
      img: 'https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-10')
    },
    {
      title: 'Menjelajahi Keindahan Tersembunyi di Kepulauan Raja Ampat',
      cat: 'Destinasi',
      excerpt: 'Raja Ampat menawarkan lebih dari sekadar gugusan pulau yang memukau. Keanekaragaman hayati bawah lautnya merupakan surga bagi para penyelam dunia.',
      img: 'https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-08')
    },
    {
      title: 'Mobil Listrik vs Bensin: Mana yang Lebih Hemat untuk Jangka Panjang?',
      cat: 'Otomotif',
      excerpt: 'Transisi menuju kendaraan elektrik semakin cepat. Mari kita hitung perbandingan biaya perawatan, pengisian daya, dan pajak di tahun 2026.',
      img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-05')
    },
    {
      title: 'Review Film Epic "Batas Waktu" - Karya Visual Masterpiece',
      cat: 'Hiburan',
      excerpt: 'Sutradara ternama kembali menggebrak layar lebar dengan efek CGI spektakuler dipadukan plot cerita yang menguras air mata.',
      img: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-05-02')
    },
    {
      title: 'Pentingnya Keterampilan Coding Bagi Siswa Sekolah Dasar',
      cat: 'Edukasi',
      excerpt: 'Bahasa pemrograman kini dianggap sama pentingnya dengan bahasa Inggris. Bagaimana kurikulum modern mengadaptasi hal ini?',
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-04-28')
    },
    {
      title: 'Mengenal Superfood Lokal untuk Menjaga Imunitas',
      cat: 'Kesehatan',
      excerpt: 'Tidak perlu mencari bahan impor yang mahal, Indonesia punya sederet superfood lokal seperti daun kelor dan tempe yang kaya antioksidan.',
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-04-25')
    },
    {
      title: 'Menuju Olimpiade 2028: Persiapan Timnas Indonesia',
      cat: 'Olahraga',
      excerpt: 'Setelah meraih berbagai medali emas di ajang regional, ambisi Indonesia di Olimpiade 2028 semakin menyala. Simak persiapan ketat para atlet kita.',
      img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
      date: new Date('2026-04-20')
    }
  ]

  for (const item of articlesData) {
    const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    
    const htmlContent = `
      <p>Setiap orang memiliki pandangan berbeda mengenai hal ini, namun satu yang pasti adalah betapa signifikannya dampak yang ditimbulkan dalam satu dekade terakhir. Membicarakan topik ini rasanya tidak akan pernah ada habisnya.</p>
      
      <img src="${item.img}" alt="${item.title}" />
      
      <h2>Faktor Penentu Utama</h2>
      <p>Melihat lebih dalam pada masalah ini, para ahli sepakat bahwa ada beberapa variabel kunci yang sangat memengaruhi perkembangannya. Kita harus menggarisbawahi bahwa kesadaran publik juga memainkan peran penting.</p>
      
      <ul>
        <li><strong>Perencanaan Strategis:</strong> Tanpa visi jangka panjang, inovasi mudah terhenti.</li>
        <li><strong>Konsistensi Eksekusi:</strong> Rencana terbaik akan sia-sia jika tidak ditindaklanjuti dengan disiplin.</li>
        <li><strong>Adaptasi Perubahan:</strong> Dunia terus berputar, dan hanya mereka yang fleksibel yang akan bertahan.</li>
      </ul>
      
      <blockquote>
        "${item.excerpt}"
      </blockquote>
      
      <p>Akhir kata, eksplorasi dalam <strong>Kategori ${item.cat}</strong> ini masih akan terus berlanjut. Pastikan Anda terus mengikuti perkembangan terhangat dan ulasan mendalam hanya di Flux News.</p>
    `

    await prisma.article.upsert({
      where: { slug },
      update: {},
      create: {
        title: item.title,
        slug,
        excerpt: item.excerpt,
        content: htmlContent,
        published: true,
        authorId: admin.id,
        categoryId: catIds[item.cat],
        createdAt: item.date
      }
    })
    console.log('Berhasil menambahkan:', item.title)
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
