import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import heroCopo from "@/assets/hero-copo.jpg";
import heroDez from "@/assets/hero-dez.jpg";
import heroBras from "@/assets/hero-bras.jpg";

const slides = [
  { img: heroCopo, tag: "🌱 Campanha #COMPRADOBEM", title: "VISTA ESSA CAUSA: #CAMISETANOCOPO 760ML — Estilo que Cabe na Mão e Transforma Vidas!", sub: "Camiseta premium dobrada dentro de um copo exclusivo de 760ml com tampa. Compre a sua e financie projetos sociais da #COMPRADOBEM.", cta: "GARANTIR MINHA #CAMISETANOCOPO", href: "#camisetanocopo" },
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
            <div className="absolute inset-0 bg-linear-to-r from-foreground/90 via-foreground/60 to-transparent" />
            <div className="absolute inset-0 flex max-w-2xl flex-col justify-center gap-3 p-6 text-background sm:p-12">
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-gold-foreground">{s.tag}</span>
              <h1 className="text-xl leading-tight sm:text-4xl">{s.title}</h1>
              <p className="hidden text-sm text-background/85 sm:block sm:text-base">{s.sub}</p>
              <a href={s.href} className="w-fit rounded-full bg-brand px-6 py-3 text-xs font-extrabold text-primary-foreground shadow-brand sm:text-sm">{s.cta}</a>
            </div>
          </div>
        ))}
      </div>
      <button aria-label="Slide anterior" onClick={() => go(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground"><ChevronLeft /></button>
      <button aria-label="Próximo slide" onClick={() => go(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground"><ChevronRight /></button>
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
