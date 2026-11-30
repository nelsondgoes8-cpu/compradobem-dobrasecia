import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Bot, Check, ChevronRight, MessageCircle, Pause, Play, Radio, Send, Shirt, ShoppingBag, Upload } from 'lucide-react';
import { toast } from 'sonner';
import livePhoto from '@/assets/live-bras.jpg';
import { Button } from '@/components/ui/button';
import { brl, causes, products } from '@/lib/data';
import { useCart } from '@/lib/cart';

type Mode = 'live' | 'provador' | 'chat';
const choices = products.filter(p => p.copo);
const tabs = [{ id: 'live', name: 'Live Commerce com IA', icon: Radio }, { id: 'provador', name: 'Provador virtual', icon: Shirt }, { id: 'chat', name: 'Chat Commerce', icon: MessageCircle }] as const;

export function CommerceHub() {
  const [mode, setMode] = useState<Mode>('live');
  const [productId, setProductId] = useState(choices[0]?.id ?? '');
  const product = choices.find(p => p.id === productId);
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState('M');
  const [photo, setPhoto] = useState('');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Olá! Qual coleção você procura: Natal, torcida, heróis ou flores? Também posso mostrar as condições de atacado.' }]);
  const [events, setEvents] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const { add } = useCart();
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setProductId(id => { const index = choices.findIndex(p => p.id === id); return choices[(index + 1) % choices.length]?.id ?? id; }), 5000);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);
  if (!product) return null;
  const select = (id: string) => { setProductId(id); setPlaying(false); const name = choices.find(p => p.id === id)?.name; if (name) setEvents(prev => [...prev, `Interesse: ${name}`].slice(-5)); };
  const buy = () => { add(product.id, { size, causeId: causes[0]?.id ?? '' }); setEvents(prev => [...prev, `Carrinho: ${product.name} · ${size}`].slice(-5)); toast.success('Produto adicionado ao carrinho'); };
  const reply = (text: string) => {
    const query = text.toLocaleLowerCase('pt-BR');
    const match = choices.find(p => query.includes('natal') ? p.id === 'copo-natal' : query.includes('her') || query.includes('marvel') ? p.id === 'copo-herois' : query.includes('time') || query.includes('torcida') || query.includes('brasil') ? p.id === 'copo-torcida' : query.includes('flor') ? p.id === 'copo-fome' : false);
    if (match) select(match.id);
    const current = match ?? product;
    const answer = query.includes('atacado') || query.includes('revend') ? `${current.name}: ${brl(current.wholesalePrice)} por unidade a partir de ${current.wholesaleMin} unidades. Confira as quantidades na página do produto.` : match ? `Selecionei ${match.name} na vitrine. O mesmo conjunto está disponível na live e no provador.` : query.includes('causa') || query.includes('impacto') ? `Este conjunto destina ${current.impactPct}% para #COMPRADOBEM. Você escolhe a causa na página do produto.` : `O conjunto selecionado é ${current.name}, por ${brl(current.price)}. Você pode escolher o tamanho, ver a prévia no provador ou adicioná-lo ao carrinho.`;
    setMessages(prev => [...prev, { from: 'user', text }, { from: 'bot', text: answer }]);
    setDraft('');
    setEvents(prev => [...prev, `Chat: ${text}`].slice(-5));
  };
  return (
    <section id="live-commerce" className="scroll-mt-40 space-y-5 border-y py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase text-primary"><Radio className="h-4 w-4" /> A nova experiência de comprar e vender</p><h2 className="text-2xl sm:text-3xl">Live Commerce + IA Varejista</h2></div>
        <span className="rounded bg-muted px-2 py-1 text-[11px] font-semibold text-muted-foreground">Ambiente demonstrativo</span>
      </div>
      <div className="no-scrollbar flex gap-1 overflow-x-auto border-b" role="tablist" aria-label="Experiência de compra">
        {tabs.map(t => <Button key={t.id} variant="ghost" role="tab" aria-selected={mode === t.id} onClick={() => { setMode(t.id); setPlaying(false); }} className={`h-11 shrink-0 rounded-none border-b-2 ${mode === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}><t.icon />{t.name}</Button>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
        <div className="min-w-0">
          {mode === 'live' && <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-muted">
            <img src={livePhoto} width={1536} height={1024} alt="Lojista apresenta uma camiseta em seu estúdio de Live Commerce no Brás" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute left-4 top-4 rounded bg-brand-red px-3 py-1 text-xs font-bold text-primary-foreground">PRÉVIA DE LIVE</span>
            <Button size="icon" aria-label={playing ? 'Pausar prévia' : 'Reproduzir prévia'} onClick={() => setPlaying(v => !v)} className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card/95 text-foreground">{playing ? <Pause /> : <Play />}</Button>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-foreground/90 p-4 text-background"><div className="min-w-0"><p className="text-sm font-bold">Direto do Brás · Coleções para sua revenda</p><p className="mt-1 text-xs text-background/75">Transmissão e IA ainda não conectadas</p></div><Button variant="secondary" size="sm" onClick={() => setMode('chat')} aria-label="Abrir chat da live"><MessageCircle /></Button></div>
          </div>}
          {mode === 'provador' && <div className="space-y-3">
            <div className="grid aspect-[3/2] grid-cols-2 overflow-hidden rounded-lg bg-muted">
              <div className="relative flex min-w-0 flex-col items-center justify-center gap-3 border-r p-3">{photo ? <img src={photo} alt="Sua foto para a prévia de combinação" className="h-full w-full object-contain" /> : <><Shirt className="h-12 w-12 text-muted-foreground" /><p className="text-center text-sm text-muted-foreground">Sua foto</p></>}<Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()} className="absolute bottom-3"><Upload />{photo ? 'Trocar foto' : 'Adicionar foto'}</Button></div>
              <img src={product.image} alt={product.name} width={1024} height={1024} className="h-full w-full object-contain" />
            </div>
            <input ref={inputRef} type="file" accept="image/*" aria-label="Foto para o provador" className="hidden" onChange={e => { const file = e.target.files?.[0]; if (!file) return; if (!file.type.startsWith('image/')) { toast.error('Escolha uma imagem'); return; } setPhoto(URL.createObjectURL(file)); setEvents(prev => [...prev, 'Provador: foto adicionada apenas nesta sessão'].slice(-5)); }} />
            <p className="text-xs text-muted-foreground">Prévia de combinação. Ajuste da roupa por IA ainda não disponível. Sua foto fica somente nesta sessão.</p>
          </div>}
          {mode === 'chat' && <div className="flex h-[400px] flex-col rounded-lg border bg-card">
            <div className="flex items-center gap-3 border-b p-3"><Bot className="text-impact" /><div><p className="text-sm font-bold">IA Varejista · Chat Commerce</p><p className="text-[11px] text-muted-foreground">Respostas demonstrativas · sem IA conectada</p></div></div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">{messages.map((m, i) => <p key={i} className={`max-w-[90%] rounded-lg p-3 text-sm ${m.from === 'user' ? 'ml-auto bg-accent text-accent-foreground' : 'bg-muted text-foreground'}`}>{m.text}</p>)}</div>
            <div className="flex flex-wrap gap-1 px-3 pb-2">{['Quero Natal', 'Quero heróis', 'Preço de atacado'].map(t => <Button key={t} size="sm" variant="outline" onClick={() => reply(t)}>{t}</Button>)}</div>
            <form className="flex gap-2 border-t p-3" onSubmit={e => { e.preventDefault(); if (draft.trim()) reply(draft.trim()); }}><input value={draft} onChange={e => setDraft(e.target.value)} aria-label="Mensagem para IA Varejista" placeholder="O que você procura?" className="min-w-0 flex-1 rounded-md border bg-background px-3 text-sm" maxLength={400} /><Button size="icon" type="submit" disabled={!draft.trim()} aria-label="Enviar mensagem"><Send /></Button></form>
          </div>}
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center justify-between"><p className="text-xs font-bold uppercase text-muted-foreground">Na live, no chat e no provador</p><Check className="h-4 w-4 text-impact" /></div>
          <div className="flex gap-3"><img src={product.image} width={1024} height={1024} alt={product.name} className="h-28 w-28 shrink-0 rounded-lg object-cover" loading="lazy" /><div className="min-w-0"><Link to="/produto/$productId" params={{ productId: product.id }} className="text-sm font-bold hover:text-primary">{product.name}</Link><p className="mt-2 text-xl font-extrabold text-primary">{brl(product.price)}</p><p className="text-xs text-impact">{product.impactPct}% para #COMPRADOBEM</p></div></div>
          <div className="flex gap-2" aria-label="Tamanho da camiseta">{['P', 'M', 'G', 'GG'].map(s => <Button key={s} size="sm" variant="outline" aria-pressed={size === s} onClick={() => setSize(s)} className={`flex-1 ${size === s ? 'border-primary bg-accent text-primary' : ''}`}>{s}</Button>)}</div>
          <Button onClick={buy} className="w-full bg-brand font-bold"><ShoppingBag />Adicionar ao carrinho</Button>
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-1" aria-label="Coleções da live">{choices.map(p => <Button key={p.id} variant="outline" aria-label={`Selecionar ${p.name}`} aria-pressed={product.id === p.id} onClick={() => select(p.id)} className={`h-16 w-16 shrink-0 overflow-hidden p-0 ${p.id === product.id ? 'ring-2 ring-primary' : ''}`}><img src={p.image} alt="" width={64} height={64} loading="lazy" className="h-full w-full object-cover" /></Button>)}</div>
          <details className="border-t pt-3"><summary className="cursor-pointer text-xs font-semibold text-impact">CRM da sessão · {events.length} atividades</summary><ul className="mt-2 space-y-1 text-xs text-muted-foreground">{events.length ? events.map((event, i) => <li key={i}>{event}</li>) : <li>Nenhuma atividade nesta sessão.</li>}</ul><p className="mt-2 text-[11px] text-muted-foreground">Prévia local. As atividades ainda não são salvas em um CRM.</p></details>
          <Button variant="link" asChild className="mt-auto justify-start px-0"><Link to="/solucoes" hash="crm">CRM, SaaS e IA para sua loja<ChevronRight /></Link></Button>
        </div>
      </div>
    </section>
  );
}
