import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, Radio } from "lucide-react";
import { getStore, products } from "@/lib/data";
import { ProductCard } from "@/components/shop/ProductCard";

export const Route = createFileRoute("/loja/$storeId")({
  loader: ({ params }) => {
    const store = getStore(params.storeId);
    if (!store) throw notFound();
    return { store };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.store.name} — Loja oficial no BrásFull` },
          { name: "description", content: `Catálogo e Live Commerce de ${loaderData.store.name}, fábrica verificada do Brás.` },
          { property: "og:title", content: loaderData.store.name },
          { property: "og:description", content: "Fábrica verificada do Brás no BrásFull." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.store.cover.startsWith("https://") ? [
            { property: "og:image", content: loaderData.store.cover },
            { name: "twitter:image", content: loaderData.store.cover },
          ] : []),
        ]
      : [{ title: "Loja não encontrada" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => <main className="p-20 text-center"><h1 className="text-2xl">Loja não encontrada</h1><Link to="/" className="text-primary underline">Voltar</Link></main>,
  errorComponent: () => <main className="p-20 text-center">Não foi possível carregar a loja.</main>,
  component: StorePage,
});

function StorePage() {
  const { store } = Route.useLoaderData();
  const [following, setFollowing] = useState(false);
  const [tab, setTab] = useState<"catalogo" | "live">("catalogo");
  const own = products.filter((p) => p.storeId === store.id);
  const list = own.length ? own : products.slice(10, 14);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <div className="relative h-48 overflow-hidden rounded-3xl sm:h-64">
        <img src={store.cover} alt="" width={1200} height={400} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-brand opacity-50" />
      </div>
      <div className="-mt-12 flex flex-wrap items-end gap-4 px-4">
        <span className="rounded-full bg-brand p-1"><img src={store.avatar} alt={store.name} width={112} height={112} className="h-28 w-28 rounded-full border-4 border-card object-cover" /></span>
        <div className="min-w-0 flex-1 pb-2">
          <h1 className="flex items-center gap-2 text-2xl">{store.name}<BadgeCheck className="h-6 w-6 text-primary" /></h1>
          <p className="text-sm text-muted-foreground">{store.segment} · {(store.followers + (following ? 1 : 0)).toLocaleString("pt-BR")} seguidores</p>
        </div>
        <button onClick={() => setFollowing((f) => !f)} className={`mb-2 rounded-full px-6 py-2.5 font-bold ${following ? "border-2 border-primary text-primary" : "bg-brand text-primary-foreground shadow-brand"}`}>{following ? "Seguindo" : "Seguir"}</button>
      </div>
      <div className="mt-6 flex gap-2 border-b" role="tablist">
        {(["catalogo", "live"] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`-mb-px border-b-2 px-4 py-2 font-semibold ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}>{t === "catalogo" ? "Catálogo exclusivo" : "📺 Live Commerce"}</button>
        ))}
      </div>
      {tab === "catalogo" ? (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="relative grid aspect-video place-items-center overflow-hidden rounded-3xl bg-foreground text-background">
            <img src={store.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
            <div className="relative text-center">
              {store.live ? <span className="inline-flex items-center gap-1 rounded bg-brand-red px-3 py-1 text-sm font-extrabold text-primary-foreground"><Radio className="h-4 w-4" />AO VIVO AGORA</span> : <span className="rounded bg-card/20 px-3 py-1 text-sm font-bold">Próxima live: hoje às 20h</span>}
              <p className="mt-3 font-display text-xl font-extrabold">Live de lançamentos {store.name}</p>
            </div>
          </div>
          <div className="space-y-3">{list.slice(0, 3).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      )}
    </main>
  );
}
