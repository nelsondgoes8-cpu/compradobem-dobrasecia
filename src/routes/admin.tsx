import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bot, Boxes, LayoutDashboard, Radio, ShoppingBag, Sprout, type LucideIcon } from "lucide-react";
import { ImpactBar } from "@/components/shop/ProductCard";
import { brl, campaign, causes, products } from "@/lib/data";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Painel Ecossistema & Lojista — BrásFull" },
      { name: "description", content: "Vendas, impacto #COMPRADOBEM, produtos, PDV, CRM com IA e Live Commerce." },
      { property: "og:title", content: "Painel Ecossistema — BrásFull" },
      { property: "og:description", content: "Gestão completa para lojistas do Brás." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

type Sec = "dash" | "impacto" | "produtos" | "pdv" | "crm" | "live";
const menu: { id: Sec; label: string; icon: LucideIcon }[] = [
  { id: "dash", label: "Dashboard de Vendas", icon: LayoutDashboard },
  { id: "impacto", label: "Impacto #COMPRADOBEM", icon: Sprout },
  { id: "produtos", label: "Gestão de Produtos", icon: Boxes },
  { id: "pdv", label: "PDV Rápido", icon: ShoppingBag },
  { id: "crm", label: "CRM com IA Varejista", icon: Bot },
  { id: "live", label: "Live Commerce", icon: Radio },
];

const week = [42, 58, 51, 77, 64, 92, 85];

function Stat({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return <div className="rounded-2xl bg-card p-4 shadow-card"><p className="text-xs text-muted-foreground">{label}</p><p className={`font-display text-2xl font-extrabold ${tone ?? ""}`}>{value}</p></div>;
}

function Admin() {
  const [sec, setSec] = useState<Sec>("dash");
  const [pdv, setPdv] = useState<string[]>([]);
  const cur = menu.find((m) => m.id === sec)!;
  const pdvTotal = pdv.reduce((a, id) => a + (products.find((p) => p.id === id)?.price ?? 0), 0);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[240px_1fr]">
      <aside className="rounded-2xl bg-foreground p-3 text-background md:sticky md:top-28 md:self-start">
        <p className="px-3 py-2 font-display font-extrabold">Painel Ecossistema</p>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto md:flex-col">
          {menu.map((m) => (
            <button key={m.id} onClick={() => setSec(m.id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${sec === m.id ? "bg-brand text-primary-foreground" : "text-background/75 hover:bg-background/10"}`}>
              <m.icon className="h-4 w-4" />{m.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="space-y-5">
        <h1 className="text-2xl">{cur.label}</h1>
        {sec === "dash" && (
          <>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <Stat label="Vendas hoje" value={brl(18430)} tone="text-primary" />
              <Stat label="Pedidos" value="312" />
              <Stat label="Ticket médio" value={brl(59.07)} />
              <Stat label="Repasse social" value={brl(1240)} tone="text-impact" />
            </div>
            <div className="rounded-2xl bg-card p-5 shadow-card">
              <p className="mb-4 font-semibold">Vendas da semana (R$ mil)</p>
              <div className="flex h-48 items-end gap-3">
                {week.map((v, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className="w-full rounded-t-lg bg-brand" style={{ height: `${v}%` }} />
                    <span className="text-xs text-muted-foreground">{["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {sec === "impacto" && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-card p-5 shadow-card">
              <p className="text-sm text-muted-foreground">Campanha #CamisetaNoCopo · {campaign.sold}/{campaign.goal} copos</p>
              <div className="my-3"><ImpactBar value={campaign.sold} max={campaign.goal} /></div>
              <p className="font-display text-3xl font-extrabold text-impact">{brl(campaign.raised)} arrecadados</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {causes.map((c) => (
                <div key={c.id} className="rounded-2xl bg-card p-4 shadow-card">
                  <p className="font-semibold">{c.name} <span className="text-xs text-impact">✔ verificada</span></p>
                  <p className="text-xs text-muted-foreground">{c.desc}</p>
                  <div className="my-2"><ImpactBar value={c.raised} max={35000} /></div>
                  <p className="text-sm font-bold text-impact">{brl(c.raised)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {sec === "produtos" && (
          <div className="overflow-x-auto rounded-2xl bg-card shadow-card">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left"><tr><th className="p-3">Produto</th><th className="p-3">Varejo</th><th className="p-3">Atacado</th><th className="p-3">Impacto</th><th className="p-3">Estoque</th></tr></thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.id} className="border-t">
                    <td className="flex items-center gap-2 p-3"><img src={p.image} alt="" loading="lazy" className="h-9 w-9 rounded object-cover" />{p.name}</td>
                    <td className="p-3">{brl(p.price)}</td><td className="p-3">{brl(p.wholesalePrice)}</td>
                    <td className="p-3 text-impact">{p.impactPct}%</td><td className="p-3">{(i * 37) % 200 + 20}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {sec === "pdv" && (
          <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {products.slice(0, 12).map((p) => (
                <button key={p.id} onClick={() => setPdv((x) => [...x, p.id])} className="rounded-xl bg-card p-2 text-left shadow-card hover:ring-2 hover:ring-primary">
                  <img src={p.image} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
                  <p className="mt-1 truncate text-xs font-semibold">{p.name}</p><p className="text-sm font-bold text-primary">{brl(p.price)}</p>
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-card p-4 shadow-card">
              <p className="font-semibold">Venda atual · {pdv.length} itens</p>
              <p className="my-3 font-display text-3xl font-extrabold">{brl(pdvTotal)}</p>
              <p className="text-xs text-impact">Repasse #COMPRADOBEM: {brl(pdvTotal * 0.05)}</p>
              <button onClick={() => setPdv([])} className="mt-4 w-full rounded-xl bg-brand py-2.5 font-bold text-primary-foreground">Finalizar venda</button>
            </div>
          </div>
        )}
        {sec === "crm" && (
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { t: "Clientes de atacado inativos há 30 dias", a: "Enviar cupom de 10% via WhatsApp para 48 lojistas" },
              { t: "Tendência: Jeans Mom Fit +42%", a: "Reforçar estoque e destacar na próxima live" },
              { t: "Compradores #COMPRADOBEM recorrentes", a: "Convidar 120 clientes para a nova causa Escola Viva" },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl bg-card p-5 shadow-card">
                <Bot className="h-6 w-6 text-primary" /><p className="mt-2 font-semibold">{s.t}</p><p className="mt-1 text-sm text-muted-foreground">Sugestão da IA: {s.a}</p>
                <button className="mt-3 rounded-lg bg-foreground px-3 py-1.5 text-xs font-bold text-background">Aplicar ação</button>
              </div>
            ))}
          </div>
        )}
        {sec === "live" && (
          <div className="rounded-2xl bg-card p-6 shadow-card">
            <p className="text-muted-foreground">Programe ou inicie uma transmissão ao vivo com produtos fixados e vendas em tempo real.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="flex items-center gap-1.5 rounded-xl bg-brand-red px-5 py-2.5 font-bold text-primary-foreground"><Radio className="h-4 w-4" />Iniciar live agora</button>
              <button className="rounded-xl border-2 px-5 py-2.5 font-bold">Agendar live</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
