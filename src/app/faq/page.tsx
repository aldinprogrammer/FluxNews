import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'FAQ (Tanya Jawab) - Flux News',
  description: 'FAQ (Tanya Jawab) resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>FAQ (Tanya Jawab)</h1>
        <div className="article-content">
          
      <h2>Pertanyaan yang Sering Diajukan</h2>
      <h3>1. Apakah konten di Flux News gratis?</h3>
      <p>Ya, seluruh artikel kami dapat diakses secara gratis. Kami juga memiliki program donasi bagi pembaca yang ingin mendukung independensi redaksi.</p>
      <h3>2. Bagaimana cara mengirimkan opini / tulisan tamu?</h3>
      <p>Anda dapat mengirimkan artikel opini ke redaksi@flux.ruangmaju.net dengan panjang maksimal 800 kata. Tulisan akan dikurasi oleh tim editor kami.</p>
      <h3>3. Apakah saya bisa menggunakan gambar atau artikel Flux News di web lain?</h3>
      <p>Dilarang menyalin (copy-paste) seluruh isi artikel tanpa izin tertulis. Anda diizinkan mengutip sebagian dengan menyertakan tautan hidup (live link) kembali ke artikel sumber.</p>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
