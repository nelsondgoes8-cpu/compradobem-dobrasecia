import camisetaCopo from "@/assets/conjunto-jardim.jpg";
import oceano from "@/assets/conjunto-oceano.jpg";
import solar from "@/assets/conjunto-solar.jpg";
import conexoes from "@/assets/conjunto-conexoes.jpg";
import colecao from "@/assets/colecao-estampas.jpg";
import natal from "@/assets/conjunto-natal.jpg";
import torcida from "@/assets/conjunto-torcida.jpg";
import herois from "@/assets/conjunto-herois.jpg";

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  wholesalePrice: number;
  wholesaleMin: number;
  storeId: string;
  rating: number;
  reviews: number;
  category: string;
  impactPct: number;
  tenReais?: boolean;
  copo?: boolean;
  collection?: "autorais" | "natal" | "torcida" | "herois";
};

export type Store = { id: string; name: string; avatar: string; cover: string; live: boolean; followers: number; segment: string };

export type Cause = { id: string; name: string; desc: string; raised: number };

export const causes: Cause[] = [
  { id: "fome", name: "Fome Zero no Brás", desc: "Marmitas para pessoas em situação de rua", raised: 31200 },
  { id: "costura", name: "Costura que Liberta", desc: "Capacitação de costureiras imigrantes", raised: 22800 },
  { id: "educa", name: "Escola Viva", desc: "Material escolar para crianças da região", raised: 18900 },
  { id: "verde", name: "Brás Mais Verde", desc: "Reciclagem de retalhos têxteis", raised: 11600 },
];

export const campaign = { goal: 10000, sold: 6870, raised: 84500 };

export const stores: Store[] = [
  { id: "bella-moda", name: "Bella Moda Brás", avatar: u("photo-1515886657613-9f3515b0c78f"), cover: u("photo-1490481651871-ab68de25d43d"), live: true, followers: 48200, segment: "Moda Feminina" },
  { id: "jeans-total", name: "Jeans Total", avatar: u("photo-1542272604-787c3835535d"), cover: u("photo-1542272604-787c3835535d"), live: false, followers: 31500, segment: "Jeans & Atacado" },
  { id: "urban-men", name: "Urban Men", avatar: u("photo-1617137968427-85924c800a22"), cover: u("photo-1617137968427-85924c800a22"), live: true, followers: 22100, segment: "Moda Masculina" },
  { id: "passo-certo", name: "Passo Certo", avatar: u("photo-1595950653106-6c9ebd614d3a"), cover: u("photo-1595950653106-6c9ebd614d3a"), live: false, followers: 18700, segment: "Calçados" },
  { id: "copo-do-bem", name: "#CamisetaNoCopo", avatar: camisetaCopo, cover: colecao, live: true, followers: 67300, segment: "#COMPRADOBEM" },
  { id: "achadinhos-10", name: "Achadinhos R$10", avatar: u("photo-1572635196237-14b3f281503f"), cover: u("photo-1572635196237-14b3f281503f"), live: false, followers: 54000, segment: "Tudo por R$ 10" },
  { id: "bolsas-sp", name: "Bolsas SP", avatar: u("photo-1584917865442-de89df76afd3"), cover: u("photo-1584917865442-de89df76afd3"), live: true, followers: 12900, segment: "Bolsas" },
  { id: "glow-estetica", name: "Glow Estética", avatar: u("photo-1522335789203-aabd1fc54bc9"), cover: u("photo-1522335789203-aabd1fc54bc9"), live: false, followers: 9800, segment: "Serviços & Estética" },
];

const copo = (id: string, name: string, image: string, collection: Product["collection"] = "autorais"): Product => ({ id, name, image, price: 59.9, oldPrice: 79.9, wholesalePrice: 39.9, wholesaleMin: 10, storeId: "copo-do-bem", rating: 4.9, reviews: 812, category: "copo", impactPct: 15, copo: true, ...(collection ? { collection } : {}) });
const dez = (id: string, name: string, img: string): Product => ({ id, name, image: u(img), price: 10, oldPrice: 24.9, wholesalePrice: 7.5, wholesaleMin: 12, storeId: "achadinhos-10", rating: 4.6, reviews: 230, category: "dez", impactPct: 5, tenReais: true });

