import { motion } from "framer-motion";
import { Copy, Clock, Users } from "lucide-react";

const Hero = () => (
  <section
    id="inicio"
    className="relative pt-32 pb-20 overflow-hidden"
    style={{
      background: "linear-gradient(180deg, #F0F7FF 0%, #FFFFFF 100%)",
    }}
  >
    <div className="container mx-auto grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7">
        <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
          📍 Paternal · Enfrente de la facu
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold font-display text-text-primary leading-[1.1] mb-6 text-balance">
          Tu{" "}
          <span className="relative inline-block">
            fotocopiadora
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path
                d="M0 5 Q 25 0 50 5 T 100 5"
                stroke="hsl(38,92%,50%)"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </span>{" "}
          enfrente de la facu
        </h1>

        <p className="text-lg sm:text-xl text-text-secondary mb-10 max-w-xl leading-relaxed">
          Fotocopias, apuntes CVC y económicas, anillado, cafetería, kiosco y más.
          Rápido, económico y siempre cerca de Av. San Martín.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href="#servicios"
            className="px-8 py-4 rounded-md bg-uni-blue text-primary-foreground font-semibold text-lg hover:bg-hover-blue transition-colors duration-200 active:scale-95"
          >
            Ver servicios
          </a>
          <a
            href="#ubicacion"
            className="px-8 py-4 rounded-md border-2 border-uni-blue text-uni-blue font-semibold text-lg hover:bg-highlight-blue transition-colors duration-200 active:scale-95"
          >
            Cómo llegar
          </a>
        </div>

        <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
          {[
            { icon: Copy, label: "Fotocopias", sub: "B/N y color" },
            { icon: Clock, label: "Lun–Vie", sub: "7 a 21hs" },
            { icon: Users, label: "+1000", sub: "Estudiantes" },
          ].map((stat, i) => (
            <div key={i} className="flex items-start gap-3">
              <stat.icon size={20} className="text-action-blue mt-0.5 shrink-0" />
              <div>
                <div className="text-lg font-bold font-display text-uni-blue tabular-nums">
                  {stat.label}
                </div>
                <div className="text-sm text-text-secondary">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 relative">
        <div className="relative rounded-2xl overflow-hidden shadow-elevated">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800"
            alt="Centro de copiado Copy Ar con apuntes y libros universitarios"
            className="w-full h-[400px] lg:h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute -bottom-6 left-4 lg:-left-6 bg-card p-4 rounded-xl shadow-elevated flex items-center gap-4"
        >
          <div className="relative">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping-slow" />
          </div>
          <div>
            <div className="text-sm font-bold text-text-primary">
              Atendemos ahora
            </div>
            <div className="text-xs text-text-secondary">
              Lun–Vie 7:00 – 21:00hs
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
