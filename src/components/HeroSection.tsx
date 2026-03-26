import heroImg from "@/assets/pool-terrace.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-end">
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Holiday House Heraklion — rooftop pool and terrace with blue sky"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
    </div>
    <div className="relative z-10 container pb-16 md:pb-24 text-primary-foreground">
      <p className="font-body text-sm md:text-base tracking-[0.25em] uppercase mb-3 opacity-90">
        Heraklion, Crete
      </p>
      <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-4">
        Holiday House
        <br />
        <span className="italic font-medium">&amp; Roof Garden</span>
      </h1>
      <p className="font-body text-base md:text-lg max-w-lg opacity-90 mb-8 font-light">
        A sun‑drenched studio retreat with a private rooftop terrace, pool, and stunning Cretan views — steps from the heart of Heraklion.
      </p>
      <a
        href="#contact"
        className="inline-block bg-primary text-primary-foreground px-8 py-3.5 rounded-sm text-sm font-medium tracking-wide uppercase hover:bg-ocean-dark transition-colors"
      >
        Book Your Stay
      </a>
    </div>
  </section>
);

export default HeroSection;
