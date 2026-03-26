const FooterSection = () => (
  <footer className="py-12 border-t border-border">
    <div className="container">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-semibold text-foreground">Holiday House Heraklion</p>
          <p className="text-sm text-muted-foreground mt-1">Heraklion, Crete, Greece</p>
        </div>
        <nav className="flex gap-6 text-sm text-muted-foreground">
          {["About", "Gallery", "Amenities", "Reviews", "Location", "Contact"].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="hover:text-primary transition-colors"
            >
              {s}
            </a>
          ))}
        </nav>
      </div>
      <div className="text-center mt-8 pt-8 border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Holiday House Heraklion & Roof Garden. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default FooterSection;
