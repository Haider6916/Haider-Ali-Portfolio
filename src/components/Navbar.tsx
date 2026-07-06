import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data/resume";
import CallMeButton from "./CallMeButton";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="font-display text-lg font-bold tracking-tight text-heading">
          HA<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted transition-colors duration-300 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvUrl}
              download="Haider_Ali_Associate_Software_Engineer_Resume.pdf"
              className="btn-ghost inline-flex items-center gap-1.5 !rounded-full px-3 py-2 text-xs font-semibold"
            >
              <Download size={14} />
              CV
            </a>
          </li>
          <li>
            <ThemeToggle />
          </li>
          <li>
            <CallMeButton variant="primary" onClick={() => setOpen(false)} />
          </li>
        </ul>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-lg p-2 text-subtle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-theme px-4 py-4 xl:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-sm font-medium text-subtle"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.cvUrl}
                download="Haider_Ali_Associate_Software_Engineer_Resume.pdf"
                className="btn-secondary mt-2 flex items-center justify-center gap-2 py-2.5 text-sm"
                onClick={() => setOpen(false)}
              >
                <Download size={16} />
                Download CV
              </a>
            </li>
            <li>
              <CallMeButton
                variant="primary"
                className="w-full !py-2.5 text-center"
                onClick={() => setOpen(false)}
              />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
