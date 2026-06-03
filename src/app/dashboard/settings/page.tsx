import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import ProfileForm from "./ProfileForm"
import SecurityForm from "./SecurityForm"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  })

  if (!user) redirect("/login")

  return (
    <div className="dashboard-page" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 0' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pengaturan</h1>
          <p className="page-subtitle">Kelola profil pribadi dan preferensi keamanan Anda.</p>
        </div>
      </div>

      <ProfileForm user={user} />
      <SecurityForm />
    </div>
  )
}
