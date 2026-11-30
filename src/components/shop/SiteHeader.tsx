import { Link } from "@tanstack/react-router";
import { Heart, LayoutDashboard, Search, ShoppingCart, Store } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

const msg = "🔥 ACHADINHOS DO BRÁS E DA 25  |  📺 LIVE COMMERCE + IA VAREJISTA  |  🌱 #COMPRADOBEM: Sua compra transforma vidas!";
const tips = ["Loja de R$ 10", "#CamisetaNoCopo", "Fabricantes do Brás", "Jeans atacado", "Live Commerce"];

export function SiteHeader() {
  const { count, favorites } = useCart();
  return (
    <>
      <div className="overflow-hidden bg-brand py-2 text-xs font-bold text-primary-foreground sm:text-sm">
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>{msg}</span>
          ))}
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 lg:flex-nowrap">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand font-display text-lg font-extrabold text-primary-foreground shadow-brand">B</span>
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold">BrásFull</span>
              <span className="block text-[10px] font-semibold text-impact">#COMPRADOBEM</span>
            </span>
          </Link>
          <div className="order-last w-full lg:order-none lg:flex-1">
            <form onSubmit={(e) => e.preventDefault()} className="flex overflow-hidden rounded-full border-2 border-primary bg-card">
              <input aria-label="Buscar" placeholder="Buscar na Loja de R$ 10, #CamisetaNoCopo, fabricantes do Brás..." className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-hidden" />
              <Button aria-label="Pesquisar" type="submit" className="h-auto rounded-none bg-brand px-5"><Search className="h-5 w-5" /></Button>
            </form>
            <div className="no-scrollbar mt-1.5 hidden gap-2 overflow-x-auto text-xs text-muted-foreground lg:flex">
              {tips.map((t) => <button key={t} className="whitespace-nowrap hover:text-primary">{t}</button>)}
            </div>
          </div>
          <nav className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link to="/loja/$storeId" params={{ storeId: "bella-moda" }} className="hidden rounded-full border-2 border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-accent md:inline-flex md:items-center md:gap-1.5"><Store className="h-4 w-4" />Seja Lojista</Link>
            <Link to="/admin" className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background md:inline-flex md:items-center md:gap-1.5"><LayoutDashboard className="h-4 w-4" />Painel Ecossistema</Link>
            <button aria-label="Favoritos" className="relative rounded-full p-2 hover:bg-muted">
              <Heart className="h-6 w-6" />
              {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-primary-foreground">{favorites.length}</span>}
            </button>
            <Link to="/carrinho" aria-label="Carrinho" className="relative rounded-full p-2 hover:bg-muted">
              <ShoppingCart className="h-6 w-6" />
              <span data-testid="cart-count" className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-extrabold text-gold-foreground">{count}</span>
            </Link>
          </nav>
        </div>
        <nav aria-label="Ecossistema do Brás" className="no-scrollbar mx-auto flex max-w-7xl gap-5 overflow-x-auto border-t px-4 py-2 text-xs font-bold">
          <Link to="/" hash="live-commerce" className="flex shrink-0 items-center gap-1 text-brand-red">📺 Live + IA</Link>
          <Link to="/" hash="camisetanocopo" className="shrink-0">Estampas & presentes</Link>
          <Link to="/" hash="loja-10" className="shrink-0">Brás e 25</Link>
          <Link to="/solucoes" hash="rota" className="shrink-0">MÉTODO R.O.T.A</Link>
          <Link to="/solucoes" hash="academy" className="shrink-0">+Vendas Academy</Link>
          <Link to="/solucoes" hash="afiliados" className="shrink-0">Afiliados</Link>
          <Link to="/solucoes" hash="franquias" className="shrink-0">Franquias</Link>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-foreground py-10 text-sm text-background/70">
      <div className="mx-auto max-w-7xl px-4">
        <p className="font-display text-lg font-extrabold text-background">BrásFull · Marketplace #COMPRADOBEM</p>
        <p className="mt-2 max-w-xl">Direto do Brás e da 25. Produtos, educação e tecnologia para vender mais. Cada compra destina uma porcentagem para causas #COMPRADOBEM.</p>
        <div className="mt-4 flex flex-wrap gap-4"><Link to="/solucoes" hash="academy">+Vendas Academy</Link><Link to="/solucoes" hash="crm">CRM e IA Varejista</Link><Link to="/solucoes" hash="afiliados">Afiliados</Link><Link to="/solucoes" hash="franquias">Franquias</Link></div>
      </div>
    </footer>
  );
}
