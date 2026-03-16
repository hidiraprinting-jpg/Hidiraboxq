export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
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
