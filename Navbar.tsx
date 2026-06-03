import { Train, Bell, User, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onNavigate: (screen: string) => void;
  currentScreen: string;
}

export function Navbar({ onNavigate, currentScreen }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-md group-hover:bg-blue-700 transition-colors">
              <Train size={20} className="text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-primary font-bold tracking-tight" style={{ fontSize: "16px" }}>
                IRCTC
              </span>
              <span className="text-muted-foreground" style={{ fontSize: "10px", lineHeight: "1" }}>
                Indian Railway
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: "Book Ticket", screen: "home" },
              { label: "My Bookings", screen: "bookings" },
              { label: "PNR Status", screen: "pnr" },
              { label: "Train Status", screen: "train-status" },
            ].map((item) => (
              <button
                key={item.screen}
                onClick={() => onNavigate(item.screen)}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  currentScreen === item.screen
                    ? "bg-secondary text-primary"
                    : "text-foreground hover:bg-muted"
                }`}
                style={{ fontSize: "14px" }}
              >
                {item.label}
              </button>
            ))}
            <button className="flex items-center gap-1 px-3 py-2 text-foreground hover:bg-muted rounded-lg transition-colors" style={{ fontSize: "14px" }}>
              More <ChevronDown size={14} />
            </button>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2 pl-3 pr-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition-colors"
              style={{ fontSize: "14px" }}
            >
              <User size={16} />
              Login / Register
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-3 space-y-1">
          {["Book Ticket", "My Bookings", "PNR Status", "Train Status"].map((item) => (
            <button key={item} className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-foreground" style={{ fontSize: "15px" }}>
              {item}
            </button>
          ))}
          <div className="pt-2 border-t border-border">
            <button className="w-full bg-primary text-white px-3 py-2 rounded-lg" style={{ fontSize: "15px" }}>
              Login / Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
