import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import heroCopo from "@/assets/colecao-estampas.jpg";
import heroDez from "@/assets/hero-dez.jpg";
import heroBras from "@/assets/hero-bras.jpg";
import { Button } from "@/components/ui/button";

const slides = [
  { img: heroCopo, tag: "🌱 Nova coleção #COMPRADOBEM", title: "#CamisetaNoCopo", sub: "Florescer, Oceano, Espalhe Luz e Juntos Somos Mais. Camisetas e copos de 760ml com estampas que combinam.", cta: "ESCOLHER MINHA ESTAMPA", href: "#camisetanocopo" },
  { img: heroDez, tag: "🏷️ Preço Único", title: "TODA A LOJA POR APENAS R$ 10,00! Direto do Fullcenter do Brás para Você.", sub: "Peças selecionadas, acessórios e achadinhos com preço único de R$ 10 no varejo ou atacado.", cta: "EXPLORAR LOJA DE R$ 10", href: "#loja-10" },
  { img: heroBras, tag: "📺 Ecossistema Brás", title: "O MAIOR FULLCENTER DO BRÁS ONLINE: Compre no Varejo, Atacado ou Live Commerce!", sub: "Mais de 700 fábricas conectadas com envio rápido e impacto social garantido.", cta: "VER FÁBRICAS AO VIVO", href: "#fabricas" },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [playing]);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  return (
    <section className="relative overflow-hidden rounded-3xl bg-foreground shadow-card" aria-roledescription="carrossel">
      <div className="relative aspect-[16/10] sm:aspect-[16/7]">
        {slides.map((s, idx) => (
          <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={idx !== i}>
            <img src={s.img} alt="" width={1600} height={800} fetchPriority={idx === 0 ? "high" : "auto"} loading={idx === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
            <div className={`absolute inset-0 bg-linear-to-r from-foreground/90 to-transparent ${idx === 0 ? "via-transparent" : "via-foreground/60"}`} />
            <div className={`absolute inset-0 flex flex-col justify-center gap-3 p-6 text-background sm:p-12 ${idx === 0 ? "max-w-[62%] lg:max-w-[44%]" : "max-w-2xl"}`}>
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-gold-foreground">{s.tag}</span>
              <h1 className={`leading-tight ${idx === 0 ? "text-xl sm:text-2xl lg:text-3xl" : "text-xl sm:text-4xl"}`}>{idx === 0 ? <>#Camiseta<span className="block sm:inline">NoCopo</span></> : s.title}</h1>
              <p className={`text-sm text-background/85 sm:text-base ${idx === 0 ? "hidden lg:block" : "hidden sm:block"}`}>{s.sub}</p>
              <a href={s.href} className="w-fit rounded-full bg-brand px-6 py-3 text-xs font-extrabold text-primary-foreground shadow-brand sm:text-sm">{s.cta}</a>
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="icon" aria-label="Slide anterior" onClick={() => go(-1)} className="absolute bottom-3 left-3 rounded-full bg-card/90 text-foreground"><ChevronLeft /></Button>
      <Button variant="secondary" size="icon" aria-label="Próximo slide" onClick={() => go(1)} className="absolute bottom-3 right-3 rounded-full bg-card/90 text-foreground"><ChevronRight /></Button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {slides.map((s, idx) => (
          <button key={s.cta} aria-label={`Ir para slide ${idx + 1}`} onClick={() => setI(idx)} className={`h-2.5 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2.5 bg-background/60"}`} />
        ))}
        <button aria-label={playing ? "Pausar slides" : "Reproduzir slides"} onClick={() => setPlaying((p) => !p)} className="ml-2 rounded-full bg-card/90 p-1.5 text-foreground">
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
    </section>
  );
}
