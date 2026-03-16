import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { ProductCard, type ProductProps } from "../ui/product-card";
import { CustomGiftCard } from "../ui/custom-gift-card";

const products: ProductProps[] = [
  {
    id: "hitam-matte",
    title: "Hardbox Hitam Matte",
    price: "Rp 45.000",
    description: "Tampilan tegas dan profesional dengan sentuhan akhir matte yang mewah. Sempurna untuk produk eksklusif pria atau gadget.",
    features: ["Ukuran 20x20x10cm", "Bahan board kokoh 3mm", "Laminasi matte anti-gores"],
    imageSrc: `${import.meta.env.BASE_URL}images/box-black.png`,
    waText: "Halo, saya mau pesan Hardbox Hitam",
  },
  {
    id: "motif-marble",
    title: "Hardbox Motif Marble",
    price: "Rp 55.000",
    description: "Desain elegan dengan tekstur marble premium. Sangat cocok untuk kemasan hampers, kosmetik, atau kado perhiasan mewah.",
    features: ["Pilihan warna marble", "Aksen foil emas (opsional)", "Pita satin pelengkap"],
    imageSrc: `${import.meta.env.BASE_URL}images/box-marble.png`,
    waText: "Halo, saya mau pesan Hardbox Marble",
  },
];

const customBox = {
  title: "Custom Gift Box",
  price: "Mulai Rp 30.000",
  description: "Wujudkan identitas brand Anda dengan kotak kustom sepenuhnya. Sesuaikan warna, ukuran, dan penempatan logo perusahaan.",
  features: ["Bisa cetak logo (Hotprint/Emboss)", "Ukuran sesuai permintaan", "Pilihan bahan bervariasi"],
  imageSrc: `${import.meta.env.BASE_URL}images/box-gold.png`,
};

export function ProductGrid() {
  return (
    <section id="products" className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Koleksi <span className="text-primary italic">Unggulan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Temukan kemasan yang sesuai dengan karakter produk Anda. Kami menggunakan material terbaik untuk hasil akhir yang presisi.
          </motion.p>
        </div>

        {/* Top two cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        {/* Idul Fitri Promo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 rounded-2xl overflow-hidden relative"
          style={{ background: "linear-gradient(135deg, #0d3324 0%, #1a5c3a 45%, #0f3d28 100%)" }}
        >
          {/* Top gold line */}
          <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #b8972a, #f0d060, #b8972a)" }} />

          {/* Decorative orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #f0d060, transparent 70%)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #f0d060, transparent 70%)", transform: "translate(-30%, 30%)" }} />

          <div className="relative px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Text content */}
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-3"
                style={{ background: "rgba(240,208,96,0.15)", color: "#f0d060", border: "1px solid rgba(240,208,96,0.3)" }}
              >
                🌙 Promo Khusus
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold mb-2 leading-snug"
                style={{ color: "#f0d060" }}
              >
                Promo Khusus Ramadhan &amp; Idul Fitri
              </h3>
              <p className="text-sm sm:text-base max-w-lg"
                style={{ color: "rgba(255,255,255,0.80)" }}
              >
                Pesan hardbox eksklusif untuk hampers kamu sekarang dan dapatkan harga spesial!
              </p>
            </div>

            {/* CTA Button */}
            <a
              href="https://wa.me/6283844148293?text=Halo%20Hidirabox%2C%20saya%20mau%20cek%20katalog%20Idul%20Fitri%20%F0%9F%8C%99"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-all hover:scale-[1.03] active:scale-[0.97] shadow-lg"
              style={{
                background: "linear-gradient(135deg, #25d366, #1da851)",
                color: "white",
                boxShadow: "0 4px 20px rgba(37,211,102,0.30)"
              }}
            >
              <MessageCircle className="w-5 h-5" />
              Cek Katalog Idul Fitri
            </a>
          </div>

          {/* Bottom gold line */}
          <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #b8972a, #f0d060, #b8972a)" }} />
        </motion.div>

        {/* Custom Gift Box with integrated order form */}
        <CustomGiftCard {...customBox} />
      </div>
    </section>
  );
}
