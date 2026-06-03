import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Pedoman Media Siber - Flux News',
  description: 'Pedoman Media Siber resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Pedoman Media Siber</h1>
        <div className="article-content">
          
      <h2>Pedoman Pemberitaan Media Siber</h2>
      <p>Flux News secara penuh mematuhi Pedoman Pemberitaan Media Siber yang ditetapkan oleh Dewan Pers Indonesia untuk menjaga standar jurnalisme digital yang sehat dan beretika.</p>
      <ol>
        <li><strong>Ruang Lingkup:</strong> Pedoman ini berlaku untuk seluruh konten redaksional yang diterbitkan di platform Flux News.</li>
        <li><strong>Verifikasi dan Keberimbangan Fakta:</strong> Setiap berita harus melalui proses verifikasi. Berita yang merugikan pihak lain harus disertai dengan upaya konfirmasi.</li>
        <li><strong>Ralat, Koreksi, dan Hak Jawab:</strong> Flux News menyediakan mekanisme Ralat, Koreksi, dan Hak Jawab sesuai dengan UU Pers.</li>
        <li><strong>Pencabutan Berita:</strong> Pencabutan berita hanya dapat dilakukan melalui mekanisme khusus yang disetujui Pemimpin Redaksi.</li>
      </ol>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
