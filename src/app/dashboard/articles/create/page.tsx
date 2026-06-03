import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import CreateArticleForm from "./CreateArticleForm"

export default async function CreateArticlePage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const categories = await prisma.category.findMany()

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tulis Artikel Baru</h1>
          <p className="page-subtitle">Buat berita terbaru dengan editor yang kaya fitur.</p>
        </div>
      </div>

      <div className="widget">
        <CreateArticleForm categories={categories} />
      </div>
    </div>
  )
}
