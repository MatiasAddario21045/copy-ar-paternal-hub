import { Star } from "lucide-react";

const testimonials = [
  {
    stars: 5,
    text: "Siempre que tengo parcial vengo acá. Rapidísimos y los precios son los mejores de la zona.",
    name: "Sofia B.",
    career: "Odontologia, UBA",
    initials: "SB",
  },
  {
    stars: 5,
    text: "Me hicieron el trabajo final encuadernado en 10 minutos. Muy buena atención y calidad.",
    name: "Matias A.",
    career: "Ingeniería, UTN",
    initials: "MA",
  },
  {
    stars: 4,
    text: "Los apuntes listos son un salvavidas. Ya vienen armados y a buen precio. Muy recomendable.",
    name: "Valentina S.",
    career: "Psicología, UBA",
    initials: "VS",
  },
];

const Testimonials = () => (
  <section className="py-24 bg-surface">
    <div className="container mx-auto text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
        Testimonios
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-text-primary">
        Lo que dicen los estudiantes
      </h2>
    </div>

    <div className="container mx-auto grid md:grid-cols-3 gap-8 max-w-5xl">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-250"
        >
          <div className="flex gap-0.5 mb-4">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star
                key={s}
                size={16}
                className={s < t.stars ? "text-alert-yellow fill-alert-yellow" : "text-border"}
              />
            ))}
          </div>
          <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-action-blue flex items-center justify-center text-xs font-bold text-primary-foreground">
              {t.initials}
            </div>
            <div>
              <div className="text-sm font-bold text-text-primary">{t.name}</div>
              <div className="text-xs text-text-secondary">{t.career}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
