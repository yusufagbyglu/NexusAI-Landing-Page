import { Bot } from "lucide-react";
import NewsletterForm from "@/components/newsletter/NewsletterForm";

const footerLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

const externalLinks = [
  {
    name: "Hire me on Upwork",
    href: "https://www.upwork.com/freelancers/~01451f89ba1ab4a1cc",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammed-yusuf-agabeyoglu",
  },
  {
    name: "Source code",
    href: "https://github.com/yusufagbyglu/NexusAI-Landing-Page",
  },
];

export default function Footer() {
  return (
    <footer className="bg-panel-bg border-t border-border-subtle text-foreground transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Top: Logo + Newsletter */}
        <div
          id="newsletter"
          className="flex scroll-mt-8 flex-col gap-8 border-b border-border-subtle pb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
        >
          <div className="flex items-start gap-4 lg:max-w-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-muted text-brand-text">
              <Bot className="size-6" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Try the NexusAI newsletter demo
              </h2>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                Submit the form to preview the welcome email, built with React
                Email and rendered on the server.
              </p>
            </div>
          </div>

          <NewsletterForm />
        </div>

        <div className="flex flex-col gap-6 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-2.5 text-foreground/70 hover:text-brand-text transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-x-8 text-sm">
            {externalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                  className="inline-block py-2.5 text-foreground/70 hover:text-brand-text transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-border-subtle pt-8">
          <p className="text-xs text-foreground/65">
            &copy; {new Date().getFullYear()} NexusAI concept project
          </p>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-foreground/65">
          NexusAI is a fictional product created as a portfolio project. The
          testimonial, sample data, and pricing are examples.
        </p>
      </div>
    </footer>
  );
}
