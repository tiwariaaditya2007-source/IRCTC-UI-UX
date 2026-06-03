import {
  ArrowRightLeft,
  Calendar,
  Search,
  Ticket,
  Train,
  Info,
  XCircle,
  ChevronRight,
  MapPin,
  Clock,
  TrendingUp,
  Shield,
  Headphones,
  Zap,
} from "lucide-react";
import { useState } from "react";

interface HomepageProps {
  onSearch: (data: { from: string; to: string; date: string; travelClass: string }) => void;
}

const popularRoutes = [
  { from: "New Delhi", to: "Mumbai Central", duration: "16h 35m", price: "₹1,245" },
  { from: "Chennai Central", to: "Bangalore City", duration: "5h 20m", price: "₹680" },
  { from: "Kolkata", to: "New Delhi", duration: "17h 10m", price: "₹1,380" },
  { from: "Mumbai", to: "Pune", duration: "3h 30m", price: "₹420" },
];

const quickActions = [
  { icon: Ticket, label: "Book Ticket", desc: "Reserve your seat", color: "bg-blue-50 text-primary", screen: "search" },
  { icon: Info, label: "PNR Status", desc: "Check booking status", color: "bg-green-50 text-green-600", screen: "pnr" },
  { icon: Train, label: "Live Status", desc: "Track your train", color: "bg-orange-50 text-orange-600", screen: "live" },
  { icon: XCircle, label: "Cancel Ticket", desc: "Cancel & get refund", color: "bg-red-50 text-red-600", screen: "cancel" },
];

const recentJourneys = [
  { from: "NDLS", to: "BCT", trainName: "Rajdhani Express", date: "May 15, 2025", pnr: "2847561930" },
  { from: "MAS", to: "SBC", trainName: "Shatabdi Express", date: "Apr 28, 2025", pnr: "7261048392" },
];

const travelClasses = ["SL", "3A", "2A", "1A", "CC", "2S"];

