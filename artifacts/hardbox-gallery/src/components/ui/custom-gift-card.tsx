import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, CheckCircle2 } from "lucide-react";

interface CustomGiftCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  imageSrc: string;
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all";

export function CustomGiftCard({ title, price, description, features, imageSrc }: CustomGiftCardProps) {
  const [panjang, setPanjang] = useState("");
  const [lebar, setLebar] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [bahan, setBahan] = useState("");
  const [jumlah, setJumlah] = useState("");

  const isValid =
    panjang.trim() !== "" &&
    lebar.trim() !== "" &&
    tinggi.trim() !== "" &&
    bahan !== "" &&
    Number(jumlah) >= 5;

  const handleOrder = () => {
    const message = `Halo Hidirabox, saya mau tanya harga custom box:\nUkuran: ${panjang}x${lebar}x${tinggi} cm\nBahan: ${bahan}\nJumlah: ${jumlah} pcs`;
    window.open(`https://wa.me/6283844148293?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="group relative bg-card rounded-2xl border border-white/5 overflow-hidden shadow-xl shadow-black/20 hover:border-primary/30 transition-colors duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex flex-col md:flex-row">
        {/* Left: Product Info */}
        <div className="md:w-2/5 flex flex-col">
          <div className="relative aspect-[4/3] md:aspect-auto md:flex-1 overflow-hidden bg-muted">
            <img
              src={imageSrc}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80" />
          </div>

          <div className="p-6 pt-4 z-10 relative">
            <div className="bg-background/80 backdrop-blur-md border border-white/10 rounded-xl p-4 mb-4 shadow-lg">
              <h3 className="font-display text-xl font-bold text-foreground mb-1">{title}</h3>
              <p className="text-primary font-semibold tracking-wide">{price}</p>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-white/10 my-6" />

        {/* Right: Order Form */}
        <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center border-t border-white/10 md:border-t-0">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-1">Custom Order</p>
          <h4 className="text-xl font-display font-bold text-foreground mb-1">Formulir Pesanan Custom</h4>
          <p className="text-muted-foreground text-sm mb-6">
            Isi spesifikasi box Anda, lalu tanya harga langsung via WhatsApp.
          </p>

          <div className="flex flex-col gap-4">
            {/* Dimensions */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-muted-foreground">Panjang (cm)</label>
                <input type="number" min="1" placeholder="e.g. 20" value={panjang}
                  onChange={(e) => setPanjang(e.target.value)} className={inputClass} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-muted-foreground">Lebar (cm)</label>
                <input type="number" min="1" placeholder="e.g. 20" value={lebar}
                  onChange={(e) => setLebar(e.target.value)} className={inputClass} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-muted-foreground">Tinggi (cm)</label>
                <input type="number" min="1" placeholder="e.g. 10" value={tinggi}
                  onChange={(e) => setTinggi(e.target.value)} className={inputClass} />
              </div>
            </div>

            {/* Bahan */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-muted-foreground">Pilihan Bahan</label>
              <select value={bahan} onChange={(e) => setBahan(e.target.value)}
                className={`${inputClass} cursor-pointer`}>
                <option value="" disabled>-- Pilih Bahan --</option>
                <option value="Linen">Linen</option>
                <option value="Art Paper">Art Paper</option>
                <option value="Fancy Paper">Fancy Paper</option>
                <option value="Kraft">Kraft</option>
              </select>
            </div>

            {/* Jumlah */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-muted-foreground">
                Jumlah Order <span className="text-primary">(Min. 5 pcs)</span>
              </label>
              <input type="number" min="5" placeholder="Minimal 5 pcs" value={jumlah}
                onChange={(e) => setJumlah(e.target.value)} className={inputClass} />
              {jumlah !== "" && Number(jumlah) < 5 && (
                <p className="text-xs text-red-400">Jumlah minimal order adalah 5 pcs.</p>
              )}
            </div>

            {/* Button */}
            <motion.button
              onClick={handleOrder}
              disabled={!isValid}
              whileHover={isValid ? { scale: 1.02 } : {}}
              whileTap={isValid ? { scale: 0.98 } : {}}
              className={`mt-1 w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition-all shadow-lg ${
                isValid
                  ? "bg-green-500 hover:bg-green-400 text-white shadow-green-500/25 cursor-pointer"
                  : "bg-white/10 text-muted-foreground cursor-not-allowed"
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              Tanya Harga via WhatsApp
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
