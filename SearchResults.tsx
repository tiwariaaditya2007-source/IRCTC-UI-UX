import {
  ArrowRight,
  Clock,
  Filter,
  ChevronDown,
  ChevronUp,
  Star,
  Zap,
  Coffee,
  Wifi,
  ArrowUpDown,
} from "lucide-react";
import { useState } from "react";

interface SearchResultsProps {
  from: string;
  to: string;
  date: string;
  onBook: (train: Train) => void;
}

interface Train {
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

const trains: Train[] = [
  {
    id: "12951",
    name: "Mumbai Rajdhani",
    number: "12951",
    departure: "16:55",
    arrival: "08:35",
    duration: "15h 40m",
    classes: [
      { name: "3A", available: 42, fare: 1875 },
      { name: "2A", available: 18, fare: 2710 },
      { name: "1A", available: 6, fare: 4580 },
    ],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    rating: 4.5,
    amenities: ["wifi", "food", "charging"],
    type: "Rajdhani",
  },
  {
    id: "12953",
    name: "August Kranti Rajdhani",
    number: "12953",
    departure: "17:40",
    arrival: "10:55",
    duration: "17h 15m",
    classes: [
      { name: "SL", available: 126, fare: 705 },
      { name: "3A", available: 64, fare: 1855 },
      { name: "2A", available: 22, fare: 2690 },
    ],
    days: ["Mon", "Wed", "Fri", "Sun"],
    rating: 4.2,
    amenities: ["food", "charging"],
    type: "Rajdhani",
  },
  {
    id: "22221",
    name: "CSMT Rajdhani",
    number: "22221",
    departure: "06:30",
    arrival: "23:00",
    duration: "16h 30m",
    classes: [
      { name: "SL", available: 0, fare: 680 },
      { name: "3A", available: 11, fare: 1790 },
      { name: "2A", available: 38, fare: 2640 },
      { name: "1A", available: 9, fare: 4450 },
    ],
    days: ["Mon", "Tue", "Thu", "Sat"],
    rating: 4.6,
    amenities: ["wifi", "food", "charging"],
    type: "Superfast",
  },
  {
    id: "19019",
    name: "Saurashtra Express",
    number: "19019",
    departure: "09:00",
    arrival: "06:15",
    duration: "21h 15m",
    classes: [
      { name: "SL", available: 248, fare: 545 },
      { name: "3A", available: 85, fare: 1420 },
    ],
    days: ["Tue", "Thu", "Sat"],
    rating: 3.8,
    amenities: ["food"],
    type: "Express",
  },
];

const amenityIcon: Record<string, JSX.Element> = {
  wifi: <Wifi size={12} />,
  food: <Coffee size={12} />,
  charging: <Zap size={12} />,
};

export function SearchResults({ from, to, date, onBook }: SearchResultsProps) {
  const [sortBy, setSortBy] = useState<"cheapest" | "fastest" | "earliest">("earliest");
  const [selectedClass, setSelectedClass] = useState("All");
  const [expandedTrain, setExpandedTrain] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const sorted = [...trains].sort((a, b) => {
    if (sortBy === "cheapest") return a.classes[0].fare - b.classes[0].fare;
    if (sortBy === "fastest") {
      const toMins = (d: string) => {
        const [h, m] = d.replace("h ", ":").replace("m", "").split(":").map(Number);
        return h * 60 + m;
      };
      return toMins(a.duration) - toMins(b.duration);
    }
    return a.departure.localeCompare(b.departure);
  });

  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Search Bar */}
      <div className="bg-white border-b border-border sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2">
              <span className="font-semibold text-primary" style={{ fontSize: "14px" }}>
                {from.split("(")[0].trim()}
              </span>
              <ArrowRight size={14} className="text-muted-foreground" />
              <span className="font-semibold text-primary" style={{ fontSize: "14px" }}>
                {to.split("(")[0].trim()}
              </span>
            </div>
            <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{formattedDate}</span>
            <span className="text-muted-foreground" style={{ fontSize: "13px" }}>•</span>
            <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{trains.length} trains found</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <div className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-60 shrink-0`}>
            <div className="bg-white rounded-xl border border-border p-5 sticky top-36">
              <h3 className="font-semibold text-foreground mb-4" style={{ fontSize: "15px" }}>Filters</h3>

              <div className="mb-5">
                <h4 className="text-muted-foreground mb-2" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Travel Class
                </h4>
                {["All", "SL", "3A", "2A", "1A", "CC"].map((cls) => (
                  <label key={cls} className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="class"
                      value={cls}
                      checked={selectedClass === cls}
                      onChange={() => setSelectedClass(cls)}
                      className="accent-primary"
                    />
                    <span className="text-foreground" style={{ fontSize: "14px" }}>{cls}</span>
                  </label>
                ))}
              </div>

              <div className="mb-5">
                <h4 className="text-muted-foreground mb-2" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Train Type
                </h4>
                {["Rajdhani", "Shatabdi", "Superfast", "Express"].map((type) => (
                  <label key={type} className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-primary rounded" />
                    <span className="text-foreground" style={{ fontSize: "14px" }}>{type}</span>
                  </label>
                ))}
              </div>

              <div>
                <h4 className="text-muted-foreground mb-2" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Departure Time
                </h4>
                {[
                  { label: "Early Morning", time: "00:00 – 06:00" },
                  { label: "Morning", time: "06:00 – 12:00" },
                  { label: "Afternoon", time: "12:00 – 18:00" },
                  { label: "Night", time: "18:00 – 24:00" },
                ].map((slot) => (
                  <label key={slot.label} className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-primary rounded" />
                    <div>
                      <div className="text-foreground" style={{ fontSize: "13px" }}>{slot.label}</div>
                      <div className="text-muted-foreground" style={{ fontSize: "11px" }}>{slot.time}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-foreground hover:bg-muted"
                  style={{ fontSize: "13px" }}
                >
                  <Filter size={14} /> Filters
                </button>
                <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Sort by:</span>
                {(["earliest", "cheapest", "fastest"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSortBy(s)}
                    className={`px-3 py-1.5 rounded-lg border capitalize transition-colors ${
                      sortBy === s
                        ? "bg-primary text-white border-primary"
                        : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                    }`}
                    style={{ fontSize: "13px" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground" style={{ fontSize: "13px" }}>
                <ArrowUpDown size={14} />
                {sorted.length} results
              </div>
            </div>

            {/* Train Cards */}
            <div className="space-y-3">
              {sorted.map((train) => {
                const isExpanded = expandedTrain === train.id;
                return (
                  <div
                    key={train.id}
                    className="bg-white rounded-xl border border-border hover:border-primary hover:shadow-md transition-all overflow-hidden"
                  >
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        {/* Train Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span className="font-semibold text-foreground" style={{ fontSize: "16px" }}>
                              {train.name}
                            </span>
                            <span className="text-muted-foreground font-mono" style={{ fontSize: "12px" }}>
                              #{train.number}
                            </span>
                            <span className="px-2 py-0.5 bg-secondary text-primary rounded-full" style={{ fontSize: "11px" }}>
                              {train.type}
                            </span>
                            {train.amenities.map((a) => (
                              <span
                                key={a}
                                className="flex items-center gap-0.5 px-1.5 py-0.5 bg-muted text-muted-foreground rounded"
                                style={{ fontSize: "11px" }}
                              >
                                {amenityIcon[a]}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-4">
                            <div>
                              <div className="font-bold text-foreground" style={{ fontSize: "22px" }}>
                                {train.departure}
                              </div>
                              <div className="text-muted-foreground" style={{ fontSize: "12px" }}>
                                {from.split("(")[0].trim()}
                              </div>
                            </div>
                            <div className="flex-1 flex flex-col items-center gap-1">
                              <span className="text-muted-foreground" style={{ fontSize: "12px" }}>
                                {train.duration}
                              </span>
                              <div className="w-full flex items-center gap-1">
                                <div className="h-px flex-1 bg-border" />
                                <Clock size={12} className="text-muted-foreground" />
                                <div className="h-px flex-1 bg-border" />
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-foreground" style={{ fontSize: "22px" }}>
                                {train.arrival}
                              </div>
                              <div className="text-muted-foreground" style={{ fontSize: "12px" }}>
                                {to.split("(")[0].trim()}
                              </div>
                            </div>
                          </div>

                          {/* Running Days */}
                          <div className="flex gap-1 mt-2">
                            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                              <span
                                key={d}
                                className={`px-1 py-0.5 rounded text-center ${
                                  train.days.includes(d)
                                    ? "bg-green-50 text-green-700"
                                    : "bg-muted text-muted-foreground"
                                }`}
                                style={{ fontSize: "10px", minWidth: "28px" }}
                              >
                                {d.slice(0, 1)}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Availability & Book */}
                        <div className="shrink-0 text-right">
                          <div className="flex items-center gap-1 justify-end mb-2">
                            <Star size={13} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-foreground font-medium" style={{ fontSize: "13px" }}>
                              {train.rating}
                            </span>
                          </div>
                          {train.classes.slice(0, 1).map((cls) => (
                            <div key={cls.name}>
                              <div className="font-bold text-primary" style={{ fontSize: "20px" }}>
                                ₹{cls.fare.toLocaleString()}
                              </div>
                              <div
                                className={`${cls.available > 0 ? "text-green-600" : "text-red-500"}`}
                                style={{ fontSize: "12px" }}
                              >
                                {cls.available > 0 ? `${cls.available} seats left` : "Waitlist"}
                              </div>
                            </div>
                          ))}
                          <button
                            onClick={() => onBook(train)}
                            className="mt-2 px-5 py-2.5 bg-accent text-white rounded-xl hover:bg-orange-600 transition-colors shadow-sm"
                            style={{ fontSize: "14px" }}
                          >
                            Book Now
                          </button>
                        </div>
                      </div>

                      {/* Expand for class availability */}
                      <button
                        onClick={() => setExpandedTrain(isExpanded ? null : train.id)}
                        className="mt-3 flex items-center gap-1 text-primary hover:text-blue-700"
                        style={{ fontSize: "13px" }}
                      >
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        {isExpanded ? "Hide" : "Show"} all classes
                      </button>
                    </div>

                    {/* Expanded class table */}
                    {isExpanded && (
                      <div className="border-t border-border bg-muted/40 px-5 py-4">
                        <div className="grid grid-cols-3 gap-3">
                          {train.classes.map((cls) => (
                            <div
                              key={cls.name}
                              className={`bg-white rounded-xl p-3 border ${cls.available > 0 ? "border-border hover:border-primary cursor-pointer" : "border-border opacity-60"} transition-all`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-foreground" style={{ fontSize: "14px" }}>
                                  {cls.name}
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 rounded-full ${cls.available > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
                                  style={{ fontSize: "11px" }}
                                >
                                  {cls.available > 0 ? `AVL ${cls.available}` : "WL"}
                                </span>
                              </div>
                              <div className="font-bold text-primary" style={{ fontSize: "16px" }}>
                                ₹{cls.fare.toLocaleString()}
                              </div>
                              {cls.available > 0 && (
                                <button
                                  onClick={() => onBook(train)}
                                  className="mt-2 w-full py-1.5 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
                                  style={{ fontSize: "12px" }}
                                >
                                  Book
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
