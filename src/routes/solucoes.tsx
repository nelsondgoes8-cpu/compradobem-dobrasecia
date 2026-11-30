import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowLeft, Check, Download, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { solutions } from '@/lib/solutions';
export const Route = createFileRoute('/solucoes')({
  head: () => ({ meta: [
    { title: 'Sistema Lucrativo do Brás · R.O.T.A, +Vendas Academy e IA — BrásFull' },
    { name: 'description', content: 'Soluções para revendedores e sacoleiras: CRM com IA Varejista, catálogos, SaaS, +Vendas Academy, afiliados e franquias.' },
    { property: 'og:title', content: 'Soluções para vender mais — Sistema Lucrativo do Brás' },
    { property: 'og:description', content: 'Conheça o MÉTODO R.O.T.A, a +Vendas Academy e as soluções digitais para parceiros do Brás.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: SolutionsPage,
});
function SolutionsPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const chosen = solutions.filter(s => selected.includes(s.id));
  const toggle = (id: string) => setSelected(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]);
  const download = () => {
    const text = `MEU PLANO · SISTEMA LUCRATIVO DO BRÁS\n\n${chosen.map(s => `${s.name}\n${s.label}\n${s.items.map(i => `- ${i}`).join('\n')}`).join('\n\n')}\n\nSeleção de interesse. Não constitui contratação. Preços, disponibilidade e condições comerciais a definir.`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'meu-plano-bras.txt'; anchor.click(); URL.revokeObjectURL(url);
  };
  return <main className="mx-auto max-w-7xl px-4 py-8">
    <Button asChild variant="link" className="mb-6 px-0"><Link to="/"><ArrowLeft />Voltar às ofertas</Link></Button>
    <div className="border-b pb-8"><p className="mb-2 text-xs font-bold uppercase text-primary">Para quem vive de vender. Para quem quer começar.</p><h1 className="max-w-3xl text-3xl sm:text-4xl">Sistema Lucrativo do Brás</h1><p className="mt-4 max-w-2xl text-muted-foreground">MÉTODO R.O.T.A, produtos para revenda, formação e inteligência artificial. Um ecossistema para vendedores, empreendedores, sacoleiras e lojistas.</p><p className="mt-3 text-xs text-muted-foreground">Programas em apresentação. Disponibilidade, preços e condições comerciais a definir.</p></div>
    <nav className="no-scrollbar flex gap-2 overflow-x-auto border-b py-4" aria-label="Soluções para parceiros">{solutions.map(s => <Button key={s.id} asChild variant="outline" size="sm"><a href={`#${s.id}`}>{s.id === 'rota' ? 'MÉTODO R.O.T.A' : s.name}</a></Button>)}</nav>
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]"><div>{solutions.map(s => <section key={s.id} id={s.id} className="scroll-mt-40 border-b py-8"><p className="text-xs font-bold uppercase text-impact">{s.category} · {s.label}</p><h2 className="mt-2 text-2xl">{s.name}</h2><p className="mt-3 max-w-2xl text-muted-foreground">{s.desc}</p><ul className="my-5 grid gap-3 sm:grid-cols-2">{s.items.map(item => <li key={item} className="flex gap-2 text-sm"><Check className="h-4 w-4 shrink-0 text-impact" />{item}</li>)}</ul><Button variant={selected.includes(s.id) ? 'outline' : 'default'} onClick={() => toggle(s.id)}>{selected.includes(s.id) ? <Check /> : <Plus />}{selected.includes(s.id) ? 'No meu plano' : 'Adicionar ao meu plano'}</Button></section>)}</div>
    <aside className="self-start py-8 lg:sticky lg:top-40"><h2 className="text-xl">Meu plano de interesse</h2><p className="mt-2 text-xs text-muted-foreground">Sua seleção nesta sessão · sem contratação</p><ul className="my-5 space-y-3">{chosen.length ? chosen.map(s => <li key={s.id} className="flex items-center justify-between gap-2 border-b pb-3 text-sm font-semibold">{s.name}<Button size="icon" variant="ghost" aria-label={`Remover ${s.name} do plano`} onClick={() => toggle(s.id)}><Trash2 /></Button></li>) : <li className="text-sm text-muted-foreground">Nenhuma solução selecionada.</li>}</ul><Button disabled={!chosen.length} onClick={download} className="w-full"><Download />Baixar meu plano</Button><Button asChild variant="link" className="mt-3 w-full"><Link to="/" hash="live-commerce">Conhecer Live, Chat e Provador</Link></Button></aside></div>
  </main>;
}
