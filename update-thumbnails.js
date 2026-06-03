const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const updates = [
  {
    titleContains: "Superfood",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Coding",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Olimpiade",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Film Epic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Mobil Listrik",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Raja Ampat",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Pomodoro",
    image: "https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Nasi Goreng",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Minimalisme",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80"
  },
  {
    titleContains: "Startup",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
  }
];

async function main() {
  let count = 0;
  for (const item of updates) {
    const articles = await prisma.article.findMany({
      where: {
        title: {
          contains: item.titleContains
        }
      }
    });

    for (const art of articles) {
      await prisma.article.update({
        where: { id: art.id },
        data: { image: item.image }
      });
      count++;
    }
  }

  console.log(`Berhasil memperbarui ${count} thumbnail artikel secara otomatis.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
