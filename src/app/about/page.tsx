import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Tentang Kami - Flux News',
  description: 'Tentang Kami resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Tentang Kami</h1>
        <div className="article-content">
          
      <h2>Misi Kami</h2>
      <p>Flux News lahir dari gagasan sederhana: menghadirkan jurnalisme yang jernih, mendalam, dan independen di tengah derasnya arus informasi. Kami percaya bahwa setiap pembaca berhak mendapatkan berita yang tidak hanya cepat, tetapi juga akurat dan memberikan konteks yang utuh.</p>
      <h2>Visi</h2>
      <p>Menjadi platform media digital terdepan di Indonesia yang menginspirasi, mencerahkan, dan memberdayakan masyarakat melalui jurnalisme berkualitas tinggi.</p>
      <h2>Nilai-Nilai Kami</h2>
      <ul>
        <li><strong>Integritas:</strong> Kebenaran fakta adalah harga mati.</li>
        <li><strong>Independensi:</strong> Kami bebas dari intervensi pihak manapun.</li>
        <li><strong>Inovasi:</strong> Menggunakan teknologi terkini untuk pengalaman membaca terbaik.</li>
      </ul>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
