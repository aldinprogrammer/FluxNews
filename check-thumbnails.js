const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const https = require('https');

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode === 200);
    }).on('error', () => resolve(false));
  });
}

const categoryKeywords = {
  "Umum": "news,journalism",
  "Teknologi": "technology,computer",
  "Bisnis": "business,office",
  "Gaya Hidup": "lifestyle,cafe",
  "Kuliner": "food,culinary",
  "Tips & Trik": "tips,hacks",
  "Destinasi": "travel,destination",
  "Otomotif": "automotive,car",
  "Hiburan": "entertainment,movie",
  "Edukasi": "education,study",
  "Kesehatan": "health,medical",
  "Olahraga": "sports,athlete",
  "Artificial Intelligence": "ai,robot",
  "Finansial": "finance,money",
  "Kesehatan Mental": "mental,peace",
  "Gadget": "gadget,smartphone",
  "Sains": "science,laboratory",
  "Properti": "property,house"
};

async function main() {
  const articles = await prisma.article.findMany({
    include: { category: true }
  });
  
  console.log(`Memeriksa ${articles.length} artikel...`);
  let brokenCount = 0;
  
  for (let art of articles) {
    const isOk = await checkUrl(art.image);
    if (!isOk) {
      console.log(`[RUSAK] ID: ${art.id} | Judul: ${art.title} | URL: ${art.image}`);
      brokenCount++;
      
      // Gunakan Unsplash Premium API fallback atau gambar acak dari Unsplash berdasar keyword
      // Karena source.unsplash.com sudah deprecated, kita bisa gunakan loremflickr atau generate ulang ID yang valid.
      // Kita pakai API Unsplash image generator dari pihak ketiga atau seed random.
      // Unsplash memiliki endpoint random API gratis? Tidak, butuh key.
      // Kita ganti dengan gambar default sementara atau kita cari cara lain.
      // Mari kita pakai url Image yang pasti valid, atau gunakan API UI-Avatars / placeholder lain jika gagal,
      // Tapi untuk topik, kita bisa pakai API imageproxy atau loremflickr.
      const keyword = categoryKeywords[art.category.name] || "news";
      const newUrl = `https://loremflickr.com/800/600/${keyword}?lock=${brokenCount}`;
      
      await prisma.article.update({
        where: { id: art.id },
        data: { image: newUrl }
      });
      console.log(`-> Diperbaiki dengan keyword: ${keyword}`);
    }
  }
  
  console.log(`Selesai! Berhasil memperbaiki ${brokenCount} thumbnail.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
