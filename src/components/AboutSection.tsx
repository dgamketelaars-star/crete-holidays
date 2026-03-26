import bedroomImg from "@/assets/bedroom-wide.jpg";

const AboutSection = () => (
  <section id="about" className="py-20 md:py-28">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">About the Studio</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Your Home in the Heart of Crete
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Welcome to our beautifully renovated studio in Heraklion — a bright, comfortable space designed with modern touches and a warm Mediterranean character. Every detail has been chosen to make your stay effortless and relaxing.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Step outside onto your private roof garden with a plunge pool, sun loungers, and a shaded lounge area — perfect for morning coffee, sunset drinks, or simply soaking up the Cretan sunshine.
          </p>
          <div className="flex gap-8">
            {[
              { num: "2", label: "Guests" },
              { num: "1", label: "Studio" },
              { num: "40m²", label: "Terrace" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <span className="font-display text-2xl md:text-3xl font-semibold text-primary">{s.num}</span>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img
            src={bedroomImg}
            alt="Bright studio bedroom with ocean artwork and teal accents"
            className="rounded-sm w-full h-[400px] md:h-[500px] object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
