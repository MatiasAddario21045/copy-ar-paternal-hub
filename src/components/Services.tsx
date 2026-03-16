import { Printer, BookOpen, Paperclip, ShoppingCart, Coffee, Store } from "lucide-react";

const services = [
  { icon: Printer, title: "Fotocopias B/N", desc: "Impresión rápida en blanco y negro, ideal para apuntes y parciales." },
  { icon: BookOpen, title: "Apuntes CBC y Económicas", desc: "Materias completas ya compiladas y listas para llevar." },
  { icon: Paperclip, title: "Anillado", desc: "Anillado profesional para tus trabajos y apuntes." },
  { icon: ShoppingCart, title: "Artículos de Librería", desc: "Lapiceras, resaltadores, carpetas y más para la facu." },
  { icon: Store, title: "Kiosco", desc: "Golosinas, bebidas, snacks y todo lo que necesitás al paso." },
  { icon: Coffee, title: "Cafetería", desc: "Cortado, capuchino, café y café con leche para arrancar el día." },
];

const empanadas = [
  "JyQ", "Pollo", "Carne", "Queso y cebolla", "Calabaza y queso", "Roquefort y jamón"
];

const Services = () => (
  <section id="servicios" className="py-24 bg-card">
    <div className="container mx-auto text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
        Servicios
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-text-primary mb-4">
        Todo lo que necesitás para la facu
      </h2>
      <p className="text-text-secondary max-w-lg mx-auto">
        Soluciones rápidas y económicas para estudiantes universitarios.
      </p>
    </div>

    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((svc, i) => (
        <div
          key={i}
          className="bg-card border border-border border-l-4 border-l-action-blue rounded-lg p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-250 cursor-default"
        >
          <div className="w-12 h-12 rounded-md bg-highlight-blue flex items-center justify-center mb-4">
            <svc.icon size={24} className="text-action-blue" />
          </div>
          <h3 className="text-lg font-bold font-display text-text-primary mb-2">{svc.title}</h3>
          <p className="text-sm text-text-secondary leading-relaxed">{svc.desc}</p>
        </div>
      ))}
    </div>

    {/* Empanadas */}
    <div className="container mx-auto mt-10">
      <div className="bg-card border border-border border-l-4 border-l-alert-yellow rounded-lg p-6 shadow-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-md bg-alert-yellow/20 flex items-center justify-center">
            <span className="text-2xl">🥟</span>
          </div>
          <h3 className="text-lg font-bold font-display text-text-primary">Empanadas</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {empanadas.map((e, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-sm font-medium">
              {e}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="container mx-auto mt-12 flex flex-wrap justify-center gap-4">
      <a
        href="https://wa.me/5491163988775?text=Hola%20Copy%20Ar!%20Quiero%20consultar%20sobre..."
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 rounded-md border-2 border-uni-blue text-uni-blue font-semibold hover:bg-highlight-blue transition-colors duration-200"
      >
        Consultar por WhatsApp
      </a>
    </div>
  </section>
);

export default Services;
