import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Tim Redaksi - Flux News',
  description: 'Tim Redaksi resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Tim Redaksi</h1>
        <div className="article-content">
          
      <h2>Susunan Redaksi Flux News</h2>
      <p>Di balik setiap artikel berkualitas, terdapat tim yang berdedikasi tinggi siang dan malam.</p>
      <ul>
        <li><strong>Pemimpin Redaksi:</strong> Aldin</li>
        <li><strong>Redaktur Pelaksana:</strong> Aldin</li>
        <li><strong>Editor Senior:</strong> Aldin</li>
        <li><strong>Jurnalis Utama:</strong> Aldin</li>
      </ul>
      <p>Kami terus membuka peluang bagi jurnalis berbakat untuk bergabung bersama kami.</p>
    
        </div>
      </main>
      <Footer />
    </>
  )
}
