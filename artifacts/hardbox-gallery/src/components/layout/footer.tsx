import { Package } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
          <Package className="w-5 h-5 text-primary" />
          <span className="font-display font-medium text-lg tracking-wide text-foreground">
            Hardbox <span className="text-primary italic font-normal">Premium</span>
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; 2026 Toko Hardbox Saya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
