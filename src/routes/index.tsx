import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BadgeCheck, Flame, Sprout } from "lucide-react";
import { toast } from "sonner";
import { HeroCarousel } from "@/components/shop/HeroCarousel";
import { ImpactBar, ProductCard } from "@/components/shop/ProductCard";
import { brl, campaign, categories, causes, products, stores } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { CommerceHub } from "@/components/shop/CommerceHub";
import { PartnerSolutions } from "@/components/shop/PartnerSolutions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrásFull — Fábricas do Brás + #COMPRADOBEM" },
      { name: "description", content: "Achadinhos do Brás e da 25, Live Commerce, provador virtual e Chat Commerce. Produtos para revendedores, +Vendas Academy e soluções de IA." },
      { property: "og:title", content: "BrásFull — Fábricas do Brás + #COMPRADOBEM" },
      { property: "og:description", content: "Cada compra destina uma porcentagem para causas sociais verificadas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      setLeft(Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000)));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const parts = left === null ? ["--", "--", "--"] : [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60].map((n) => String(n).padStart(2, "0"));
  return (
    <div className="flex items-center gap-1.5" aria-label="Tempo restante da oferta">
      {parts.map((p, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <span className="rounded-lg bg-foreground px-2.5 py-1.5 font-display text-xl font-extrabold text-background tabular-nums">{p}</span>
          {i < 2 && <span className="font-extrabold">:</span>}
        </span>
      ))}
    </div>
  );
}

function CopoCard({ p }: { p: (typeof products)[number] }) {
  const [size, setSize] = useState("M");
  const { add } = useCart();
  const causeId = causes.find((c) => p.id.includes(c.id.slice(0, 4)))?.id ?? causes[0]?.id ?? "";
  const [cause, setCause] = useState(causeId);
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-card">
      <Link to="/produto/$productId" params={{ productId: p.id }} className="relative aspect-square bg-muted">
        <img src={p.image} alt={p.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover" />
        <span className="absolute left-2 top-2 rounded-full bg-impact px-2 py-0.5 text-[10px] font-bold text-impact-foreground">🌱 {p.impactPct}% para a causa</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <p className="text-sm font-semibold">{p.name}</p>
        <label className="text-xs text-muted-foreground">
          Causa apoiada
          <select value={cause} onChange={(e) => setCause(e.target.value)} className="mt-1 w-full rounded-lg border bg-card px-2 py-1.5 text-sm text-foreground">
            {causes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <div className="flex gap-1.5" role="group" aria-label="Tamanho">
          {["P", "M", "G", "GG"].map((s) => (
            <Button variant="outline" size="sm" key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`h-8 flex-1 px-0 text-xs font-bold ${size === s ? "border-primary bg-accent text-accent-foreground" : ""}`}>{s}</Button>
          ))}
        </div>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-brand font-display text-xl font-extrabold">{brl(p.price)}</span>
          {p.oldPrice && <span className="text-xs text-muted-foreground line-through">{brl(p.oldPrice)}</span>}
        </div>
        <Button onClick={() => { add(p.id, { size, causeId: cause }); toast.success(`${p.name} ${size} no carrinho 🌱`); }} className="h-auto whitespace-normal rounded-xl bg-impact py-2 text-sm font-bold text-impact-foreground hover:bg-impact/90">
          Apoiar & Comprar
        </Button>
      </div>
    </div>
  );
}

