import { MessageCircle } from "lucide-react";

const categories = [
  {
    title: "Fotocopias",
    featured: true,
    items: [
      { name: "B/N Simple Faz", price: "$50", unit: "hoja" },
      { name: "B/N Doble Faz", price: "$80", unit: "hoja" },
      { name: "Color Simple Faz", price: "$200", unit: "hoja" },
      { name: "Color Doble Faz", price: "$350", unit: "hoja" },
    ],
  },
  {
    title: "Apuntes y Trabajos",
    featured: false,
    items: [
      { name: "Anillado (hasta 100h)", price: "$1.500", unit: "trabajo" },
      { name: "Espiral reforzado", price: "$2.000", unit: "trabajo" },
      { name: "Tapa dura", price: "$3.500", unit: "trabajo" },
      { name: "Plastificado A4", price: "$500", unit: "unidad" },
    ],
  },
  {
    title: "Combos Estudiante",
    featured: false,
    items: [
      { name: "Combo Parcial (50 copias + anillado)", price: "$4.000", unit: "combo" },
      { name: "Combo Materia Completa", price: "$7.500", unit: "combo" },
    ],
  },
];

const Pricing = () => (
  <section id="precios" className="py-24 bg-surface">
    <div className="container mx-auto text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
        Precios
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-text-primary mb-4">
        Precios claros, sin sorpresas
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
          <div className="space-y-4">
            {cat.items.map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between items-center pb-2 border-b ${
                  cat.featured ? "border-white/15" : "border-border"
                }`}
              >
                <span className={cat.featured ? "text-blue-100" : "text-text-secondary"}>
                  {item.name}
                </span>
                <div className="text-right shrink-0 ml-4">
                  <span className="font-bold tabular-nums">{item.price}</span>
                  <span
                    className={`text-[10px] ml-1 uppercase ${
                      cat.featured ? "text-blue-200" : "text-text-secondary"
                    }`}
                  >
                    / {item.unit}
                  </span>
                </div>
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
            <MessageCircle size={16} /> Consultar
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