export const products: Product[] = [
  copo("copo-fome", "#CamisetaNoCopo — Florescer", camisetaCopo),
  copo("copo-costura", "#CamisetaNoCopo — Oceano", oceano),
  copo("copo-escola", "#CamisetaNoCopo — Espalhe Luz", solar),
  copo("copo-verde", "#CamisetaNoCopo — Juntos Somos Mais", conexoes),
  copo("copo-natal", "#CamisetaNoCopo — Magia de Natal", natal, "natal"),
  copo("copo-torcida", "#CamisetaNoCopo — Torcida Brasil", torcida, "torcida"),
  copo("copo-herois", "#CamisetaNoCopo — Heróis Marvel (conceito)", herois, "herois"),
  dez("dez-oculos", "Óculos de Sol Retrô", "photo-1572635196237-14b3f281503f"),
  dez("dez-brinco", "Brinco Argola Dourada", "photo-1611652022419-a9419f74343d"),
  dez("dez-tee", "Camiseta Básica Algodão", "photo-1521572163474-6864f9cf17ab"),
  dez("dez-meia", "Kit Meias Coloridas", "photo-1586350977771-b3b0abd50c82"),
  dez("dez-bone", "Boné Aba Curva", "photo-1588850561407-ed78c282e89b"),
  dez("dez-lenco", "Lenço Estampado", "photo-1601924994987-69e26d50dc26"),
  { id: "vestido-midi", name: "Vestido Midi Floral", image: u("photo-1515886657613-9f3515b0c78f"), price: 89.9, oldPrice: 149.9, wholesalePrice: 54.9, wholesaleMin: 6, storeId: "bella-moda", rating: 4.8, reviews: 342, category: "feminina", impactPct: 5 },
  { id: "jeans-mom", name: "Calça Jeans Mom Fit", image: u("photo-1542272604-787c3835535d"), price: 99.9, oldPrice: 169.9, wholesalePrice: 59.9, wholesaleMin: 10, storeId: "jeans-total", rating: 4.7, reviews: 518, category: "jeans", impactPct: 5 },
  { id: "camisa-linho", name: "Camisa Linho Masculina", image: u("photo-1617137968427-85924c800a22"), price: 119.9, oldPrice: 179.9, wholesalePrice: 72.9, wholesaleMin: 6, storeId: "urban-men", rating: 4.6, reviews: 201, category: "masculina", impactPct: 5 },
  { id: "tenis-branco", name: "Tênis Casual Branco", image: u("photo-1595950653106-6c9ebd614d3a"), price: 139.9, oldPrice: 219.9, wholesalePrice: 89.9, wholesaleMin: 6, storeId: "passo-certo", rating: 4.8, reviews: 655, category: "calcados", impactPct: 5 },
  { id: "bolsa-couro", name: "Bolsa Tiracolo Caramelo", image: u("photo-1584917865442-de89df76afd3"), price: 129.9, oldPrice: 199.9, wholesalePrice: 79.9, wholesaleMin: 5, storeId: "bolsas-sp", rating: 4.9, reviews: 287, category: "calcados", impactPct: 5 },
  { id: "tricot", name: "Blusa Tricô Oversized", image: u("photo-1434389677669-e08b4cac3105"), price: 79.9, oldPrice: 129.9, wholesalePrice: 46.9, wholesaleMin: 8, storeId: "bella-moda", rating: 4.7, reviews: 176, category: "feminina", impactPct: 5 },
  { id: "make-glow", name: "Maquiagem Social (Serviço)", image: u("photo-1522335789203-aabd1fc54bc9"), price: 149.9, oldPrice: 199.9, wholesalePrice: 129.9, wholesaleMin: 3, storeId: "glow-estetica", rating: 5, reviews: 94, category: "servicos", impactPct: 5 },
  { id: "tee-estampa", name: "Camiseta Estampada Street", image: u("photo-1576566588028-4147f3842f27"), price: 49.9, oldPrice: 79.9, wholesalePrice: 27.9, wholesaleMin: 12, storeId: "urban-men", rating: 4.5, reviews: 390, category: "masculina", impactPct: 5 },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getStore = (id: string) => stores.find((s) => s.id === id);

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const categories = [
  { label: "#COMPRADOBEM", emoji: "🌱", img: camisetaCopo, highlight: true },
  { label: "#CamisetaNoCopo 760ml", emoji: "🥤", img: camisetaCopo },
  { label: "Tudo por R$ 10", emoji: "🏷️", img: u("photo-1572635196237-14b3f281503f") },
  { label: "Moda Feminina Brás", emoji: "👗", img: u("photo-1515886657613-9f3515b0c78f") },
  { label: "Moda Masculina", emoji: "👕", img: u("photo-1617137968427-85924c800a22") },
  { label: "Jeans & Atacado", emoji: "👖", img: u("photo-1542272604-787c3835535d") },
  { label: "Calçados & Bolsas", emoji: "👟", img: u("photo-1595950653106-6c9ebd614d3a") },
  { label: "Serviços & Estética", emoji: "💄", img: u("photo-1522335789203-aabd1fc54bc9") },
  { label: "Live Commerce", emoji: "📺", img: u("photo-1490481651871-ab68de25d43d") },
];

/** Unit price: wholesale price applies when qty reaches the store minimum. */
export const unitPrice = (p: Product, qty: number) => (qty >= p.wholesaleMin ? p.wholesalePrice : p.price);

/** Simple mock shipping by CEP prefix (SP capital cheaper). */
export const shippingFor = (cep: string) => {
  const d = cep.replace(/\D/g, "");
  if (d.length !== 8) return null;
  if (d.startsWith("0")) return { price: 9.9, days: 1 };
  if (d.startsWith("1")) return { price: 14.9, days: 2 };
  return { price: 24.9, days: 5 };
};
