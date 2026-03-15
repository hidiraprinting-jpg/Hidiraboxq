import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function OrderForm() {
  const [panjang, setPanjang] = useState("");
  const [lebar, setLebar] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [bahan, setBahan] = useState("");
  const [jumlah, setJumlah] = useState("");

  const handleOrder = () => {
    const message = `Halo Hidirabox, saya mau tanya harga custom box:\nUkuran: ${panjang}x${lebar}x${tinggi} cm\nBahan: ${bahan}\nJumlah: ${jumlah} pcs`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6283844148293?text=${encoded}`, "_blank");
  };

  const isValid =
    panjang.trim() !== "" &&
    lebar.trim() !== "" &&
    tinggi.trim() !== "" &&
    bahan !== "" &&
    Number(jumlah) >= 5;

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all";

  return (
    <section id="order-form" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-3 border border-primary/30 rounded-full px-4 py-1">
              Custom Order
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">
              Formulir Pesanan Custom
            </h2>
            <p className="text-muted-foreground">
              Isi detail ukuran dan spesifikasi box Anda, lalu tanya harga langsung via WhatsApp.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col gap-5 backdrop-blur-sm">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">Panjang (cm)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 20"
                  value={panjang}
                  onChange={(e) => setPanjang(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">Lebar (cm)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 20"
                  value={lebar}
                  onChange={(e) => setLebar(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">Tinggi (cm)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 10"
                  value={tinggi}
                  onChange={(e) => setTinggi(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-muted-foreground">Pilihan Bahan</label>
              <select
                value={bahan}
                onChange={(e) => setBahan(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="" disabled>-- Pilih Bahan --</option>
                <option value="Linen">Linen</option>
                <option value="Art Paper">Art Paper</option>
                <option value="Fancy Paper">Fancy Paper</option>
                <option value="Kraft">Kraft</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-muted-foreground">
                Jumlah Order <span className="text-primary">(Minimal 5 pcs)</span>
              </label>
              <input
                type="number"
                min="5"
                placeholder="Minimal 5 pcs"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                className={inputClass}
              />
              {jumlah !== "" && Number(jumlah) < 5 && (
                <p className="text-xs text-red-400 mt-0.5">Jumlah minimal order adalah 5 pcs.</p>
              )}
            </div>

            <motion.button
              onClick={handleOrder}
              disabled={!isValid}
              whileHover={isValid ? { scale: 1.02 } : {}}
              whileTap={isValid ? { scale: 0.98 } : {}}
              className={`mt-2 w-full flex items-center justify-center gap-3 rounded-xl py-4 text-base font-bold transition-all shadow-lg ${
                isValid
                  ? "bg-green-500 hover:bg-green-400 text-white shadow-green-500/25 cursor-pointer"
                  : "bg-white/10 text-muted-foreground cursor-not-allowed"
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              Tanya Harga via WhatsApp
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
