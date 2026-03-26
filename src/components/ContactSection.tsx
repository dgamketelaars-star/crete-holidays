import { useState } from "react";
import { Send } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary">
      <div className="container max-w-2xl">
        <div className="text-center mb-12">
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">Get in Touch</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Book Your Stay
          </h2>
          <p className="text-muted-foreground">
            Have questions or ready to reserve? Send us a message and we'll get back to you within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-card border border-border rounded-sm p-12 text-center">
            <p className="font-display text-2xl font-semibold text-foreground mb-2">Thank You!</p>
            <p className="text-muted-foreground">We've received your inquiry and will respond shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-sm p-8 md:p-10 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-border bg-background rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  className="w-full border border-border bg-background rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Check-in</label>
                <input
                  type="date"
                  required
                  className="w-full border border-border bg-background rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Check-out</label>
                <input
                  type="date"
                  required
                  className="w-full border border-border bg-background rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Message</label>
              <textarea
                rows={4}
                className="w-full border border-border bg-background rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-sm text-sm font-medium tracking-wide uppercase hover:bg-ocean-dark transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Inquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
