import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect, notFound } from "next/navigation"
import EditArticleForm from "./EditArticleForm"

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } })
  
  if (!article) notFound()
  if (session.user.role !== "ADMIN" && article.authorId !== session.user.id) {
    redirect("/dashboard/articles")
  }

  const categories = await prisma.category.findMany()

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Artikel</h1>
          <p className="page-subtitle">Perbarui konten berita Anda.</p>
        </div>
      </div>

      <div className="widget">
        <EditArticleForm article={article} categories={categories} />
      </div>
    </div>
  )
}
