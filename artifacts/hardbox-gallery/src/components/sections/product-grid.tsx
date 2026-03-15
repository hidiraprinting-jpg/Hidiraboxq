import { motion } from "framer-motion";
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

        {/* Custom Gift Box with integrated order form */}
        <CustomGiftCard {...customBox} />
      </div>
    </section>
  );
}