function Index() {
  const [collection, setCollection] = useState("todas");
  const copos = products.filter((p) => p.copo);
  const filteredCopos = copos.filter(p => collection === "todas" || p.collection === collection);
  const dez = products.filter((p) => p.tenReais);
  const geral = products.filter((p) => !p.copo && !p.tenReais);
  const pct = Math.round((campaign.sold / campaign.goal) * 100);

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-4">
      <HeroCarousel />
      <CommerceHub />

      <section aria-label="Categorias" className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2">
        {categories.map((c) => (
          <a key={c.label} href={c.label.includes("10") ? "#loja-10" : c.label.startsWith("#") ? "#camisetanocopo" : "#produtos"} className="flex w-24 shrink-0 flex-col items-center gap-2 text-center">
            <span className={`rounded-full p-[3px] ${c.highlight ? "bg-impact" : "bg-brand"}`}>
              <span className="block h-20 w-20 overflow-hidden rounded-full border-[3px] border-card">
                <img src={c.img} alt="" loading="lazy" width={80} height={80} className="h-full w-full object-cover" />
              </span>
            </span>
            <span className="text-xs font-semibold leading-tight">{c.emoji} {c.label}</span>
          </a>
        ))}
      </section>

      <section id="camisetanocopo" className="scroll-mt-40 overflow-hidden border-y">
        <div className="grid gap-6 bg-impact/10 p-6 md:grid-cols-[1.3fr_1fr] md:p-8">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-impact px-3 py-1 text-xs font-bold text-impact-foreground"><Sprout className="h-3.5 w-3.5" /> CROWDFUNDING SOCIAL AO VIVO</span>
            <h2 className="mt-3 text-2xl sm:text-3xl">#COMPRADOBEM & #CamisetaNoCopo 760ml</h2>
            <p className="mt-2 text-muted-foreground">Cada copo vendido financia projetos sociais verificados do Brás. Escolha sua causa e acompanhe o impacto em tempo real.</p>
          </div>
          <div className="rounded-2xl bg-card p-5 shadow-card">
            <div className="flex justify-between text-sm"><span className="font-semibold">{campaign.sold.toLocaleString("pt-BR")} copos</span><span className="text-muted-foreground">Meta: {campaign.goal.toLocaleString("pt-BR")} copos</span></div>
            <div className="my-3"><ImpactBar value={campaign.sold} max={campaign.goal} /></div>
            <div className="flex items-end justify-between">
              <div><p className="text-xs text-muted-foreground">Arrecadado para causas sociais</p><p className="font-display text-3xl font-extrabold text-impact">{brl(campaign.raised)}</p></div>
              <span className="font-display text-2xl font-extrabold text-impact">{pct}%</span>
            </div>
          </div>
        </div>
        <div className="px-4 pt-6 md:px-6">
          <h3 className="text-xl font-extrabold">Estampas lindas. Camiseta e copo combinando.</h3>
          <p className="mt-1 text-sm text-muted-foreground">Autorais, Natal, torcida e heróis para presentear ou revender.</p>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filtrar estampas">
            {[['todas', 'Todas'], ['autorais', 'Autorais'], ['natal', 'Natal'], ['torcida', 'Times & torcida'], ['herois', 'Heróis Marvel']].map(([id, label]) => <Button key={id} size="sm" variant={collection === id ? "default" : "outline"} aria-pressed={collection === id} onClick={() => setCollection(id ?? 'todas')}>{label}</Button>)}
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">Imagens conceituais. Personagens e marcas dependem de licenciamento para comercialização.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 p-4 md:p-6 lg:grid-cols-4">
          {filteredCopos.map((p) => <CopoCard key={p.id} p={p} />)}
        </div>
      </section>

      <section id="loja-10" className="scroll-mt-40 overflow-hidden border-y">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-brand p-6 text-primary-foreground">
          <div>
            <p className="flex items-center gap-1 text-sm font-bold"><Flame className="h-4 w-4" /> ACHADINHOS PARA COMPRAR E REVENDER</p>
            <h2 className="text-2xl sm:text-3xl">Achadinhos do Brás e da 25</h2>
            <p className="mt-2 text-sm font-semibold">Seleção de R$ 10 · Varejo e atacado</p>
          </div>
          <div className="text-primary-foreground"><p className="mb-1 text-xs font-semibold">Termina em</p><Countdown /></div>
        </div>
        <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 md:p-6 lg:grid-cols-6">
          {dez.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section id="fabricas" className="scroll-mt-28">
        <h2 className="mb-2 text-2xl">Direto do Brás — confira nossas ofertas</h2>
        <p className="mb-4 text-sm text-muted-foreground">Produtos para sua loja, sua revenda e suas próximas vendas.</p>
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2">
          {stores.map((s) => (
            <Link key={s.id} to="/loja/$storeId" params={{ storeId: s.id }} className="flex w-24 shrink-0 flex-col items-center gap-1.5 text-center">
              <span className="relative rounded-full bg-brand p-[3px]">
                <span className="block h-20 w-20 overflow-hidden rounded-full border-[3px] border-card">
                  <img src={s.avatar} alt={s.name} loading="lazy" width={80} height={80} className="h-full w-full object-cover" />
                </span>
                {s.live && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-brand-red px-1.5 text-[10px] font-extrabold text-primary-foreground">AO VIVO</span>}
              </span>
              <span className="flex items-center gap-0.5 text-xs font-semibold leading-tight">{s.name}<BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="produtos" className="scroll-mt-28">
        <h2 className="mb-2 text-2xl">Produtos para revendedores e sacoleiras</h2>
        <p className="mb-4 text-sm text-muted-foreground">Confira as condições de atacado em cada produto.</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {geral.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
      <PartnerSolutions />
    </main>
  );
}
