import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import WhyCopyAr from "@/components/WhyCopyAr";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "CopyAr",
  description: "Centro de copiado, kiosco y apuntes para estudiantes universitarios en Agronomia, Buenos Aires. Fotocopias, encuadernado, artículos de librería y empanadas.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. San Martín 4482",
    addressLocality: "Agronomia",
    addressRegion: "CABA",
    postalCode: "C1417DSR",
    addressCountry: "AR",
  },
  telephone: "+5491163988775",
  openingHours: ["Mo-Fr 07:00-21:00", "Sa 09:00-13:00"],
  url: "https://copyar.com.ar",
};

const Index = () => {
  useEffect(() => {
    document.title = "Copy Ar – Fotocopias y Apuntes en Agronomia, Buenos Aires";

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "Centro de copiado y apuntes en Agronomia, CABA. Fotocopias, impresiones color, encuadernado y apuntes listos para estudiantes de UBA, UTN y más. Precios económicos cerca de Av. San Martín.");

    let script = document.getElementById("jsonld-local");
    if (!script) {
      script = document.createElement("script");
      script.id = "jsonld-local";
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, []);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <WhyCopyAr />
        <Location />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
