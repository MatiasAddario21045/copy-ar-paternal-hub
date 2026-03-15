import { useState, useEffect } from "react";
import { Printer, MessageCircle, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Precios", href: "#precios" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/80 backdrop-blur-md py-3 shadow-card"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2">
          <div className="bg-uni-blue p-2 rounded-md">
            <Printer size={20} className="text-primary-foreground" />
          </div>
          <div>
            <span className="text-xl font-extrabold font-display text-uni-blue block leading-none">
              Copy Ar
            </span>
            <span className="text-[10px] font-bold text-action-blue uppercase tracking-widest">
              Paternal
            </span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-uni-blue transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5491163988775?text=Hola%20Copy%20Ar!%20Quiero%20consultar%20sobre..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-uni-blue text-primary-foreground text-sm font-semibold hover:bg-hover-blue transition-colors duration-200"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-uni-blue"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-elevated">
          <div className="container mx-auto py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-text-primary font-medium hover:text-uni-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5491163988775?text=Hola%20Copy%20Ar!%20Quiero%20consultar%20sobre..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-uni-blue text-primary-foreground font-semibold"
            >
              <MessageCircle size={16} /> Pedir por WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
