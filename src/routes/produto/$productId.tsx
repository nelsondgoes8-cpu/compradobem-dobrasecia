import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { toast } from "sonner";
import { brl, causes, getProduct, getStore } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { CepCalc } from "@/components/shop/CepCalc";

export const Route = createFileRoute("/produto/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product, store: getStore(product.storeId) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — BrásFull` },
          { name: "description", content: `${loaderData.product.name} direto do Brás com ${loaderData.product.impactPct}% para causas #COMPRADOBEM.` },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: "Varejo e atacado direto do Brás com impacto social." },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.product.image.startsWith("https://") ? [
            { property: "og:image", content: loaderData.product.image },
            { name: "twitter:image", content: loaderData.product.image },
          ] : []),
        ]
      : [{ title: "Produto não encontrado" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-2xl">Produto não encontrado</h1><Link to="/" className="mt-4 inline-block text-primary underline">Voltar à vitrine</Link></main>
  ),
  errorComponent: () => <main className="p-20 text-center">Não foi possível carregar o produto.</main>,
  component: ProductPage,
});

const colors = ["Branco", "Preto", "Laranja", "Verde"];

function ProductPage() {
  const { product: p, store } = Route.useLoaderData();
  const { add } = useCart();
  const navigate = useNavigate();
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("Branco");
  const [cause, setCause] = useState(causes[0]!.id);
  const [qty, setQty] = useState(1);
  const wholesale = qty >= p.wholesaleMin;
  const unit = wholesale ? p.wholesalePrice : p.price;
  const opts = { qty, size: `${size} · ${color}`, causeId: cause };

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-card shadow-card">
        <img src={p.image} alt={p.name} width={1024} height={1024} className="aspect-square w-full object-cover" />
      </div>
      <div className="space-y-5">
        {store && <Link to="/loja/$storeId" params={{ storeId: store.id }} className="inline-flex items-center gap-1 text-sm font-semibold text-primary">{store.name}<BadgeCheck className="h-4 w-4" /></Link>}
        <h1 className="text-3xl">{p.name}</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><Star className="h-4 w-4 fill-gold text-gold" />{p.rating} · {p.reviews} avaliações <span className="rounded bg-impact/15 px-2 py-0.5 text-xs font-bold text-impact">+{p.impactPct}% #COMPRADOBEM</span></div>
        <div>
          {p.oldPrice && <span className="text-sm text-muted-foreground line-through">{brl(p.oldPrice)}</span>}
          <p className="text-brand font-display text-4xl font-extrabold">{brl(unit)}<span className="ml-2 text-sm font-semibold text-muted-foreground">/un {wholesale && "(atacado)"}</span></p>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">Tamanho</p>
          <div className="flex gap-2">{["P", "M", "G", "GG"].map((s) => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)} className={`h-10 w-12 rounded-lg border font-bold ${size === s ? "border-primary bg-accent text-accent-foreground" : "bg-card"}`}>{s}</button>)}</div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Cor</p>
          <div className="flex flex-wrap gap-2">{colors.map((c) => <button key={c} aria-pressed={color === c} onClick={() => setColor(c)} className={`rounded-full border px-4 py-1.5 text-sm ${color === c ? "border-primary bg-accent font-bold text-accent-foreground" : "bg-card"}`}>{c}</button>)}</div>
        </div>

        <div className="rounded-2xl border-2 border-impact/40 bg-impact/5 p-4">
          <p className="mb-2 text-sm font-bold text-impact">🌱 Escolha a causa que recebe o repasse ({p.impactPct}%)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {causes.map((c) => (
              <label key={c.id} className={`cursor-pointer rounded-xl border bg-card p-3 text-sm ${cause === c.id ? "border-impact ring-2 ring-impact/30" : ""}`}>
                <input type="radio" name="cause" className="sr-only" checked={cause === c.id} onChange={() => setCause(c.id)} />
                <b>{c.name}</b><span className="block text-xs text-muted-foreground">{c.desc}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs">Esta compra destina <b className="text-impact">{brl((unit * qty * p.impactPct) / 100)}</b> para a causa.</p>
        </div>

        <table className="w-full overflow-hidden rounded-xl bg-card text-sm shadow-card">
          <thead className="bg-muted text-left"><tr><th className="p-2.5">Modalidade</th><th className="p-2.5">Quantidade</th><th className="p-2.5">Preço/un</th></tr></thead>
          <tbody>
            <tr className={!wholesale ? "bg-accent" : ""}><td className="p-2.5">Varejo</td><td className="p-2.5">1 a {p.wholesaleMin - 1}</td><td className="p-2.5 font-bold">{brl(p.price)}</td></tr>
            <tr className={wholesale ? "bg-accent" : ""}><td className="p-2.5">Atacado</td><td className="p-2.5">{p.wholesaleMin}+</td><td className="p-2.5 font-bold text-impact">{brl(p.wholesalePrice)}</td></tr>
          </tbody>
        </table>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border bg-card">
            <button aria-label="Diminuir" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2">−</button>
            <span className="w-10 text-center font-bold" data-testid="qty">{qty}</span>
            <button aria-label="Aumentar" onClick={() => setQty((q) => q + 1)} className="px-3 py-2">+</button>
          </div>
          <span className="text-sm text-muted-foreground">Total: <b className="text-foreground">{brl(unit * qty)}</b></span>
        </div>

        <CepCalc />

        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={() => { add(p.id, opts); toast.success("Adicionado ao carrinho"); }} className="flex-1 rounded-xl border-2 border-primary py-3 font-bold text-primary">Adicionar ao carrinho</button>
          <button onClick={() => { add(p.id, opts); navigate({ to: "/carrinho" }); }} className="flex-1 rounded-xl bg-brand py-3 font-extrabold text-primary-foreground shadow-brand">Comprar agora</button>
        </div>
      </div>
    </main>
  );
}
