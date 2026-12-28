import { Bot } from "lucide-react";
import NewsletterForm from "@/components/newsletter/NewsletterForm";

const REPOSITORY_URL = "https://github.com/yusufagbyglu/NexusAI-Landing-Page";

const footerLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

const GITHUB_ICON_PATH =
  "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z";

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

          <a
            href={REPOSITORY_URL}
            rel="noreferrer"
            target="_blank"
            className="inline-flex items-center gap-2 self-start py-2.5 text-sm text-foreground/70 sm:self-auto hover:text-brand-text transition-colors"
          >
            <svg
              className="size-4"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d={GITHUB_ICON_PATH}
                clipRule="evenodd"
              />
            </svg>
            Source code
          </a>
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
