import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import InboxClient from "./InboxClient"

export default async function InboxPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const received = await prisma.message.findMany({
    where: { receiverId: session.user.id },
    include: { sender: { select: { name: true, image: true, role: true } } },
    orderBy: { createdAt: 'desc' }
  })

  const sent = await prisma.message.findMany({
    where: { senderId: session.user.id },
    include: { receiver: { select: { name: true, image: true, role: true } } },
    orderBy: { createdAt: 'desc' }
  })

  const colleagues = await prisma.user.findMany({
    where: { 
      id: { not: session.user.id },
      role: { in: ["ADMIN", "AUTHOR"] }
    },
    select: { id: true, name: true, role: true }
  })

  return (
    <div className="inbox-container">
      <div className="dashboard-header">
        <h1>Kotak Masuk Internal</h1>
        <p>Berkomunikasi langsung dengan staf redaksi dan penulis lainnya.</p>
      </div>
      <InboxClient 
        received={received} 
        sent={sent} 
        colleagues={colleagues} 
      />
    </div>
  )
}
