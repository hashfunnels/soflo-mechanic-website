import { useEffect, useRef, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { LOGO_DATA_URI } from "@/data/logo";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Service area", href: "#service-area" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SOFLO MECHANIC home">
          <img src={LOGO_DATA_URI} alt="" width="52" height="52" />
          <span>
            <strong>{BUSINESS.name}</strong>
            <small>{BUSINESS.descriptor}</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(item => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-call" href={BUSINESS.phoneHref}>
          <Phone aria-hidden="true" size={18} />
          <span>{BUSINESS.phoneDisplay}</span>
        </a>
        <button
          ref={triggerRef}
          className="menu-trigger"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" />
        </button>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-menu-top">
            <span className="menu-wordmark">{BUSINESS.name}</span>
            <button
              ref={closeRef}
              className="menu-close"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-contact">
            <a href={BUSINESS.phoneHref}>
              <Phone aria-hidden="true" /> {BUSINESS.phoneDisplay}
            </a>
            <a href={BUSINESS.mapsHref} target="_blank" rel="noreferrer">
              <MapPin aria-hidden="true" /> Open address in Maps
            </a>
          </div>
        </div>
      )}
    </>
  );
}
