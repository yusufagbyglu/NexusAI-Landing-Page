import {
  ArrowRight,
  BookOpen,
  LineChart,
  MessageSquare,
  Users,
} from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Add your content",
    description:
      "Connect your website or upload the help documents your team already uses.",
  },
  {
    icon: Users,
    title: "Set handoff rules",
    description:
      "Choose which topics always go to a person and who receives them.",
  },
  {
    icon: MessageSquare,
    title: "Answer customers",
    description:
      "NexusAI replies from your content and hands over when it is not sure.",
  },
  {
    icon: LineChart,
    title: "Review and improve",
    description:
      "Find unanswered questions and fill the gaps in your help content.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-bg-main py-24 md:py-32 lg:py-36 border-t border-border-subtle transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold text-brand-text tracking-wider uppercase bg-brand-muted px-3 py-1.5 rounded-full inline-block border border-brand-main/20">
              How it works
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-[1.15]">
              From your help content to your first answer
            </h2>
            <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
              You decide what NexusAI knows and when a person takes over. Your
              team stays in control of every conversation.
            </p>

            <div className="pt-2 text-sm font-semibold">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-brand-main text-white hover:bg-brand-hover transition-all shadow-sm shadow-brand-main/20"
              >
                Compare plans <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Steps */}
          <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="p-8 bg-card rounded-2xl border border-border shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-brand-muted text-brand-text flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-foreground/65"
                  >
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-card-foreground">
                  {title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
