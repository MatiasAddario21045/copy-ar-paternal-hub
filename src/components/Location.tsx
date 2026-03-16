import { MapPin, Phone, Clock, ExternalLink, Bus } from "lucide-react";

const Location = () => (
  <section id="ubicacion" className="py-24 bg-card">
    <div className="container mx-auto text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full bg-highlight-blue text-uni-blue text-xs font-bold uppercase tracking-wider mb-4">
        Dónde estamos
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-text-primary mb-4">
        Encontranos en el corazón de Agronomía
      </h2>
    </div>

    <div className="container mx-auto grid lg:grid-cols-2 gap-10">
      <div>
        <div className="space-y-5 mb-8">
          {[
            { icon: MapPin, text: "Av. San Martín 4482, C1417DSR, Agronomia, CABA" },
            {
              icon: Phone,
              text: "+54 11 6398-8775",
              href: "tel:+5491163988775",
            },
            { icon: Clock, text: "Lunes a Viernes · 7:00 – 21:00hs | Sábados · 9:00 – 13:00hs" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 rounded-md bg-highlight-blue flex items-center justify-center">
                <item.icon size={20} className="text-action-blue" />
              </div>
              {item.href ? (
                <a href={item.href} className="text-text-primary font-medium hover:text-action-blue transition-colors">
                  {item.text}
                </a>
              ) : (
                <span className="text-text-primary font-medium">{item.text}</span>
              )}
            </div>
          ))}
        </div>

        <a
          href="https://maps.google.com/?q=Av.+San+Mart%C3%ADn+4482+Buenos+Aires"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-uni-blue text-primary-foreground font-semibold hover:bg-hover-blue transition-colors duration-200 mb-8"
        >
          <ExternalLink size={16} /> Abrir en Google Maps
        </a>

        <div className="rounded-2xl overflow-hidden shadow-card">
          <iframe
            title="Ubicación de Copy Ar en Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.0!2d-58.47!3d-34.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQXYuIFNhbiBNYXJ0w61uIDQ0ODIsIEJ1ZW5vcyBBaXJlcw!5e0!3m2!1ses!2sar!4v1700000000000"
            width="100%"
            height="280"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <Bus size={20} className="text-action-blue" />
            <h3 className="font-bold font-display text-text-primary text-lg">Cómo llegar</h3>
          </div>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li>🚌 <strong>Colectivos por Av. San Martín:</strong> 47, 53, 105, 109, 110, 123, 124, 146, 168</li>
            <li>🚇 <strong>Subte:</strong> Línea B, estación De los Incas (10 min a pie)</li>
            <li>🚆 <strong>Tren:</strong> Línea San Martín, estación Paternal (5 min a pie)</li>
          </ul>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 shadow-card">
          <h3 className="font-bold font-display text-text-primary text-lg mb-4">
            <Clock size={18} className="inline mr-2 text-action-blue" />
            Horarios detallados
          </h3>
          <div className="space-y-2 text-sm">
            {[
              { day: "Lunes a Viernes", time: "7:00 – 21:00hs", open: true },
              { day: "Sábados", time: "9:00 – 13:00hs", open: true },
              { day: "Domingos y Feriados", time: "Cerrado", open: false },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                <span className="text-text-primary font-medium">{row.day}</span>
                <span className={row.open ? "text-green-600 font-semibold" : "text-text-secondary"}>
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Location;
