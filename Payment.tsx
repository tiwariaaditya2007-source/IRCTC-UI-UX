import {
  Shield,
  Lock,
  ChevronRight,
  Smartphone,
  CreditCard,
  Building2,
  Wallet,
  QrCode,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

interface PaymentProps {
  totalAmount: number;
  onSuccess: () => void;
}

type PaymentMethod = "upi" | "card" | "netbanking" | "wallet" | "qr";

const wallets = ["Paytm", "PhonePe", "Amazon Pay", "Mobikwik", "Freecharge"];
const banks = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Bank", "Punjab National Bank", "Bank of Baroda"];

export function Payment({ totalAmount, onSuccess }: PaymentProps) {
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [processing, setProcessing] = useState(false);
  const [showMoreBanks, setShowMoreBanks] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onSuccess();
    }, 2200);
  };

  const formatCardNumber = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 4);
    if (clean.length >= 3) return clean.slice(0, 2) + "/" + clean.slice(2);
    return clean;
  };

  const paymentMethods = [
    { id: "upi" as const, label: "UPI", icon: Smartphone, desc: "PhonePe, GPay, Paytm UPI" },
    { id: "card" as const, label: "Card", icon: CreditCard, desc: "Debit / Credit Card" },
    { id: "netbanking" as const, label: "Net Banking", icon: Building2, desc: "All major banks" },
    { id: "wallet" as const, label: "Wallet", icon: Wallet, desc: "Paytm, Amazon Pay" },
    { id: "qr" as const, label: "QR Code", icon: QrCode, desc: "Scan & Pay" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
            <Lock size={18} className="text-primary" />
          </div>
          <div>
            <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: "700" }}>
              Secure Payment
            </h1>
            <p className="text-muted-foreground flex items-center gap-1" style={{ fontSize: "13px" }}>
              <Shield size={12} className="text-green-600" />
              256-bit SSL encrypted transaction
            </p>
          </div>
        </div>

        {/* Amount Banner */}
        <div className="bg-primary rounded-2xl p-5 mb-6 flex items-center justify-between">
          <div>
            <p className="text-blue-200 mb-1" style={{ fontSize: "13px" }}>Amount to Pay</p>
            <p className="text-white" style={{ fontSize: "32px", fontWeight: "800" }}>
              ₹{totalAmount.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-200" style={{ fontSize: "12px" }}>Booking expires in</p>
            <p className="text-white font-mono" style={{ fontSize: "18px", fontWeight: "700" }}>
              09:58
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5">
          {/* Method Selector */}
          <div className="bg-white rounded-2xl border border-border p-3 h-fit">
            {paymentMethods.map((pm) => (
              <button
                key={pm.id}
                onClick={() => setMethod(pm.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl mb-1 text-left transition-colors ${
                  method === pm.id ? "bg-secondary border border-primary" : "hover:bg-muted"
                }`}
              >
                <pm.icon
                  size={18}
                  className={method === pm.id ? "text-primary" : "text-muted-foreground"}
                />
                <div>
                  <div
                    className={`font-medium ${method === pm.id ? "text-primary" : "text-foreground"}`}
                    style={{ fontSize: "14px" }}
                  >
                    {pm.label}
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "11px" }}>
                    {pm.desc}
                  </div>
                </div>
                {method === pm.id && (
                  <CheckCircle2 size={15} className="text-primary ml-auto shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Method Form */}
          <div className="bg-white rounded-2xl border border-border p-6">
            {/* UPI */}
            {method === "upi" && (
              <div>
                <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
                  Pay via UPI
                </h2>
                <div className="flex gap-3 mb-4 flex-wrap">
                  {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                    <button
                      key={app}
                      className={`px-4 py-2 border rounded-xl transition-colors ${
                        app === "GPay" ? "border-primary bg-secondary text-primary" : "border-border text-muted-foreground hover:border-primary"
                      }`}
                      style={{ fontSize: "13px" }}
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                    Enter UPI ID
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="flex-1 px-4 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                      style={{ fontSize: "14px" }}
                    />
                    <button className="px-4 py-3 border border-primary text-primary rounded-xl hover:bg-secondary transition-colors" style={{ fontSize: "14px" }}>
                      Verify
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Card */}
            {method === "card" && (
              <div>
                <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
                  Debit / Credit Card
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                      style={{ fontSize: "14px" }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        placeholder="06/27"
                        className="w-full px-4 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                        CVV
                      </label>
                      <input
                        type="password"
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, "").slice(0, 3))}
                        placeholder="•••"
                        className="w-full px-4 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1" style={{ fontSize: "13px" }}>
                      Name on Card
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="RAMESH K SHARMA"
                      className="w-full px-4 py-3 border border-border rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary uppercase"
                      style={{ fontSize: "14px" }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Net Banking */}
            {method === "netbanking" && (
              <div>
                <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
                  Net Banking
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {(showMoreBanks ? banks : banks.slice(0, 4)).map((bank) => (
                    <button
                      key={bank}
                      onClick={() => setSelectedBank(bank)}
                      className={`px-3 py-3 border rounded-xl text-left transition-colors ${
                        selectedBank === bank
                          ? "border-primary bg-secondary text-primary"
                          : "border-border text-foreground hover:border-primary"
                      }`}
                      style={{ fontSize: "13px" }}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowMoreBanks(!showMoreBanks)}
                  className="mt-2 flex items-center gap-1 text-primary"
                  style={{ fontSize: "13px" }}
                >
                  {showMoreBanks ? <><ChevronUp size={14} /> Show less</> : <><ChevronDown size={14} /> Show more banks</>}
                </button>
              </div>
            )}

            {/* Wallet */}
            {method === "wallet" && (
              <div>
                <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
                  Mobile Wallets
                </h2>
                <div className="space-y-2">
                  {wallets.map((wallet) => (
                    <button
                      key={wallet}
                      onClick={() => setSelectedWallet(wallet)}
                      className={`w-full flex items-center justify-between px-4 py-3 border rounded-xl transition-colors ${
                        selectedWallet === wallet
                          ? "border-primary bg-secondary text-primary"
                          : "border-border text-foreground hover:border-primary"
                      }`}
                    >
                      <span style={{ fontSize: "14px" }}>{wallet}</span>
                      {selectedWallet === wallet && <CheckCircle2 size={16} className="text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QR */}
            {method === "qr" && (
              <div className="flex flex-col items-center">
                <h2 className="font-semibold text-foreground mb-4" style={{ fontSize: "16px" }}>
                  Scan QR to Pay
                </h2>
                <div className="w-48 h-48 bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed border-border mb-4">
                  <QrCode size={80} className="text-muted-foreground" />
                </div>
                <p className="text-muted-foreground text-center" style={{ fontSize: "13px" }}>
                  Open any UPI app and scan the QR code to pay ₹{totalAmount.toLocaleString()}
                </p>
                <p className="text-muted-foreground text-center mt-2" style={{ fontSize: "12px" }}>
                  QR expires in <span className="font-mono text-foreground">09:58</span>
                </p>
              </div>
            )}

            {/* Pay Button */}
            {method !== "qr" && (
              <button
                onClick={handlePay}
                disabled={processing}
                className="w-full mt-6 py-4 bg-accent text-white rounded-xl hover:bg-orange-600 disabled:opacity-70 disabled:cursor-not-allowed transition-colors shadow-md flex items-center justify-center gap-2"
                style={{ fontSize: "16px" }}
              >
                {processing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    Pay ₹{totalAmount.toLocaleString()} Securely
                    <ChevronRight size={16} />
                  </>
                )}
              </button>
            )}

            <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
              {["RuPay", "Visa", "Mastercard", "UPI"].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-1 border border-border rounded text-muted-foreground"
                  style={{ fontSize: "11px" }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
