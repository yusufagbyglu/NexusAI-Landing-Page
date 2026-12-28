import { User } from "lucide-react";

// Placeholder on purpose: the layout is real, but there is no customer to quote.
export function Testimonials() {
  return (
    <section className="w-full bg-bg-main py-20 md:py-28 border-b border-border-subtle transition-colors duration-300">
      <figure className="container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-6">
        <p className="inline-block rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground/70">
          Sample testimonial layout
        </p>

        <blockquote className="font-heading text-xl md:text-2xl lg:text-3xl font-semibold text-foreground leading-relaxed tracking-tight">
          &ldquo;A real customer quote goes here: the problem they had, what
          changed for their team, and a result they can confirm.&rdquo;
        </blockquote>

        <figcaption className="flex items-center justify-center gap-3 pt-4 text-sm">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-main/20 bg-brand-muted text-brand-text">
            <User className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-left">
            <span className="block font-bold text-foreground">
              Customer name
            </span>
            <span className="block text-foreground/65">Role, Company</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
