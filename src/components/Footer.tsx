import { Printer, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-darker-bg py-16 text-blue-200/70 border-t border-white/5">
    <div className="container mx-auto grid md:grid-cols-3 gap-12 mb-12">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Printer size={20} className="text-blue-300/50" />
          <span className="font-bold font-display text-primary-foreground/60">CopyAr Agronomia</span>
        </div>
        <p className="text-sm leading-relaxed mb-4">
          Centro de copiado, kiosco, cafetería y apuntes para estudiantes universitarios en Agronomia, Buenos Aires.
        </p>
        <a
          href="mailto:copyar2018@gmail.com"
          className="inline-flex items-center gap-2 text-sm hover:text-primary-foreground transition-colors"
        >
          <Mail size={16} /> copyar2018@gmail.com
        </a>
      </div>

      <div>
        <h4 className="text-sm font-bold text-primary-foreground/80 uppercase tracking-wider mb-4">Enlaces</h4>
        <ul className="space-y-2 text-sm">
          {["Inicio", "Servicios", "Precios", "Ubicación", "Contacto"].map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase().replace("ó", "o")}`} className="hover:text-primary-foreground transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-bold text-primary-foreground/80 uppercase tracking-wider mb-4">Horarios y Contacto</h4>
        <ul className="space-y-2 text-sm">
          <li>Lunes a Viernes: 7:00 – 21:00hs</li>
          <li>Sábados: 9:00 – 13:00hs</li>
          <li>Domingos y Feriados: Cerrado</li>
          <li className="pt-2">Av. San Martín 4482, Agronomia</li>
          <li>
            <a href="tel:+5491163988775" className="hover:text-primary-foreground transition-colors">
              +54 11 6398-8775
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="container mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
      <span>© 2025 CopyAr · Agronomia, Buenos Aires</span>
      <span>Fotocopias · Apuntes · Kiosco · Cafetería</span>
    </div>
  </footer>
);

export default Footer;
