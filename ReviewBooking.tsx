import { Train, User, ChevronRight, Shield, Info, Edit2, Clock, ArrowRight } from "lucide-react";

interface Passenger {
  id: number;
  name: string;
  age: string;
  gender: string;
  berth: string;
}

interface ReviewBookingProps {
  trainName: string;
  trainNumber: string;
  from: string;
  to: string;
  date: string;
  departure: string;
  arrival: string;
  duration: string;
  travelClass: string;
  passengers: Passenger[];
  farePerPerson: number;
  onProceed: () => void;
  onEdit: () => void;
}

export function ReviewBooking({
  trainName,
  trainNumber,
  from,
  to,
  date,
  departure,
  arrival,
  duration,
  travelClass,
  passengers,
  farePerPerson,
  onProceed,
  onEdit,
}: ReviewBookingProps) {
  const baseFare = farePerPerson * passengers.length;
  const reservationCharge = 40 * passengers.length;
  const superFastCharge = 30 * passengers.length;
  const gst = Math.round(baseFare * 0.05);
  const convenienceFee = 25;
  const total = baseFare + reservationCharge + superFastCharge + gst + convenienceFee;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-foreground mb-1" style={{ fontSize: "24px", fontWeight: "700" }}>
            Review Your Booking
          </h1>
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
            Please verify all details before proceeding to payment
          </p>
        </div>

        {/* Train Summary Card */}
        <div className="bg-white rounded-2xl border border-border p-6 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center">
                <Train size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold text-foreground" style={{ fontSize: "16px" }}>
                  {trainName}
                </div>
                <div className="text-muted-foreground font-mono" style={{ fontSize: "12px" }}>
                  #{trainNumber}
                </div>
              </div>
            </div>
            <span className="px-3 py-1 bg-secondary text-primary rounded-full" style={{ fontSize: "12px" }}>
              {travelClass}
            </span>
          </div>

          <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
            <div>
              <div className="font-bold text-foreground" style={{ fontSize: "24px" }}>
                {departure}
              </div>
              <div className="text-muted-foreground" style={{ fontSize: "13px" }}>
                {from.split("(")[0].trim()}
              </div>
              <div className="text-muted-foreground" style={{ fontSize: "11px" }}>
                {date}
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-muted-foreground flex items-center gap-1" style={{ fontSize: "12px" }}>
                <Clock size={12} /> {duration}
              </span>
              <div className="w-full flex items-center gap-1">
                <div className="h-px flex-1 bg-border" />
                <ArrowRight size={14} className="text-muted-foreground" />
                <div className="h-px flex-1 bg-border" />
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-foreground" style={{ fontSize: "24px" }}>
                {arrival}
              </div>
              <div className="text-muted-foreground" style={{ fontSize: "13px" }}>
                {to.split("(")[0].trim()}
              </div>
            </div>
          </div>
        </div>

        {/* Passenger Details */}
        <div className="bg-white rounded-2xl border border-border p-6 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground" style={{ fontSize: "16px" }}>
              Passenger Details
            </h2>
            <button
              onClick={onEdit}
              className="flex items-center gap-1.5 text-primary hover:text-blue-700"
              style={{ fontSize: "13px" }}
            >
              <Edit2 size={13} /> Edit
            </button>
          </div>

          <div className="space-y-3">
            {passengers.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                  <User size={15} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground" style={{ fontSize: "14px" }}>
                    {p.name || `Passenger ${i + 1}`}
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "12px" }}>
                    Age {p.age} • {p.gender} • {p.berth}
                  </div>
                </div>
                <div className="text-muted-foreground font-mono text-right" style={{ fontSize: "11px" }}>
                  Seat TBD
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fare Breakdown */}
        <div className="bg-white rounded-2xl border border-border p-6 mb-6 shadow-sm">
          <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
            Fare Breakdown
          </h2>

          <div className="space-y-3">
            {[
              { label: `Base Fare (₹${farePerPerson.toLocaleString()} × ${passengers.length})`, amount: baseFare },
              { label: "Reservation Charge", amount: reservationCharge },
              { label: "Superfast Charge", amount: superFastCharge },
              { label: "GST (5%)", amount: gst },
              { label: "Convenience Fee", amount: convenienceFee },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-foreground" style={{ fontSize: "14px" }}>
                    {item.label}
                  </span>
                  {item.label.includes("GST") && (
                    <Info size={13} className="text-muted-foreground cursor-help" />
                  )}
                </div>
                <span className="text-foreground" style={{ fontSize: "14px" }}>
                  ₹{item.amount.toLocaleString()}
                </span>
              </div>
            ))}

            <div className="border-t border-border pt-3 flex items-center justify-between">
              <span className="font-bold text-foreground" style={{ fontSize: "18px" }}>
                Total Amount
              </span>
              <span className="font-bold text-primary" style={{ fontSize: "22px" }}>
                ₹{total.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Refund Note */}
          <div className="mt-4 flex items-start gap-2 p-3 bg-green-50 rounded-xl">
            <Shield size={15} className="text-green-600 shrink-0 mt-0.5" />
            <p className="text-green-700" style={{ fontSize: "12px" }}>
              Partial refund available on cancellation. TDR can be filed up to 30 minutes before departure.
              Refund processed within 5-7 business days.
            </p>
          </div>
        </div>

        {/* Proceed Button */}
        <button
          onClick={onProceed}
          className="w-full py-4 bg-accent text-white rounded-xl hover:bg-orange-600 transition-colors shadow-md flex items-center justify-center gap-2"
          style={{ fontSize: "16px" }}
        >
          Proceed to Payment — ₹{total.toLocaleString()}
          <ChevronRight size={18} />
        </button>

        <p className="text-center text-muted-foreground mt-3" style={{ fontSize: "12px" }}>
          By proceeding, you agree to IRCTC's Terms of Use and Privacy Policy
        </p>
      </div>
    </div>
  );
}
