import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Karir - Flux News',
  description: 'Karir resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Karir</h1>
        <div className="article-content">
          
      <h2>Bergabunglah Bersama Flux News</h2>
      <p>Kami selalu mencari talenta-talenta luar biasa yang memiliki hasrat tinggi terhadap jurnalisme dan teknologi. Jika Anda ingin membuat dampak nyata melalui kata-kata, mari bertumbuh bersama kami.</p>
      <h3>Posisi Terbuka:</h3>
      <ul>
        <li><strong>Jurnalis Teknologi (Full-time)</strong> - Min. pengalaman 2 tahun.</li>
        <li><strong>Editor Bahasa (Part-time)</strong> - Memahami PUEBI dengan sempurna.</li>
        <li><strong>Social Media Specialist (Full-time)</strong> - Kreatif dan up-to-date.</li>
      </ul>
      <p>Kirimkan CV dan portofolio Anda ke <strong>career@flux.ruangmaju.net</strong> dengan subjek [Nama Posisi] - [Nama Anda].</p>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
