import { ChevronDown } from "lucide-react";
import { faqItems } from "@/lib/faq";

export default function Faq() {
  return (
    <section
      id="faq"
      className="w-full max-w-4xl mx-auto px-4 py-20 sm:py-28 text-foreground transition-colors duration-300"
    >
      <div className="mb-14 text-center space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Frequently Asked Questions
        </h2>
        <p className="text-base text-foreground/70">
          What NexusAI is, and how it is designed to work.
        </p>
      </div>

      <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
        {faqItems.map(({ question, answer }, index) => (
          <details
            key={question}
            className="group py-5 [&_summary::-webkit-details-marker]:hidden"
            open={index === 0}
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-foreground list-none">
              <span className="text-base sm:text-lg font-semibold select-none group-open:text-brand-text transition-colors">
                {question}
              </span>
              <span className="ml-6 flex h-7 items-center">
                <ChevronDown className="w-5 h-5 text-foreground/65 transition-transform duration-300 group-open:rotate-180 group-open:text-brand-text" />
              </span>
            </summary>

            <div className="mt-3 leading-relaxed text-foreground/70 text-sm sm:text-base pr-8">
              {answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
