import { Package } from "lucide-react";

const paymentLogos = [
  {
    id: "bca",
    src: `images/logo-bca.png`,
    alt: "BCA - Bank Central Asia",
    height: 28,
  },
  {
    id: "bri",
    src: `images/logo-bri.png`,
    alt: "BRI - Bank Rakyat Indonesia",
    height: 28,
  },
  {
    id: "qris",
    src: `images/logo-qris.png`,
    alt: "QRIS",
    height: 28,
  },
];

export function Footer() {
  const base = import.meta.env.BASE_URL;

  return (
    <footer className="bg-black border-t border-white/5 mt-24">
      {/* Payment Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-white/5">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
            Menerima pembayaran via:
          </p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            {paymentLogos.map(({ id, src, alt, height }) => (
              <div
                key={id}
                className="opacity-60 hover:opacity-100 transition-opacity duration-200"
              >
                <img
                  src={`${base}${src}`}
                  alt={alt}
                  style={{ height }}
                  className="object-contain w-auto"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
          <Package className="w-5 h-5 text-primary" />
          <span className="font-display font-medium text-lg tracking-wide text-foreground">
            Hidirabox
          </span>
        </div>
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; 2026 Hidirabox. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