export function Homepage({ onSearch }: HomepageProps) {
  const [from, setFrom] = useState("New Delhi (NDLS)");
  const [to, setTo] = useState("Mumbai Central (BCT)");
  const [date, setDate] = useState("2025-06-15");
  const [travelClass, setTravelClass] = useState("3A");

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = () => {
    onSearch({ from, to, date, travelClass });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div
        className="relative bg-primary"
        style={{
          background: "linear-gradient(135deg, #003A99 0%, #0055CC 50%, #1E40AF 100%)",
          minHeight: "420px",
        }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-10 -left-10 w-64 h-64 rounded-full border-4 border-white" />
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full border-4 border-white" />
          <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full border-4 border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24">
          <div className="text-center mb-8">
            <p className="text-blue-200 mb-2 tracking-widest uppercase" style={{ fontSize: "12px" }}>
              India's Largest Rail Network
            </p>
            <h1 className="text-white mb-3" style={{ fontSize: "36px", fontWeight: "700", lineHeight: "1.2" }}>
              Book Train Tickets
            </h1>
            <p className="text-blue-100" style={{ fontSize: "16px" }}>
              Fast, secure, and easy booking for 14,000+ trains across India
            </p>
          </div>
        </div>
      </div>

      {/* Search Widget — overlaps hero */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-border">
          <div className="flex items-center gap-2 mb-5">
            <button className="px-4 py-1.5 bg-primary text-white rounded-full text-sm font-medium">
              One Way
            </button>
            <button className="px-4 py-1.5 text-muted-foreground hover:bg-muted rounded-full text-sm">
              Round Trip
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_1fr_auto] gap-3 items-end">
            {/* From */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground" style={{ fontSize: "12px" }}>From</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  style={{ fontSize: "14px" }}
                  placeholder="Origin station"
                />
              </div>
            </div>

            {/* Swap */}
            <button
              onClick={handleSwap}
              className="p-2.5 rounded-xl border border-border hover:bg-secondary hover:border-primary transition-colors text-muted-foreground hover:text-primary self-end mb-0.5"
            >
              <ArrowRightLeft size={16} />
            </button>

            {/* To */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground" style={{ fontSize: "12px" }}>To</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  style={{ fontSize: "14px" }}
                  placeholder="Destination station"
                />
              </div>
            </div>

            {/* Date */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground" style={{ fontSize: "12px" }}>Travel Date</label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  style={{ fontSize: "14px" }}
                />
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-blue-700 transition-colors shadow-md self-end"
              style={{ fontSize: "15px" }}
            >
              <Search size={16} />
              Search
            </button>
          </div>

          {/* Class Selection */}
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Class:</span>
            {travelClasses.map((cls) => (
              <button
                key={cls}
                onClick={() => setTravelClass(cls)}
                className={`px-3 py-1 rounded-lg border text-sm transition-colors ${
                  travelClass === cls
                    ? "bg-primary text-white border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className="group bg-white rounded-xl p-5 border border-border hover:border-primary hover:shadow-md transition-all text-left"
            >
              <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center mb-3`}>
                <action.icon size={22} />
              </div>
              <div className="font-medium text-foreground" style={{ fontSize: "15px" }}>{action.label}</div>
              <div className="text-muted-foreground" style={{ fontSize: "12px" }}>{action.desc}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Popular Routes */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-foreground" style={{ fontSize: "20px", fontWeight: "600" }}>
                Popular Routes
              </h2>
              <button className="flex items-center gap-1 text-primary" style={{ fontSize: "14px" }}>
                View all <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {popularRoutes.map((route, i) => (
                <button
                  key={i}
                  onClick={handleSearch}
                  className="group bg-white rounded-xl p-4 border border-border hover:border-primary hover:shadow-md transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground" style={{ fontSize: "15px" }}>{route.from}</span>
                      <ChevronRight size={14} className="text-muted-foreground" />
                      <span className="font-semibold text-foreground" style={{ fontSize: "15px" }}>{route.to}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "13px" }}>
                      <Clock size={13} />
                      {route.duration}
                    </div>
                    <span className="font-semibold text-primary" style={{ fontSize: "15px" }}>{route.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Journeys */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-foreground" style={{ fontSize: "20px", fontWeight: "600" }}>
                Recent Journeys
              </h2>
            </div>
            <div className="space-y-3">
              {recentJourneys.map((j, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-border">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-foreground" style={{ fontSize: "14px" }}>
                      {j.from} → {j.to}
                    </span>
                    <button className="text-primary hover:text-blue-700" style={{ fontSize: "12px" }}>
                      Rebook
                    </button>
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "13px" }}>{j.trainName}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{j.date}</span>
                    <span className="font-mono text-muted-foreground" style={{ fontSize: "11px" }}>
                      PNR: {j.pnr}
                    </span>
                  </div>
                </div>
              ))}
              <button className="w-full py-3 border border-dashed border-border rounded-xl text-muted-foreground hover:border-primary hover:text-primary transition-colors" style={{ fontSize: "14px" }}>
                + Book a new journey
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Shield, title: "100% Secure", desc: "Bank-level encryption" },
            { icon: Zap, title: "Instant Booking", desc: "Confirm in 60 seconds" },
            { icon: TrendingUp, title: "Best Prices", desc: "No hidden charges" },
            { icon: Headphones, title: "24/7 Support", desc: "Always here to help" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold text-foreground" style={{ fontSize: "14px" }}>{item.title}</div>
                <div className="text-muted-foreground" style={{ fontSize: "12px" }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {[
              {
                title: "Booking",
                links: ["Book Ticket", "Cancel Ticket", "PNR Status", "Refund Status"],
              },
              {
                title: "Information",
                links: ["Train Schedule", "Station List", "Fare Enquiry", "Seat Map"],
              },
              {
                title: "Support",
                links: ["Help Center", "Contact Us", "Complaint", "Feedback"],
              },
              {
                title: "Company",
                links: ["About IRCTC", "Press", "Careers", "Privacy Policy"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-foreground mb-3" style={{ fontSize: "14px" }}>{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: "13px" }}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Train size={14} className="text-white" />
              </div>
              <span className="text-muted-foreground" style={{ fontSize: "13px" }}>
                © 2025 Indian Railway Catering and Tourism Corporation Ltd.
              </span>
            </div>
            <span className="text-muted-foreground" style={{ fontSize: "13px" }}>
              Ministry of Railways, Government of India
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
