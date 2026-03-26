import { MapPin } from "lucide-react";

const highlights = [
  { name: "Knossos Palace", distance: "10 min drive" },
  { name: "Heraklion Old Town", distance: "5 min walk" },
  { name: "Koules Fortress & Port", distance: "10 min walk" },
  { name: "Cretaquarium", distance: "15 min drive" },
  { name: "Ammoudara Beach", distance: "10 min drive" },
  { name: "Heraklion Airport", distance: "15 min drive" },
];

const LocationSection = () => (
  <section id="location" className="py-20 md:py-28">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">Location</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Perfectly Placed in Heraklion
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Nestled in a quiet neighbourhood yet just minutes from Heraklion's vibrant centre, the studio offers the perfect balance of tranquillity and convenience. Explore ancient history, lively tavernas, and beautiful beaches — all within easy reach.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div key={h.name} className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium text-foreground">{h.name}</p>
                  <p className="text-xs text-muted-foreground">{h.distance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-sm overflow-hidden h-[350px] md:h-[450px]">
          <iframe
            title="Holiday House Heraklion location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12800!2d25.1345!3d35.3387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x149a5a0384b6c8af%3A0x4f7d1c1e1b1c1c1c!2sHeraklion%2C%20Greece!5e0!3m2!1sen!2s!4v1690000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

export default LocationSection;
