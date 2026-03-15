import { useState } from "react";
import { MapPin, Phone, Clock, Facebook, MessageCircle } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", facultad: "", servicio: "", mensaje: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola Copy Ar! Soy ${form.nombre} de ${form.facultad}. Necesito: ${form.servicio}. ${form.mensaje}`;
    window.open(`https://wa.me/5491163988775?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-primary-foreground placeholder:text-blue-200/60 focus:ring-2 focus:ring-alert-yellow focus:border-transparent outline-none transition-all duration-200";

  return (
    <section id="contacto" className="py-24 bg-uni-blue text-primary-foreground overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-8">
            ¿Tenés dudas?
            <br />
            Escribinos ahora.
          </h2>

          <div className="space-y-5 mb-10">
            {[
              { icon: MapPin, text: "Av. San Martín 4482, Paternal, CABA" },
              { icon: Phone, text: "+54 11 6398-8775", href: "tel:+5491163988775" },
              { icon: Clock, text: "Lunes a Viernes · 9:00 – 20:00hs" },
              { icon: Facebook, text: "Copyar.apuntes.paternal", href: "https://facebook.com/Copyar.apuntes.paternal" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-md bg-white/10 flex items-center justify-center group-hover:bg-alert-yellow transition-colors duration-200">
                  <item.icon size={20} />
                </div>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-alert-yellow transition-colors">
                    {item.text}
                  </a>
                ) : (
                  <span className="text-lg">{item.text}</span>
                )}
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/5491163988775?text=Hola%20Copy%20Ar!%20Quiero%20consultar%20sobre..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-green-500 text-white font-bold text-lg hover:bg-green-600 transition-colors duration-200"
          >
            <MessageCircle size={20} /> Escribinos por WhatsApp
          </a>

          <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-blue-200 text-sm mb-4 italic">
              "El mejor lugar de Paternal para sacar apuntes. Siempre me salvan antes de los parciales."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-action-blue flex items-center justify-center text-xs font-bold">
                LM
              </div>
              <span className="text-sm font-bold">Lucía M. · Estudiante UBA</span>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-elevated">
          <h3 className="text-xl font-bold font-display text-text-primary mb-6">Enviá tu consulta</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-uni-blue uppercase tracking-wide">Nombre</label>
                <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Tu nombre" className="w-full px-4 py-3 rounded-md bg-surface border border-border text-text-primary focus:ring-2 focus:ring-alert-yellow outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-uni-blue uppercase tracking-wide">WhatsApp</label>
                <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="11 1234 5678" className="w-full px-4 py-3 rounded-md bg-surface border border-border text-text-primary focus:ring-2 focus:ring-alert-yellow outline-none" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-uni-blue uppercase tracking-wide">Facultad</label>
                <select name="facultad" value={form.facultad} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-surface border border-border text-text-primary focus:ring-2 focus:ring-alert-yellow outline-none">
                  <option value="">Seleccioná</option>
                  <option>UBA</option>
                  <option>UTN</option>
                  <option>UNLaM</option>
                  <option>Otra</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-uni-blue uppercase tracking-wide">Servicio</label>
                <select name="servicio" value={form.servicio} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-surface border border-border text-text-primary focus:ring-2 focus:ring-alert-yellow outline-none">
                  <option value="">Seleccioná</option>
                  <option>Fotocopias / Impresiones</option>
                  <option>Apuntes de materia</option>
                  <option>Encuadernado</option>
                  <option>Otro</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-uni-blue uppercase tracking-wide">Mensaje</label>
              <textarea name="mensaje" value={form.mensaje} onChange={handleChange} rows={4} placeholder="Hola! Necesito imprimir 50 hojas doble faz..." className="w-full px-4 py-3 rounded-md bg-surface border border-border text-text-primary focus:ring-2 focus:ring-alert-yellow outline-none resize-none" />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-md bg-alert-yellow text-text-primary font-bold text-lg hover:brightness-110 transition-all duration-200 active:scale-[0.98]"
            >
              Enviar consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
