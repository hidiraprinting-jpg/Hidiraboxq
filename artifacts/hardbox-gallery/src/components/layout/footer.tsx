import { Package } from "lucide-react";

function BcaLogo() {
  return (
    <div
      className="flex items-center justify-center px-3 py-1.5 rounded-lg"
      style={{ background: "#003F8E", minWidth: 52 }}
    >
      <span className="text-white font-extrabold text-xs tracking-widest leading-none select-none">BCA</span>
    </div>
  );
}

function BriLogo() {
  return (
    <div
      className="flex items-center justify-center px-3 py-1.5 rounded-lg"
      style={{ background: "#00529C", minWidth: 52 }}
    >
      <span className="text-white font-extrabold text-xs tracking-widest leading-none select-none">BRI</span>
    </div>
  );
}

function QrisLogo() {
  return (
    <div
      className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg overflow-hidden"
      style={{ background: "#ffffff", minWidth: 58 }}
    >
      {/* QRIS colored stripe bar */}
      <div className="flex flex-col gap-[2px] shrink-0">
        {["#E63946", "#F4A261", "#2A9D8F", "#264653"].map((c) => (
          <div key={c} style={{ width: 4, height: 3, borderRadius: 1, background: c }} />
        ))}
      </div>
      <span className="font-black text-[11px] tracking-tight leading-none select-none" style={{ color: "#1a1a1a" }}>
        QRIS
      </span>
    </div>
  );
}

const paymentMethods = [
  { id: "bca", label: "BCA", component: <BcaLogo /> },
  { id: "bri", label: "BRI", component: <BriLogo /> },
  { id: "qris", label: "QRIS", component: <QrisLogo /> },
];

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-24">
      {/* Payment Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-white/5">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <p className="text-xs text-muted-foreground whitespace-nowrap">Menerima pembayaran via:</p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {paymentMethods.map(({ id, component }) => (
              <div
                key={id}
                className="opacity-80 hover:opacity-100 transition-opacity duration-200"
              >
                {component}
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
