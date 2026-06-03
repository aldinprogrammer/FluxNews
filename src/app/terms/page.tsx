import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Syarat dan Ketentuan - Flux News',
  description: 'Syarat dan Ketentuan resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Syarat dan Ketentuan</h1>
        <div className="article-content">
          
      <h2>Syarat dan Ketentuan Layanan</h2>
      <p>Dengan mengakses situs Flux News, Anda setuju untuk terikat oleh Syarat dan Ketentuan berikut:</p>
      <ol>
        <li><strong>Penggunaan Konten:</strong> Konten disediakan untuk keperluan informasi. Tindakan plagiarisme atau penggunaan komersial tanpa izin tegas dilarang.</li>
        <li><strong>Tanggung Jawab Pengguna:</strong> Pengguna dilarang meninggalkan komentar yang mengandung unsur SARA, ujaran kebencian, atau spam.</li>
        <li><strong>Penafian (Disclaimer):</strong> Flux News tidak bertanggung jawab atas kerugian langsung atau tidak langsung akibat penggunaan informasi dari situs ini.</li>
        <li><strong>Perubahan Syarat:</strong> Kami berhak mengubah Syarat dan Ketentuan ini kapan saja tanpa pemberitahuan sebelumnya.</li>
      </ol>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
