import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Ambil user admin yang sudah ada
  const admin = await prisma.user.findFirst({
    where: { role: 'ADMIN' }
  })

  if (!admin) {
    console.error("Admin user tidak ditemukan. Harap seed admin terlebih dahulu.")
    return
  }

  // Buat Kategori Teknologi
  const category = await prisma.category.upsert({
    where: { slug: 'teknologi' },
    update: {},
    create: {
      name: 'Teknologi',
      slug: 'teknologi'
    }
  })

  // Konten HTML Rich Text
  const htmlContent = `
    <p>Dunia teknologi terus berkembang dengan kecepatan yang belum pernah terjadi sebelumnya. Di tahun 2026 ini, kita telah melihat lompatan besar dalam implementasi <strong>Kecerdasan Buatan (AI)</strong> di berbagai sektor kehidupan, mulai dari otomotif hingga kesehatan.</p>
    
    <h2>Era Komputasi Kuantum Skala Kecil</h2>
    <p>Salah satu terobosan terbesar tahun ini adalah ketersediaan komputasi kuantum untuk perusahaan menengah. Ini memungkinkan pemrosesan data kompleks yang sebelumnya memakan waktu berbulan-bulan, kini hanya selesai dalam hitungan menit.</p>
    
    <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" alt="Chip Teknologi Masa Depan" />
    
    <h3>Dampak Terhadap Kehidupan Sehari-hari</h3>
    <ul>
      <li><strong>Otomatisasi Rumah Tingkat Lanjut:</strong> AI yang memprediksi kebutuhan suhu dan pencahayaan sebelum Anda memintanya.</li>
      <li><strong>Kendaraan Otonom Level 4:</strong> Mobil yang sepenuhnya dapat mengemudi sendiri di sebagian besar kondisi cuaca.</li>
      <li><strong>Asisten Virtual Proaktif:</strong> Asisten yang tidak hanya merespons perintah, tapi mengambil inisiatif berdasarkan kebiasaan Anda.</li>
    </ul>

    <blockquote>
      "Inovasi bukanlah tentang menciptakan sesuatu yang baru, melainkan tentang memecahkan masalah lama dengan cara yang belum pernah terpikirkan sebelumnya."
    </blockquote>

    <p>Pertanyaannya sekarang bukanlah 'kapan' masa depan itu tiba, melainkan 'seberapa siap' kita menghadapinya. Mari terus ikuti perkembangan terkini hanya di Flux News.</p>
  `

  // Buat Artikel
  const article = await prisma.article.upsert({
    where: { slug: 'menyambut-era-baru-teknologi-ai-2026' },
    update: {},
    create: {
      title: 'Menyambut Era Baru Teknologi AI di Tahun 2026',
      slug: 'menyambut-era-baru-teknologi-ai-2026',
      excerpt: 'Tahun 2026 membawa gebrakan besar di dunia teknologi. Dari komputasi kuantum hingga asisten virtual proaktif, inilah yang perlu Anda ketahui.',
      content: htmlContent,
      published: true,
      authorId: admin.id,
      categoryId: category.id,
    }
  })

  console.log('Berhasil membuat artikel sampel:', article.title)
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
