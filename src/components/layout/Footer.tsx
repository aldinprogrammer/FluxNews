import Link from "next/link"
import { Share2, Mail, Globe, MessageCircle } from "lucide-react"
import NewsletterForm from "./NewsletterForm"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div style={{ display: 'inline-flex', width: '24px', height: '24px', backgroundColor: 'white', color: 'black', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', fontSize: '14px', marginRight: '8px' }}>F</div>
              Flux.
            </div>
            <p className="footer-desc">
              Misi kami adalah menyajikan berita terpercaya, aktual, dan mendalam untuk mencerahkan wawasan pembaca modern setiap hari.
            </p>
          </div>
          
          <div className="footer-col">
            <h4>Tentang</h4>
            <div className="footer-links">
              <Link href="/about">Tentang Kami</Link>
              <Link href="/team">Tim Redaksi</Link>
              <Link href="/career">Karir</Link>
            </div>
          </div>
          
          <div className="footer-col">
            <h4>Dukungan</h4>
            <div className="footer-links">
              <Link href="/contact">Hubungi Kami</Link>
              <Link href="/guidelines">Pedoman Media Siber</Link>
              <Link href="/faq">FAQ</Link>
            </div>
          </div>
          
          <div className="footer-col">
            <h4>Dapatkan Update</h4>
            <NewsletterForm />
            <div className="social-links">
              <a href="#" className="social-icon"><Share2 size={18} /></a>
              <a href="#" className="social-icon"><Mail size={18} /></a>
              <a href="#" className="social-icon"><Globe size={18} /></a>
              <a href="#" className="social-icon"><MessageCircle size={18} /></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div>&copy; 2026 Flux News. Hak Cipta Dilindungi.</div>
          <div className="footer-bottom-links">
            <Link href="/privacy">Kebijakan Privasi</Link>
            <Link href="/terms">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
