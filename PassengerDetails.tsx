import { User, Phone, Mail, ChevronRight, Plus, Trash2, AlertCircle } from "lucide-react";
import { useState } from "react";

interface Passenger {
  id: number;
  name: string;
  age: string;
  gender: string;
  berth: string;
}

interface PassengerDetailsProps {
  trainName: string;
  from: string;
  to: string;
  date: string;
  travelClass: string;
  onContinue: (passengers: Passenger[], contact: { phone: string; email: string }) => void;
}

const berthOptions = ["Lower", "Middle", "Upper", "Side Lower", "Side Upper", "No Preference"];

const steps = ["Search", "Train Select", "Passengers", "Review", "Payment", "Confirmation"];

export function PassengerDetails({ trainName, from, to, date, travelClass, onContinue }: PassengerDetailsProps) {
  const [passengers, setPassengers] = useState<Passenger[]>([
    { id: 1, name: "", age: "", gender: "Male", berth: "No Preference" },
  ]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addPassenger = () => {
    if (passengers.length >= 6) return;
    setPassengers([...passengers, { id: Date.now(), name: "", age: "", gender: "Male", berth: "No Preference" }]);
  };

  const removePassenger = (id: number) => {
    if (passengers.length === 1) return;
    setPassengers(passengers.filter((p) => p.id !== id));
  };

  const updatePassenger = (id: number, field: keyof Passenger, value: string) => {
    setPassengers(passengers.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    passengers.forEach((p, i) => {
      if (!p.name.trim()) newErrors[`name-${i}`] = "Name is required";
      if (!p.age || isNaN(+p.age) || +p.age < 1 || +p.age > 120)
        newErrors[`age-${i}`] = "Valid age required";
    });
    if (!phone || phone.length !== 10) newErrors.phone = "Valid 10-digit mobile required";
    if (!email || !email.includes("@")) newErrors.email = "Valid email required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validate()) onContinue(passengers, { phone, email });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted z-0" />
            <div
              className="absolute top-4 left-0 h-0.5 bg-primary z-0 transition-all"
              style={{ width: "40%" }}
            />
            {steps.map((step, i) => {
              const isActive = i === 2;
              const isDone = i < 2;
              return (
                <div key={step} className="flex flex-col items-center z-10 relative">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      isDone
                        ? "bg-primary border-primary text-white"
                        : isActive
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-border text-muted-foreground"
                    }`}
                    style={{ fontSize: "12px" }}
                  >
                    {isDone ? "✓" : i + 1}
                  </div>
                  <span
                    className={`mt-1 hidden sm:block ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}
                    style={{ fontSize: "11px" }}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Journey Summary */}
        <div className="bg-secondary rounded-xl p-4 mb-6 flex items-center gap-4 flex-wrap">
          <div>
            <span className="font-semibold text-primary" style={{ fontSize: "15px" }}>
              {from.split("(")[0].trim()}
            </span>
            <ChevronRight size={14} className="inline text-muted-foreground mx-1" />
            <span className="font-semibold text-primary" style={{ fontSize: "15px" }}>
              {to.split("(")[0].trim()}
            </span>
          </div>
          <span className="text-muted-foreground">|</span>
          <span className="text-foreground" style={{ fontSize: "14px" }}>{trainName}</span>
          <span className="text-muted-foreground">|</span>
          <span className="px-2 py-0.5 bg-primary text-white rounded-lg" style={{ fontSize: "12px" }}>
            {travelClass}
          </span>
          <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{date}</span>
        </div>

        {/* Passenger Forms */}
        <div className="space-y-4 mb-6">
          {passengers.map((passenger, index) => (
            <div key={passenger.id} className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                    <User size={16} className="text-primary" />
                  </div>
                  <span className="font-semibold text-foreground" style={{ fontSize: "15px" }}>
                    Passenger {index + 1}
                  </span>
                </div>
                {passengers.length > 1 && (
                  <button
                    onClick={() => removePassenger(passenger.id)}
                    className="p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                    Full Name (as per ID proof)
                  </label>
                  <input
                    type="text"
                    value={passenger.name}
                    onChange={(e) => updatePassenger(passenger.id, "name", e.target.value)}
                    placeholder="e.g. Ramesh Kumar Sharma"
                    className={`w-full px-4 py-3 border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                      errors[`name-${index}`] ? "border-red-400" : "border-border"
                    }`}
                    style={{ fontSize: "14px" }}
                  />
                  {errors[`name-${index}`] && (
                    <p className="flex items-center gap-1 mt-1 text-red-500" style={{ fontSize: "12px" }}>
                      <AlertCircle size={12} /> {errors[`name-${index}`]}
                    </p>
                  )}
                </div>

                {/* Age */}
                <div>
                  <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                    Age
                  </label>
                  <input
                    type="number"
                    value={passenger.age}
                    onChange={(e) => updatePassenger(passenger.id, "age", e.target.value)}
                    placeholder="25"
                    min="1"
                    max="120"
                    className={`w-full px-4 py-3 border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                      errors[`age-${index}`] ? "border-red-400" : "border-border"
                    }`}
                    style={{ fontSize: "14px" }}
                  />
                  {errors[`age-${index}`] && (
                    <p className="flex items-center gap-1 mt-1 text-red-500" style={{ fontSize: "12px" }}>
                      <AlertCircle size={12} /> {errors[`age-${index}`]}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                    Gender
                  </label>
                  <div className="flex gap-2">
                    {["Male", "Female", "Other"].map((g) => (
                      <button
                        key={g}
                        onClick={() => updatePassenger(passenger.id, "gender", g)}
                        className={`flex-1 py-3 rounded-xl border text-center transition-colors ${
                          passenger.gender === g
                            ? "bg-primary text-white border-primary"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                        style={{ fontSize: "13px" }}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Berth Preference */}
                <div className="sm:col-span-2">
                  <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                    Berth Preference
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {berthOptions.map((berth) => (
                      <button
                        key={berth}
                        onClick={() => updatePassenger(passenger.id, "berth", berth)}
                        className={`py-2 px-1 rounded-xl border text-center transition-colors ${
                          passenger.berth === berth
                            ? "bg-secondary border-primary text-primary"
                            : "border-border text-muted-foreground hover:border-primary"
                        }`}
                        style={{ fontSize: "11px" }}
                      >
                        {berth}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Passenger */}
        {passengers.length < 6 && (
          <button
            onClick={addPassenger}
            className="w-full py-3.5 border-2 border-dashed border-border rounded-xl flex items-center justify-center gap-2 text-primary hover:border-primary hover:bg-secondary transition-colors mb-6"
            style={{ fontSize: "14px" }}
          >
            <Plus size={16} />
            Add Passenger ({passengers.length}/6)
          </button>
        )}

        {/* Contact Information */}
        <div className="bg-white rounded-xl border border-border p-5 mb-6">
          <h3 className="font-semibold text-foreground mb-4" style={{ fontSize: "15px" }}>
            Contact Information
          </h3>
          <p className="text-muted-foreground mb-4" style={{ fontSize: "13px" }}>
            Your ticket and booking updates will be sent to this contact.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                Mobile Number
              </label>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="9876543210"
                  className={`w-full pl-9 pr-4 py-3 border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.phone ? "border-red-400" : "border-border"
                  }`}
                  style={{ fontSize: "14px" }}
                />
              </div>
              {errors.phone && (
                <p className="flex items-center gap-1 mt-1 text-red-500" style={{ fontSize: "12px" }}>
                  <AlertCircle size={12} /> {errors.phone}
                </p>
              )}
            </div>
            <div>
              <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className={`w-full pl-9 pr-4 py-3 border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.email ? "border-red-400" : "border-border"
                  }`}
                  style={{ fontSize: "14px" }}
                />
              </div>
              {errors.email && (
                <p className="flex items-center gap-1 mt-1 text-red-500" style={{ fontSize: "12px" }}>
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="w-full py-4 bg-primary text-white rounded-xl hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center gap-2"
          style={{ fontSize: "16px" }}
        >
          Continue to Review
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
