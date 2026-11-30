import { useState } from "react";
import { Truck } from "lucide-react";
import { brl, shippingFor } from "@/lib/data";

export function CepCalc({ onChange }: { onChange?: (price: number | null) => void }) {
  const [cep, setCep] = useState("");
  const [res, setRes] = useState<ReturnType<typeof shippingFor> | undefined>(undefined);
  return (
    <div className="rounded-xl border p-3">
      <form
        onSubmit={(e) => { e.preventDefault(); const r = shippingFor(cep); setRes(r); onChange?.(r ? r.price : null); }}
        className="flex gap-2"
      >
        <input value={cep} onChange={(e) => setCep(e.target.value)} placeholder="Digite seu CEP" aria-label="CEP" className="min-w-0 flex-1 rounded-lg border bg-card px-3 py-2 text-sm" />
        <button className="flex items-center gap-1 rounded-lg bg-foreground px-3 text-sm font-bold text-background"><Truck className="h-4 w-4" />Calcular</button>
      </form>
      {res === null && <p className="mt-2 text-xs text-destructive">CEP inválido. Use 8 dígitos.</p>}
      {res && <p className="mt-2 text-sm">Frete: <b>{brl(res.price)}</b> · chega em até {res.days} dia(s) útil(eis)</p>}
    </div>
  );
}
