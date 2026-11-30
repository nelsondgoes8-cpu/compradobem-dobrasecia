import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import heroCopo from "@/assets/colecao-estampas.jpg";
import heroDez from "@/assets/hero-dez.jpg";
import heroBras from "@/assets/hero-bras.jpg";
import natal from "@/assets/conjunto-natal.jpg";
import herois from "@/assets/conjunto-herois.jpg";
import torcida from "@/assets/conjunto-torcida.jpg";
import live from "@/assets/live-bras.jpg";
import { Button } from "@/components/ui/button";

const slides = [
  { img: heroDez, tag: "🏷️ Achadinhos para comprar e revender", title: "Achadinhos do Brás e da 25", sub: "Moda, acessórios e presentes. Confira a seleção de R$ 10 e encontre sua próxima oportunidade de venda.", cta: "GARIMPAR OFERTAS", href: "#loja-10" },
  { img: heroCopo, tag: "🌱 Nova coleção #COMPRADOBEM", title: "#CamisetaNoCopo", sub: "Florescer, Oceano, Espalhe Luz e Juntos Somos Mais. Camisetas e copos de 760ml com estampas que combinam.", cta: "ESCOLHER MINHA ESTAMPA", href: "#camisetanocopo" },
  { img: live, tag: "📺 Live + Chat + Provador", title: "Live Commerce com IA Varejista", sub: "Conheça a nova experiência de compra: produtos, conversa e provador em um mesmo lugar.", cta: "CONHECER A EXPERIÊNCIA", href: "#live-commerce" },
  { img: natal, tag: "🎄 Coleção de Natal", title: "Natal em cada detalhe", sub: "Camiseta e copo combinando para presentear ou renovar sua vitrine de fim de ano.", cta: "VER ESTAMPA DE NATAL", href: "#camisetanocopo" },
  { img: herois, tag: "⚡ Coleção conceitual", title: "Heróis da Marvel", sub: "Arte de quadrinhos em conjuntos cheios de personalidade. Conceitos sujeitos a licenciamento.", cta: "EXPLORAR AS ESTAMPAS", href: "#camisetanocopo" },
  { img: torcida, tag: "⚽ Coleção torcida", title: "Vista sua paixão pelo futebol", sub: "Verde e amarelo em camisetas e copos combinando. Uma coleção para a torcida brasileira.", cta: "VER COLEÇÃO TORCIDA", href: "#camisetanocopo" },
  { img: heroBras, tag: "🛍️ Revendedores e sacoleiras", title: "Direto do Brás para sua revenda", sub: "Confira nossas ofertas e condições de atacado. Encontre produtos para sua loja e sua próxima venda.", cta: "CONFERIR NOSSAS OFERTAS", href: "#fabricas" },
  { img: live, tag: "🚀 Sistema Lucrativo do Brás", title: "MÉTODO R.O.T.A +Vendas Academy", sub: "Estratégia, universidade de vendas, CRM e soluções de IA para quem quer vender mais.", cta: "CONHECER OS PROGRAMAS", href: "#solucoes" },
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
      <div className="relative h-[300px] sm:h-[260px] lg:h-[400px]">
        {slides.map((s, idx) => (
          <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={idx !== i}>
            <img src={s.img} alt="" width={1600} height={800} fetchPriority={idx === 0 ? "high" : "auto"} loading={idx === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-foreground/95 via-foreground/60 to-transparent" />
            <div className="absolute inset-0 flex max-w-[85%] flex-col justify-center gap-3 px-6 pb-12 pt-5 text-background sm:max-w-[65%] sm:px-10 lg:max-w-[55%]">
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-gold-foreground">{s.tag}</span>
              <h1 className="break-words text-2xl leading-tight sm:text-3xl lg:text-4xl">{s.title === "#CamisetaNoCopo" ? <>#Camiseta<span className="block sm:inline">NoCopo</span></> : s.title}</h1>
              <p className="hidden text-sm text-background/85 sm:block">{s.sub}</p>
              <Button asChild className="h-auto w-fit whitespace-normal rounded-full bg-brand px-5 py-3 text-left text-xs font-extrabold shadow-brand sm:text-sm"><a href={s.href} tabIndex={idx === i ? 0 : -1}>{s.cta}</a></Button>
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="icon" aria-label="Slide anterior" onClick={() => go(-1)} className="absolute bottom-3 left-3 rounded-full bg-card/90 text-foreground"><ChevronLeft /></Button>
      <Button variant="secondary" size="icon" aria-label="Próximo slide" onClick={() => go(1)} className="absolute bottom-3 right-3 rounded-full bg-card/90 text-foreground"><ChevronRight /></Button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {slides.map((s, idx) => (
          <Button variant="ghost" key={s.cta} aria-label={`Ir para slide ${idx + 1}`} aria-pressed={idx === i} onClick={() => setI(idx)} className={`h-2.5 rounded-full p-0 transition-all ${idx === i ? "w-6 bg-gold" : "w-2.5 bg-background/60"}`} />
        ))}
        <Button variant="secondary" size="icon" aria-label={playing ? "Pausar slides" : "Reproduzir slides"} onClick={() => setPlaying((p) => !p)} className="ml-1 h-7 w-7 rounded-full bg-card/90 p-1.5 text-foreground">
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </section>
  );
}
