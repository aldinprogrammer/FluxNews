import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Hubungi Kami - Flux News',
  description: 'Hubungi Kami resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Hubungi Kami</h1>
        <div className="article-content">
          
      <h2>Kami Ingin Mendengar dari Anda</h2>
      <p>Apakah Anda memiliki kritik, saran, atau potensi liputan menarik? Tim kami siap mendengarkan.</p>
      <ul>
        <li><strong>Email Redaksi:</strong> redaksi@flux.ruangmaju.net</li>
        <li><strong>Email Iklan & Kerjasama:</strong> ads@flux.ruangmaju.net</li>
        <li><strong>Telepon:</strong> (021) 1234-5678</li>
      </ul>
      <h3>Alamat Kantor:</h3>
      <p>Gedung Flux, Jl. Jend. Sudirman No. 99, Jakarta Pusat 10220, Indonesia.</p>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
