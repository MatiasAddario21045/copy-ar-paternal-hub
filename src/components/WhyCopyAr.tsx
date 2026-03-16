import { Package, MapPin, Clock, Award } from "lucide-react";

const features = [
  { icon: Award, title: "26 años de experiencia", desc: "Más de dos décadas acompañando a estudiantes universitarios." },
  { icon: Package, title: "Trabajos por encargo", desc: "Hacemos tus copias y anillados a pedido, como los necesités." },
  { icon: MapPin, title: "Ubicación estratégica", desc: "Enfrente de la facultad sobre Av. San Martín." },
  { icon: Clock, title: "Horario extendido", desc: "Lunes a viernes de 7 a 21hs, sábados de 9 a 13hs." },
];

const WhyCopyAr = () => (
  <section className="py-24 bg-dark-bg text-primary-foreground">
    <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-bold uppercase tracking-wider mb-4">
          ¿Por qué Copy Ar?
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-10">
          26 años de experiencia acompañando a estudiantes de la zona
        </h2>
        <div className="space-y-6">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-4 group">
              <div className="w-12 h-12 shrink-0 rounded-md bg-action-blue/20 flex items-center justify-center group-hover:bg-alert-yellow transition-colors duration-200">
                <f.icon size={22} className="text-blue-200 group-hover:text-text-primary transition-colors duration-200" />
              </div>
              <div>
                <h3 className="font-bold font-display text-lg">{f.title}</h3>
                <p className="text-sm text-blue-200/80">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden shadow-elevated">
        <img
          src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=700"
          alt="Apuntes y material de estudio universitario"
          loading="lazy"
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <p className="text-2xl font-extrabold font-display">
            Tu material listo antes del parcial
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default WhyCopyAr;
