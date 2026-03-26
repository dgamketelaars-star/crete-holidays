import { Star } from "lucide-react";

const reviews = [
  {
    text: "Absolutely loved our stay! The rooftop terrace is a dream — we spent every evening up there watching the sunset. The studio was spotless and beautifully decorated.",
    author: "Maria & James",
    from: "London, UK",
  },
  {
    text: "Perfect location, walking distance to everything. The hosts thought of every detail. The pool was a wonderful bonus after a day of exploring Knossos!",
    author: "Sophie",
    from: "Berlin, Germany",
  },
  {
    text: "One of the best Airbnb stays we've ever had. The kitchen had everything we needed, and the terrace lounge area felt like our private oasis. Highly recommend!",
    author: "Nikos & Elena",
    from: "Athens, Greece",
  },
];

const ReviewsSection = () => (
  <section id="reviews" className="py-20 md:py-28 bg-secondary">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">Guest Reviews</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
          Why Guests Love It
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <div key={i} className="bg-card p-8 rounded-sm border border-border">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-terracotta text-terracotta" />
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 italic">"{r.text}"</p>
            <div>
              <p className="font-medium text-foreground text-sm">{r.author}</p>
              <p className="text-xs text-muted-foreground">{r.from}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
