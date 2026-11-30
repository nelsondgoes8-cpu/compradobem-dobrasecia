import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, QrCode, Sprout, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { brl, causes, getStore } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { CepCalc } from "@/components/shop/CepCalc";

export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Carrinho Multi-Loja — BrásFull" },
      { name: "description", content: "Itens agrupados por fábrica, frete por CEP e o impacto #COMPRADOBEM da sua compra." },
      { property: "og:title", content: "Carrinho — BrásFull" },
      { property: "og:description", content: "Seu carrinho multi-loja com impacto social." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal, impact, setQty, remove } = useCart();
  const [ship, setShip] = useState<number | null>(null);
  const [pay, setPay] = useState<"pix" | "card">("pix");
  const groups = new Map<string, typeof lines>();
  for (const l of lines) groups.set(l.product.storeId, [...(groups.get(l.product.storeId) ?? []), l]);
  const shipping = ship === null ? 0 : ship * Math.max(1, groups.size);
  const pixOff = pay === "pix" ? subtotal * 0.05 : 0;
  const total = subtotal + shipping - pixOff;

  if (!lines.length)
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl">Seu carrinho está vazio</h1>
        <p className="mt-2 text-muted-foreground">Cada compra aqui financia causas sociais do Brás.</p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-primary-foreground">Explorar a vitrine</Link>
      </main>
    );

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        <h1 className="text-3xl">Carrinho Multi-Loja · Direto do Brás</h1>
        {[...groups.entries()].map(([storeId, items]) => (
          <section key={storeId} className="overflow-hidden rounded-2xl bg-card shadow-card">
            <div className="bg-brand px-4 py-2 text-sm font-bold text-primary-foreground">🏭 {getStore(storeId)?.name ?? storeId} · Direto do Brás</div>
            {items.map((l) => (
              <div key={l.key} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b p-3 last:border-0">
                <img src={l.product.image} alt="" width={64} height={64} className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{l.product.name}</p>
                  <p className="text-xs text-muted-foreground">{l.size && `${l.size} · `}{brl(l.unit)}/un {l.qty >= l.product.wholesaleMin && "· atacado"}</p>
                  {l.causeId && <p className="text-xs text-impact">🌱 {causes.find((c) => c.id === l.causeId)?.name}</p>}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center rounded-lg border">
                    <button aria-label="Diminuir" onClick={() => setQty(l.key, l.qty - 1)} className="px-2">−</button>
                    <span className="w-7 text-center text-sm">{l.qty}</span>
                    <button aria-label="Aumentar" onClick={() => setQty(l.key, l.qty + 1)} className="px-2">+</button>
                  </div>
                  <span className="text-sm font-bold">{brl(l.total)}</span>
                  <button aria-label="Remover" onClick={() => remove(l.key)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
      <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl bg-impact p-5 text-impact-foreground shadow-card">
          <p className="flex items-center gap-1 text-sm font-bold"><Sprout className="h-4 w-4" />Seu impacto #COMPRADOBEM</p>
          <p className="font-display text-3xl font-extrabold" data-testid="impact">{brl(impact)}</p>
          <p className="text-xs opacity-90">vão direto para causas sociais verificadas, com repasse transparente.</p>
        </div>
        <div className="space-y-3 rounded-2xl bg-card p-5 shadow-card">
          <CepCalc onChange={setShip} />
          <div className="grid grid-cols-2 gap-2">
            <button aria-pressed={pay === "pix"} onClick={() => setPay("pix")} className={`flex items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-sm font-bold ${pay === "pix" ? "border-impact text-impact" : ""}`}><QrCode className="h-4 w-4" />Pix -5%</button>
            <button aria-pressed={pay === "card"} onClick={() => setPay("card")} className={`flex items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-sm font-bold ${pay === "card" ? "border-primary text-primary" : ""}`}><CreditCard className="h-4 w-4" />Cartão</button>
          </div>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{brl(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Frete ({groups.size} loja{groups.size > 1 ? "s" : ""})</dt><dd>{ship === null ? "Informe o CEP" : brl(shipping)}</dd></div>
            {pixOff > 0 && <div className="flex justify-between text-impact"><dt>Desconto Pix</dt><dd>-{brl(pixOff)}</dd></div>}
            <div className="flex justify-between border-t pt-2 font-display text-lg font-extrabold"><dt>Total</dt><dd>{brl(total)}</dd></div>
          </dl>
          <button onClick={() => toast.success("Pedido simulado! Pagamento será conectado em breve.")} className="w-full rounded-xl bg-brand py-3 font-extrabold text-primary-foreground shadow-brand">Finalizar com {pay === "pix" ? "Pix" : "Cartão"}</button>
        </div>
      </aside>
    </main>
  );
}
