import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
      <h1 className="text-8xl font-display font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Halaman Tidak Ditemukan</h2>
      <p className="text-muted-foreground mb-8 text-center max-w-md">
        Maaf, halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau tidak pernah ada.
      </p>
      
      <Link href="/">
        <a className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/20">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </a>
      </Link>
    </div>
  );
}
