import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Homepage } from "./components/Homepage";
import { SearchResults } from "./components/SearchResults";
import { PassengerDetails } from "./components/PassengerDetails";
import { ReviewBooking } from "./components/ReviewBooking";
import { Payment } from "./components/Payment";
import { Confirmation } from "./components/Confirmation";

// MARKER-MAKE-KIT-INVOKED

type Screen = "home" | "results" | "passengers" | "review" | "payment" | "confirmation";

interface Passenger {
  id: number;
  name: string;
  age: string;
  gender: string;
  berth: string;
}

interface SelectedTrain {
  id: string;
  name: string;
  number: string;
  departure: string;
  arrival: string;
  duration: string;
  classes: { name: string; available: number; fare: number }[];
  days: string[];
  rating: number;
  amenities: string[];
  type: string;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [searchData, setSearchData] = useState({
    from: "New Delhi (NDLS)",
    to: "Mumbai Central (BCT)",
    date: "2025-06-15",
    travelClass: "3A",
  });
  const [selectedTrain, setSelectedTrain] = useState<SelectedTrain | null>(null);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [contact, setContact] = useState({ phone: "", email: "" });
  const [totalAmount, setTotalAmount] = useState(0);

  const handleSearch = (data: typeof searchData) => {
    setSearchData(data);
    setScreen("results");
  };

  const handleBook = (train: SelectedTrain) => {
    setSelectedTrain(train);
    setScreen("passengers");
  };

  const handlePassengerContinue = (p: Passenger[], c: { phone: string; email: string }) => {
    setPassengers(p);
    setContact(c);
    const farePerPerson = selectedTrain?.classes[0]?.fare ?? 1875;
    const base = farePerPerson * p.length;
    const total = base + 40 * p.length + 30 * p.length + Math.round(base * 0.05) + 25;
    setTotalAmount(total);
    setScreen("review");
  };

  const noNavScreens: Screen[] = ["confirmation"];
  const showNav = !noNavScreens.includes(screen);

  return (
    <div className="min-h-screen bg-background">
      {showNav && (
        <Navbar
          onNavigate={(s) => {
            if (s === "home") setScreen("home");
          }}
          currentScreen={screen === "home" ? "home" : screen === "results" ? "home" : ""}
        />
      )}

      {screen === "home" && <Homepage onSearch={handleSearch} />}

      {screen === "results" && (
        <SearchResults
          from={searchData.from}
          to={searchData.to}
          date={searchData.date}
          onBook={handleBook}
        />
      )}

      {screen === "passengers" && selectedTrain && (
        <PassengerDetails
          trainName={selectedTrain.name}
          from={searchData.from}
          to={searchData.to}
          date={searchData.date}
          travelClass={searchData.travelClass}
          onContinue={handlePassengerContinue}
        />
      )}

      {screen === "review" && selectedTrain && (
        <ReviewBooking
          trainName={selectedTrain.name}
          trainNumber={selectedTrain.number}
          from={searchData.from}
          to={searchData.to}
          date={searchData.date}
          departure={selectedTrain.departure}
          arrival={selectedTrain.arrival}
          duration={selectedTrain.duration}
          travelClass={searchData.travelClass}
          passengers={passengers}
          farePerPerson={selectedTrain.classes[0]?.fare ?? 1875}
          onProceed={() => setScreen("payment")}
          onEdit={() => setScreen("passengers")}
        />
      )}

      {screen === "payment" && (
        <Payment totalAmount={totalAmount} onSuccess={() => setScreen("confirmation")} />
      )}

      {screen === "confirmation" && selectedTrain && (
        <Confirmation
          trainName={selectedTrain.name}
          trainNumber={selectedTrain.number}
          from={searchData.from}
          to={searchData.to}
          date={searchData.date}
          departure={selectedTrain.departure}
          arrival={selectedTrain.arrival}
          travelClass={searchData.travelClass}
          passengers={passengers}
          totalAmount={totalAmount}
          onHome={() => setScreen("home")}
        />
      )}
    </div>
  );
}
