import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div
        className="relative flex items-center rounded-2xl border transition-all duration-300"
        style={{
          background: "rgba(255,255,255,0.04)",
          borderColor: value ? "rgba(184,151,42,0.6)" : "rgba(255,255,255,0.10)",
          boxShadow: value ? "0 0 0 3px rgba(184,151,42,0.10)" : "none",
        }}
      >
        {/* Search icon */}
        <Search
          className="absolute left-4 w-4 h-4 shrink-0 transition-colors duration-200"
          style={{ color: value ? "#f0d060" : "rgba(255,255,255,0.35)" }}
        />

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari produk hardbox... (contoh: marble, hitam, custom)"
          className="w-full bg-transparent pl-11 pr-10 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
        />

        {/* Clear button */}
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-3 w-6 h-6 flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
