import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { CalendarDays, CheckCircle, XCircle, ArrowRight } from "lucide-react";

interface Property {
  id: string;
  name: string;
  description: string | null;
}

interface AvailabilityBlock {
  id: string;
  start_date: string;
  end_date: string;
  reason: string | null;
}

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const AvailabilitySection = () => {
  const [property, setProperty] = useState<Property | null>(null);
  const [blocks, setBlocks] = useState<AvailabilityBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data: props } = await supabase
        .from("properties")
        .select("id, name, description")
        .eq("is_active", true)
        .limit(1)
        .single();

      if (!props) {
        setLoading(false);
        return;
      }

      setProperty(props);

      const { data: avail } = await supabase
        .from("availability_blocks")
        .select("id, start_date, end_date, reason")
        .eq("property_id", props.id)
        .gte("end_date", new Date().toISOString().split("T")[0])
        .order("start_date", { ascending: true });

      setBlocks(avail || []);
      setLoading(false);
    };

    fetch();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground font-body">Loading availability…</p>
        </div>
      </section>
    );
  }

  if (!property) return null;

  const today = new Date().toISOString().split("T")[0];
  const isCurrentlyBooked = blocks.some(
    (b) => b.start_date <= today && b.end_date >= today
  );
  const nextBlock = blocks.find((b) => b.start_date > today);

  return (
    <section id="availability" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-body font-medium tracking-widest uppercase text-primary">
            Availability
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mt-2">
            Plan Your Stay
          </h2>
          <p className="text-muted-foreground font-body mt-3 max-w-xl mx-auto">
            Check when <span className="font-medium text-foreground">{property.name}</span> is
            available for your perfect getaway.
          </p>
        </div>

        {/* Status badge */}
        <div className="flex justify-center mb-6">
          {!isCurrentlyBooked ? (
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-5 py-2.5 font-body text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              Currently Available
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 rounded-full px-5 py-2.5 font-body text-sm font-medium">
              <XCircle className="w-4 h-4" />
              Currently Booked
            </div>
          )}
        </div>

        {/* Next unavailable hint */}
        {!isCurrentlyBooked && nextBlock && (
          <p className="text-center font-body text-sm text-muted-foreground mb-10 flex items-center justify-center gap-1.5">
            <ArrowRight className="w-3.5 h-3.5" />
            Next unavailable period: {formatDate(nextBlock.start_date)} — {formatDate(nextBlock.end_date)}
          </p>
        )}

        {/* Blocked dates list */}
        {blocks.length > 0 ? (
          <div className="space-y-3 mt-4">
            <h3 className="text-sm font-body font-medium text-muted-foreground uppercase tracking-wider mb-4 text-center">
              Upcoming Booked Periods
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {blocks.map((block) => {
                const isCurrent = block.start_date <= today && block.end_date >= today;
                return (
                  <div
                    key={block.id}
                    className={`flex items-start gap-3 bg-card rounded-xl border p-4 shadow-sm ${
                      isCurrent ? "border-primary/40 ring-1 ring-primary/20" : "border-border"
                    }`}
                  >
                    <CalendarDays className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-body font-medium text-foreground text-sm">
                        Booked from {formatDate(block.start_date)} to {formatDate(block.end_date)}
                      </p>
                      {block.reason && (
                        <p className="text-xs text-muted-foreground mt-0.5">{block.reason}</p>
                      )}
                      {isCurrent && (
                        <span className="text-xs text-primary font-medium mt-1 inline-block">
                          Currently active
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-center font-body text-muted-foreground mt-4">
            No upcoming bookings — the studio is open for reservations!
          </p>
        )}
      </div>
    </section>
  );
};

export default AvailabilitySection;
