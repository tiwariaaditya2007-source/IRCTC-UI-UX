import {
  CheckCircle2,
  Download,
  Share2,
  CalendarPlus,
  Train,
  Clock,
  ArrowRight,
  MapPin,
  User,
  MessageSquare,
  Home,
} from "lucide-react";
import { useEffect, useState } from "react";

interface Passenger {
  id: number;
  name: string;
  age: string;
  gender: string;
  berth: string;
}

interface ConfirmationProps {
  trainName: string;
  trainNumber: string;
  from: string;
  to: string;
  date: string;
  departure: string;
  arrival: string;
  travelClass: string;
  passengers: Passenger[];
  totalAmount: number;
  onHome: () => void;
}

const seatNumbers = ["S5 34", "S5 35", "S5 36", "S5 37", "S5 38", "S5 39"];

export function Confirmation({
  trainName,
  trainNumber,
  from,
  to,
  date,
  departure,
  arrival,
  travelClass,
  passengers,
  totalAmount,
  onHome,
}: ConfirmationProps) {
  const [visible, setVisible] = useState(false);
  const pnr = "2847" + Math.floor(100000 + Math.random() * 900000).toString();

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {/* Success Animation */}
        <div
          className={`flex flex-col items-center mb-8 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative mb-4">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle2 size={52} className="text-green-500" />
            </div>
            {/* Ripple */}
            <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping opacity-30" />
          </div>
          <h1 className="text-foreground mb-2" style={{ fontSize: "28px", fontWeight: "800" }}>
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground text-center" style={{ fontSize: "15px" }}>
            Your tickets have been booked successfully. Have a great journey!
          </p>
        </div>

        {/* PNR Card */}
        <div
          className={`bg-primary rounded-2xl p-6 mb-5 transition-all duration-700 delay-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-blue-200 mb-1" style={{ fontSize: "13px" }}>
            PNR Number
          </p>
          <p className="text-white font-mono mb-3" style={{ fontSize: "32px", fontWeight: "800", letterSpacing: "0.08em" }}>
            {pnr}
          </p>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors" style={{ fontSize: "13px" }}>
              <Download size={14} /> Download
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors" style={{ fontSize: "13px" }}>
              <Share2 size={14} /> Share
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors" style={{ fontSize: "13px" }}>
              <CalendarPlus size={14} /> Add to Calendar
            </button>
          </div>
        </div>

        {/* Journey Summary */}
        <div
          className={`bg-white rounded-2xl border border-border p-6 mb-4 shadow-sm transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Train size={16} className="text-primary" />
            <span className="font-semibold text-foreground" style={{ fontSize: "15px" }}>
              {trainName} <span className="font-mono text-muted-foreground" style={{ fontSize: "12px" }}>#{trainNumber}</span>
            </span>
            <span className="ml-auto px-2 py-0.5 bg-secondary text-primary rounded-full" style={{ fontSize: "12px" }}>
              {travelClass}
            </span>
          </div>

          <div className="flex items-center gap-4 mb-5">
            <div>
              <div className="font-bold text-foreground" style={{ fontSize: "22px" }}>
                {departure}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "13px" }}>
                <MapPin size={12} />
                {from.split("(")[0].trim()}
              </div>
              <div className="text-muted-foreground" style={{ fontSize: "12px" }}>{date}</div>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <div className="w-full flex items-center gap-1">
                <div className="h-0.5 flex-1 bg-primary/30" />
                <ArrowRight size={14} className="text-primary" />
                <div className="h-0.5 flex-1 bg-primary/30" />
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-foreground" style={{ fontSize: "22px" }}>
                {arrival}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground justify-end" style={{ fontSize: "13px" }}>
                <MapPin size={12} />
                {to.split("(")[0].trim()}
              </div>
            </div>
          </div>

          {/* Passengers */}
          <div className="border-t border-border pt-4">
            <h3 className="text-muted-foreground mb-3" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Passengers
            </h3>
            <div className="space-y-2">
              {passengers.map((p, i) => (
                <div key={p.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-muted-foreground" />
                    <span className="text-foreground" style={{ fontSize: "14px" }}>
                      {p.name || `Passenger ${i + 1}`}
                    </span>
                    <span className="text-muted-foreground" style={{ fontSize: "12px" }}>
                      ({p.age}, {p.gender})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-foreground" style={{ fontSize: "13px" }}>
                      {seatNumbers[i] || "TBD"}
                    </span>
                    <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded-full" style={{ fontSize: "11px" }}>
                      CNF
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Paid */}
          <div className="border-t border-border mt-4 pt-4 flex items-center justify-between">
            <span className="text-muted-foreground" style={{ fontSize: "14px" }}>Amount Paid</span>
            <span className="font-bold text-green-600" style={{ fontSize: "18px" }}>
              ₹{totalAmount.toLocaleString()}
            </span>
          </div>
        </div>

        {/* What's Next */}
        <div
          className={`bg-white rounded-2xl border border-border p-5 mb-6 shadow-sm transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="font-semibold text-foreground mb-3" style={{ fontSize: "14px" }}>
            What's Next?
          </h3>
          <div className="space-y-2">
            {[
              { icon: MessageSquare, text: "Ticket SMS sent to your mobile number" },
              { icon: Clock, text: "Report at station 30 minutes before departure" },
              { icon: Train, text: "Track your train live on the day of journey" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                  <item.icon size={14} className="text-primary" />
                </div>
                <span className="text-foreground" style={{ fontSize: "13px" }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div
          className={`grid grid-cols-2 gap-3 transition-all duration-700 delay-[400ms] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button
            className="py-3.5 border border-primary text-primary rounded-xl hover:bg-secondary transition-colors flex items-center justify-center gap-2"
            style={{ fontSize: "14px" }}
          >
            <Download size={16} />
            Download Ticket
          </button>
          <button
            onClick={onHome}
            className="py-3.5 bg-primary text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            style={{ fontSize: "14px" }}
          >
            <Home size={16} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
