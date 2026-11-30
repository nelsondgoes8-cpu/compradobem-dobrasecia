import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { toast } from "sonner";
import { brl, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { add, toggleFav, favorites } = useCart();
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const fav = favorites.includes(p.id);
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-card transition hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link to="/produto/$productId" params={{ productId: p.id }}>
          <img src={p.image} alt={p.name} loading="lazy" width={600} height={600} className="h-full w-full object-cover transition group-hover:scale-105" />
        </Link>
        {p.tenReais ? (
          <span className="absolute left-2 top-2 rounded-lg bg-gold px-2.5 py-1 text-center font-display text-lg font-extrabold leading-none text-gold-foreground shadow-card">R$ 10,00<span className="block text-[9px] font-bold">PREÇO ÚNICO</span></span>
        ) : off > 0 ? (
          <span className="absolute left-2 top-2 rounded-md bg-gold px-2 py-0.5 text-xs font-extrabold text-gold-foreground">-{off}%</span>
        ) : null}
        <button aria-label="Favoritar" onClick={() => toggleFav(p.id)} className="absolute right-2 top-2 rounded-full bg-card/90 p-1.5">
          <Heart className={`h-4 w-4 ${fav ? "fill-brand-red text-brand-red" : ""}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <div className="flex flex-wrap gap-1">
          <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">Fullcenter Brás</span>
          <span className="rounded bg-impact/15 px-1.5 py-0.5 text-[10px] font-bold text-impact">+{p.impactPct}% #COMPRADOBEM</span>
        </div>
        <Link to="/produto/$productId" params={{ productId: p.id }} className="line-clamp-2 text-sm font-medium hover:text-primary">{p.name}</Link>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" /> {p.rating.toFixed(1)} ({p.reviews})
        </div>
        <div className="mt-auto">
          {p.oldPrice && <span className="text-xs text-muted-foreground line-through">{brl(p.oldPrice)}</span>}
          <div className="text-brand font-display text-xl font-extrabold">{brl(p.price)}</div>
          <div className="text-[11px] text-muted-foreground">Atacado: {brl(p.wholesalePrice)} a partir de {p.wholesaleMin} un.</div>
        </div>
        <button
          onClick={() => { add(p.id); toast.success(`${p.name} adicionado ao carrinho`); }}
          className="mt-1 rounded-xl bg-brand py-2 text-sm font-bold text-primary-foreground shadow-brand hover:opacity-90"
        >
          {p.tenReais ? "+ Adicionar por R$ 10" : "Comprar Agora"}
        </button>
      </div>
    </div>
  );
}

export function ImpactBar({ value, max }: { value: number; max: number }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-impact/15" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-impact transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}
