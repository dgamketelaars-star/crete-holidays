import { Wifi, Wind, CookingPot, Tv, Car, Droplets, Sun, ShowerHead } from "lucide-react";

const amenities = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: CookingPot, label: "Fully Equipped Kitchen" },
  { icon: Tv, label: "Smart TV" },
  { icon: Car, label: "Free Parking" },
  { icon: Droplets, label: "Plunge Pool" },
  { icon: Sun, label: "Sun Loungers" },
  { icon: ShowerHead, label: "Modern Bathroom" },
];

const AmenitiesSection = () => (
  <section id="amenities" className="py-20 md:py-28">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">Amenities</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
          Everything You Need
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto">
        {amenities.map((a) => (
          <div key={a.label} className="flex flex-col items-center text-center gap-3 p-6 rounded-sm bg-card border border-border hover:border-primary/30 transition-colors">
            <a.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
            <span className="text-sm font-medium text-foreground">{a.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AmenitiesSection;
