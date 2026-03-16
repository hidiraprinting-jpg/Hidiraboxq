
const paymentMethods = [
  {
    id: "bca",
    name: "BCA",
    accent: "#4B9FE1",
    dot: "#0055A7",
    sub: "Bank Central Asia",
  },
  {
    id: "bri",
    name: "BRI",
    accent: "#5BA8E5",
    dot: "#00529C",
    sub: "Bank Rakyat Indonesia",
  },
  {
    id: "qris",
    name: "QRIS",
    accent: "#ffffff",
    dot: null,
    sub: "Scan & Pay",
    isQris: true,
  },
];

function QrisStripes() {
  const colors = ["#E63946", "#F4A261", "#2A9D8F", "#264653"];
  return (
    <div className="flex flex-col gap-[2.5px] shrink-0">
      {colors.map((c) => (
        <div key={c} style={{ width: 5, height: 4, borderRadius: 1, background: c }} />
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-24">
      {/* Payment Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 border-b border-white/5">
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-widest uppercase text-white/30 font-medium">
            Menerima pembayaran via
          </p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {paymentMethods.map(({ id, name, accent, sub, isQris }) => (
              <div
                key={id}
                title={sub}
                className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 cursor-default"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.15)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {isQris && <QrisStripes />}
                {!isQris && (
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: accent }}
                  />
                )}
                <span
                  className="font-black text-sm tracking-wider leading-none"
                  style={{ color: accent }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-opacity">
          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-1 ring-white/10">
            <img
              src={`${import.meta.env.BASE_URL}images/logo-hidirabox.png`}
              alt="Hidirabox"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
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
