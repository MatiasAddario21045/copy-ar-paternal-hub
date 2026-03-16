import { MessageCircle } from "lucide-react";

const categories = [
  {
    title: "Fotocopias",
    featured: true,
    items: [
      { name: "B/N Simple Faz" },
      { name: "B/N Doble Faz" },
      { name: "A4" },
      { name: "Oficio" },
    ],
  },
  {
    title: "Apuntes y Trabajos",
    featured: false,
    items: [
      { name: "Apuntes CVC y Económicas" },
      { name: "Anillado" },
    ],
  },
  {
    title: "Kiosco y Empanadas",
    featured: false,
    items: [
      { name: "Empanada de JyQ" },
      { name: "Empanada de Pollo" },
      { name: "Empanada de Carne" },
      { name: "Empanada de Queso y cebolla" },
      { name: "Empanada de Calabaza y queso" },
      { name: "Empanada de Roquefort y jamón" },
      { name: "Cafetería (cortado, capuchino, café, café con leche)" },
    ],
  },
];

const Pricing = () => (
  <section id="precios" className="py-24 bg-surface">
    <div className="container mx-auto text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
        Productos y Servicios
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-text-primary mb-4">
        Consultá precios por WhatsApp
      </h2>
      <p className="text-text-secondary">Actualizados para el bolsillo estudiantil.</p>
    </div>

    <div className="container mx-auto grid md:grid-cols-3 gap-8 max-w-5xl">
      {categories.map((cat, i) => (
        <div
          key={i}
          className={`p-8 rounded-2xl transition-all duration-200 ${
            cat.featured
              ? "bg-uni-blue text-primary-foreground shadow-elevated md:scale-105"
              : "bg-card border border-border shadow-card"
          }`}
        >
          <h3
            className={`text-xl font-bold font-display mb-6 ${
              cat.featured ? "text-primary-foreground" : "text-uni-blue"
            }`}
          >
            {cat.title}
          </h3>
          <div className="space-y-3">
            {cat.items.map((item, idx) => (
              <div
                key={idx}
                className={`py-2 border-b ${
                  cat.featured ? "border-white/15" : "border-border"
                }`}
              >
                <span className={cat.featured ? "text-blue-100" : "text-text-secondary"}>
                  {item.name}
                </span>
              </div>
            ))}
          </div>
          <a
            href="https://wa.me/5491163988775?text=Hola%20Copy%20Ar!%20Quiero%20consultar%20precios..."
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 w-full flex items-center justify-center gap-2 px-6 py-3 rounded-md font-bold transition-colors duration-200 ${
              cat.featured
                ? "bg-alert-yellow text-text-primary hover:brightness-110"
                : "bg-uni-blue text-primary-foreground hover:bg-hover-blue"
            }`}
          >
            <MessageCircle size={16} /> Consultar precio
          </a>
        </div>
      ))}
    </div>

    <p className="text-center text-text-secondary text-sm mt-10 container mx-auto">
      Precios sujetos a actualización. Consultá por WhatsApp para presupuestos personalizados.
    </p>
  </section>
);

export default Pricing;
