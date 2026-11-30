import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Bot, BookOpen, GraduationCap, Handshake, Network, Route as RouteIcon, Store } from 'lucide-react';
import { solutions } from '@/lib/solutions';
import { Button } from '@/components/ui/button';
const icons = [RouteIcon, Bot, BookOpen, GraduationCap, Network, Handshake, Store];
export function PartnerSolutions() {
  return <section id="solucoes" className="scroll-mt-40 border-t pt-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase text-primary">Revendedores · Sacoleiras · Lojistas · Empreendedores</p><h2 className="text-2xl sm:text-3xl">Produtos & serviços para vender mais</h2><p className="mt-2 text-sm text-muted-foreground">Do produto à estratégia. Educação, tecnologia e novas formas de empreender.</p></div><Button asChild variant="outline"><Link to="/solucoes">Conhecer o ecossistema<ArrowUpRight /></Link></Button></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{solutions.map((s, index) => { const Icon = icons[index] ?? Network; return <Link key={s.id} to="/solucoes" hash={s.id} className={`group flex flex-col gap-3 rounded-lg border p-5 transition hover:border-primary ${s.id === 'rota' ? 'bg-foreground text-background sm:col-span-2 lg:col-span-1' : 'bg-card'}`}><div className="flex justify-between"><Icon className={`h-7 w-7 ${s.id === 'rota' ? 'text-gold' : 'text-primary'}`} /><ArrowUpRight className="h-4 w-4 opacity-60" /></div><p className={`text-[11px] font-bold uppercase ${s.id === 'rota' ? 'text-gold' : 'text-impact'}`}>{s.label}</p><h3 className="text-xl">{s.name}</h3><p className={`text-sm ${s.id === 'rota' ? 'text-background/75' : 'text-muted-foreground'}`}>{s.desc}</p><span className="mt-auto pt-2 text-xs font-bold">Conhecer a solução →</span></Link>; })}</div>
  </section>;
}
