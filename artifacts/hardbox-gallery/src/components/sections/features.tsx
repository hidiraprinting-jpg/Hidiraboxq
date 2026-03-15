import { motion } from "framer-motion";
import { Shield, PenTool, Zap, Award } from "lucide-react";

const features = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Material Kuat",
    description: "Menggunakan yellow board berkualitas tebal yang kokoh dan tahan lama."
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Desain Kustom",
    description: "Bebas berkreasi dengan logo, warna, dan tekstur sesuai brand identity Anda."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Pengerjaan Cepat",
    description: "Kapasitas produksi memadai untuk memenuhi tenggat waktu bisnis Anda."
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Premium Finish",
    description: "Pilihan laminasi matte/glossy, hotprint emas/perak, hingga emboss."
  }
];

export function Features() {
  return (
    <section id="about" className="py-24 bg-card/50 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Kualitas yang <br />
              <span className="text-primary italic">Berbicara</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Kemasan bukan sekadar pembungkus, ia adalah pengalaman pertama pelanggan dengan produk Anda. Kami memastikan setiap sudut kotak dibuat dengan presisi tingkat tinggi untuk mencerminkan nilai eksklusif produk Anda.
            </p>
            <a
              href="https://wa.me/6283844148293?text=Halo,%20saya%20ingin%20tanya%20detail%20bahan%20dan%20harga"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors group"
            >
              Konsultasi Bahan Sekarang
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-background/80 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg mb-2 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
