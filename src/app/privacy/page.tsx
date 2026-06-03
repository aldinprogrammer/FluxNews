import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Kebijakan Privasi - Flux News',
  description: 'Kebijakan Privasi resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Kebijakan Privasi</h1>
        <div className="article-content">
          
      <h2>Kebijakan Privasi Pengguna</h2>
      <p>Privasi Anda sangat penting bagi kami. Kebijakan ini menjelaskan bagaimana Flux News mengumpulkan, menggunakan, dan melindungi data pribadi Anda.</p>
      <ul>
        <li><strong>Data yang Dikumpulkan:</strong> Kami dapat mengumpulkan informasi seperti nama, email (jika Anda mendaftar newsletter), dan data analitik anonim berupa riwayat penjelajahan.</li>
        <li><strong>Penggunaan Data:</strong> Data digunakan murni untuk meningkatkan pengalaman membaca, personalisasi konten, dan pengiriman buletin (newsletter).</li>
        <li><strong>Keamanan Data:</strong> Kami menggunakan teknologi enkripsi standar industri untuk melindungi data Anda dan tidak akan pernah menjualnya ke pihak ketiga.</li>
      </ul>
      <p>Jika Anda memiliki pertanyaan mengenai privasi Anda, silakan hubungi kami di privacy@flux.ruangmaju.net.</p>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
