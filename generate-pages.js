const fs = require('fs');
const path = require('path');

const pages = [
  {
    path: 'about',
    title: 'Tentang Kami',
    content: `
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
    `
  },
  {
    path: 'team',
    title: 'Tim Redaksi',
    content: `
      <h2>Susunan Redaksi Flux News</h2>
      <p>Di balik setiap artikel berkualitas, terdapat tim yang berdedikasi tinggi siang dan malam.</p>
      <ul>
        <li><strong>Pemimpin Redaksi:</strong> John Doe</li>
        <li><strong>Redaktur Pelaksana:</strong> Jane Smith</li>
        <li><strong>Editor Senior:</strong> Alex Johnson, Maria Garcia</li>
        <li><strong>Jurnalis Utama:</strong> Budi Santoso, Siti Aminah</li>
      </ul>
      <p>Kami terus membuka peluang bagi jurnalis berbakat untuk bergabung bersama kami.</p>
    `
  },
  {
    path: 'career',
    title: 'Karir',
    content: `
      <h2>Bergabunglah Bersama Flux News</h2>
      <p>Kami selalu mencari talenta-talenta luar biasa yang memiliki hasrat tinggi terhadap jurnalisme dan teknologi. Jika Anda ingin membuat dampak nyata melalui kata-kata, mari bertumbuh bersama kami.</p>
      <h3>Posisi Terbuka:</h3>
      <ul>
        <li><strong>Jurnalis Teknologi (Full-time)</strong> - Min. pengalaman 2 tahun.</li>
        <li><strong>Editor Bahasa (Part-time)</strong> - Memahami PUEBI dengan sempurna.</li>
        <li><strong>Social Media Specialist (Full-time)</strong> - Kreatif dan up-to-date.</li>
      </ul>
      <p>Kirimkan CV dan portofolio Anda ke <strong>career@flux.ruangmaju.net</strong> dengan subjek [Nama Posisi] - [Nama Anda].</p>
    `
  },
  {
    path: 'contact',
    title: 'Hubungi Kami',
    content: `
      <h2>Kami Ingin Mendengar dari Anda</h2>
      <p>Apakah Anda memiliki kritik, saran, atau potensi liputan menarik? Tim kami siap mendengarkan.</p>
      <ul>
        <li><strong>Email Redaksi:</strong> redaksi@flux.ruangmaju.net</li>
        <li><strong>Email Iklan & Kerjasama:</strong> ads@flux.ruangmaju.net</li>
        <li><strong>Telepon:</strong> (021) 1234-5678</li>
      </ul>
      <h3>Alamat Kantor:</h3>
      <p>Gedung Flux, Jl. Jend. Sudirman No. 99, Jakarta Pusat 10220, Indonesia.</p>
    `
  },
  {
    path: 'guidelines',
    title: 'Pedoman Media Siber',
    content: `
      <h2>Pedoman Pemberitaan Media Siber</h2>
      <p>Flux News secara penuh mematuhi Pedoman Pemberitaan Media Siber yang ditetapkan oleh Dewan Pers Indonesia untuk menjaga standar jurnalisme digital yang sehat dan beretika.</p>
      <ol>
        <li><strong>Ruang Lingkup:</strong> Pedoman ini berlaku untuk seluruh konten redaksional yang diterbitkan di platform Flux News.</li>
        <li><strong>Verifikasi dan Keberimbangan Fakta:</strong> Setiap berita harus melalui proses verifikasi. Berita yang merugikan pihak lain harus disertai dengan upaya konfirmasi.</li>
        <li><strong>Ralat, Koreksi, dan Hak Jawab:</strong> Flux News menyediakan mekanisme Ralat, Koreksi, dan Hak Jawab sesuai dengan UU Pers.</li>
        <li><strong>Pencabutan Berita:</strong> Pencabutan berita hanya dapat dilakukan melalui mekanisme khusus yang disetujui Pemimpin Redaksi.</li>
      </ol>
    `
  },
  {
    path: 'faq',
    title: 'FAQ (Tanya Jawab)',
    content: `
      <h2>Pertanyaan yang Sering Diajukan</h2>
      <h3>1. Apakah konten di Flux News gratis?</h3>
      <p>Ya, seluruh artikel kami dapat diakses secara gratis. Kami juga memiliki program donasi bagi pembaca yang ingin mendukung independensi redaksi.</p>
      <h3>2. Bagaimana cara mengirimkan opini / tulisan tamu?</h3>
      <p>Anda dapat mengirimkan artikel opini ke redaksi@flux.ruangmaju.net dengan panjang maksimal 800 kata. Tulisan akan dikurasi oleh tim editor kami.</p>
      <h3>3. Apakah saya bisa menggunakan gambar atau artikel Flux News di web lain?</h3>
      <p>Dilarang menyalin (copy-paste) seluruh isi artikel tanpa izin tertulis. Anda diizinkan mengutip sebagian dengan menyertakan tautan hidup (live link) kembali ke artikel sumber.</p>
    `
  },
  {
    path: 'privacy',
    title: 'Kebijakan Privasi',
    content: `
      <h2>Kebijakan Privasi Pengguna</h2>
      <p>Privasi Anda sangat penting bagi kami. Kebijakan ini menjelaskan bagaimana Flux News mengumpulkan, menggunakan, dan melindungi data pribadi Anda.</p>
      <ul>
        <li><strong>Data yang Dikumpulkan:</strong> Kami dapat mengumpulkan informasi seperti nama, email (jika Anda mendaftar newsletter), dan data analitik anonim berupa riwayat penjelajahan.</li>
        <li><strong>Penggunaan Data:</strong> Data digunakan murni untuk meningkatkan pengalaman membaca, personalisasi konten, dan pengiriman buletin (newsletter).</li>
        <li><strong>Keamanan Data:</strong> Kami menggunakan teknologi enkripsi standar industri untuk melindungi data Anda dan tidak akan pernah menjualnya ke pihak ketiga.</li>
      </ul>
      <p>Jika Anda memiliki pertanyaan mengenai privasi Anda, silakan hubungi kami di privacy@flux.ruangmaju.net.</p>
    `
  },
  {
    path: 'terms',
    title: 'Syarat dan Ketentuan',
    content: `
      <h2>Syarat dan Ketentuan Layanan</h2>
      <p>Dengan mengakses situs Flux News, Anda setuju untuk terikat oleh Syarat dan Ketentuan berikut:</p>
      <ol>
        <li><strong>Penggunaan Konten:</strong> Konten disediakan untuk keperluan informasi. Tindakan plagiarisme atau penggunaan komersial tanpa izin tegas dilarang.</li>
        <li><strong>Tanggung Jawab Pengguna:</strong> Pengguna dilarang meninggalkan komentar yang mengandung unsur SARA, ujaran kebencian, atau spam.</li>
        <li><strong>Penafian (Disclaimer):</strong> Flux News tidak bertanggung jawab atas kerugian langsung atau tidak langsung akibat penggunaan informasi dari situs ini.</li>
        <li><strong>Perubahan Syarat:</strong> Kami berhak mengubah Syarat dan Ketentuan ini kapan saja tanpa pemberitahuan sebelumnya.</li>
      </ol>
    `
  }
];

const template = (title, content) => `import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: '${title} - Flux News',
  description: '${title} resmi dari Flux News.',
}

export default function Page() {
  return (
    <>
      <Navbar solid={true} />
      <main className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '800px', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>${title}</h1>
        <div className="article-content">
          ${content}
        </div>
      </main>
      <Footer />
    </>
  )
}
`;

pages.forEach(page => {
  const dirPath = path.join(__dirname, 'src', 'app', page.path);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), template(page.title, page.content));
});

console.log('Semua 8 halaman statis berhasil dibuat!');
