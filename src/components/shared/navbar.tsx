import { ModeToggle } from "@/components/shared/mode-toggle";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

interface NavbarProps {
  isMobile?: boolean;
  onNavigate?: () => void;
}

export default function Navbar({ isMobile = false, onNavigate }: NavbarProps) {
  const linkStyles = isMobile
    ? "block px-3 py-2 text-base font-medium text-foreground hover:bg-panel-bg rounded-md transition-colors"
    : "text-base font-medium text-foreground/80 hover:text-brand-text transition-colors";

  const containerStyles = isMobile
    ? "px-4 pt-2 pb-2 space-y-1"
    : "hidden md:flex items-center gap-8";

  return (
    <nav aria-label="Main" className={containerStyles}>
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={linkStyles}
        >
          {link.name}
        </a>
      ))}
      <div className={isMobile ? "px-3 py-2" : "ml-2"}>
        <ModeToggle />
      </div>
    </nav>
  );
}
