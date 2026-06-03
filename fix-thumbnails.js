const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const https = require('https');

const fallbackImages = [
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80', // Newspaper
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80', // Food
  'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80', // Coding
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', // Sports
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80', // Cinema
  'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80'  // EV
];

function checkImage(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      // Unsplash returns 404 for missing photos
      if (res.statusCode >= 400) {
        resolve(false);
      } else {
        resolve(true);
      }
    }).on('error', () => resolve(false));
  });
}

async function main() {
  console.log("Memindai seluruh artikel untuk mencari thumbnail yang rusak (404)...");
  const articles = await prisma.article.findMany();
  let fixedCount = 0;
  
  // We can do this concurrently in small batches to speed it up
  for (const art of articles) {
    if (!art.image || !art.image.startsWith('http')) continue;
    
    const isValid = await checkImage(art.image);
    
    if (!isValid) {
      console.log(`[Rusak] ID Artikel: ${art.id} | Judul: ${art.title}`);
      const fallback = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
      
      await prisma.article.update({
        where: { id: art.id },
        data: { image: fallback }
      });
      fixedCount++;
    }
  }
  
  console.log(`\nSelesai! Berhasil memperbaiki ${fixedCount} thumbnail yang *link*-nya sudah mati/dihapus oleh Unsplash.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
