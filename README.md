# Compradobem Dobrasecia

Crie a interface completa de um Marketplace e Ecossistema Fullcenter de Vendas direto do Brás com a mecânica de Crowdfunding Social (#COMPRADOBEM como espinha dorsal: cada compra de produto ou serviço destina automaticamente uma porcentagem para causas sociais verificadas).

DESIGN, PALETA VIBRANTE E TIPOGRAFIA:
- Tipografia moderna e comercial: Use 'Plus Jakarta Sans' (ExtraBold) para headlines e títulos, e 'Inter' para textos, preços e botões (proibido fontes serifadas).
- Paleta de cores super vibrante e de alta conversão:
  * Gradiente Principal: Laranja Vibrante (#FF5500) para Vermelho Intenso (#E11D48) nos banners, botões principais e cabeçalho de ofertas.
  * Cor de Destaque/Oferta Relâmpago: Amarelo Ouro (#FACC15) com texto escuro para selos de "PREÇO ÚNICO R$ 10" e etiquetas de desconto.
  * Cor de Impacto Social (#COMPRADOBEM): Verde Esmeralda vibrante (#10B981) para barras de progresso de crowdfunding e selos solidários.
  * Fundo da página: Cinza muito claro (#F8FAFC) com cards brancos puros (#FFFFFF), bordas arredondadas e sombras suaves para valorizar as fotos dos produtos.

ESTRUTURA DA VITRINE PRINCIPAL (HOME DE ALTA CONVERSÃO):
1. Top Bar & Cabeçalho Comercial Vibrante:
   - Barra superior animada/destacada: "🔥 DIRETO DAS FÁBRICAS DO BRÁS + FULLCENTER | 🌱 #COMPRADOBEM: Sua compra transforma vidas em tempo real!".
   - Cabeçalho fixo com logo moderna, barra de busca central grande com sugestões rápidas ("Buscar na Loja de R$ 10, #CamisetaNoCopo, fabricantes do Brás..."), botão "Seja Lojista", botão "Painel Ecossistema", Favoritos e Carrinho com contador vibrante.
2. Banner Hero Principal (Slides em Carrossel com Headlines de Alta Conversão):
   - Slider em largura total com setas, indicadores e imagens de alta qualidade (moda, atacado e produtos personalizados):
     * Slide 1 (Campanha Carro-Chefe #COMPRADOBEM): Headline: "VISTA ESSA CAUSA: #CAMISETANOCOPO 760ML — Estilo que Cabe na Mão e Transforma Vidas!" | Subheadline: "Camiseta premium dobrada dentro de um copo exclusivo de 760ml com tampa. Compre a sua e financie projetos sociais da #COMPRADOBEM." | Botão: "GARANTIR MINHA #CAMISETANOCOPO".
     * Slide 2 (Loja de R$ 10 Preço Único): Headline: "TODA A LOJA POR APENAS R$ 10,00! Direto do Fullcenter do Brás para Você." | Subheadline: "Peças selecionadas, acessórios e achadinhos com preço único de R$ 10 no varejo ou atacado." | Botão: "EXPLORAR LOJA DE R$ 10".
     * Slide 3 (Ecossistema Completo do Brás): Headline: "O MAIOR FULLCENTER DO BRÁS ONLINE: Compre no Varejo, Atacado ou Live Commerce!" | Subheadline: "Mais de 700 fábricas conectadas com envio rápido e impacto social garantido." | Botão: "VER FÁBRICAS AO VIVO".
3. Carrossel (Slider) de Categorias com Imagens Tops:
   - Barra horizontal deslizável com ícones/fotos circulares vibrantes:
     1. "🌱 #COMPRADOBEM (Destaque)"
     2. "🥤 #CamisetaNoCopo 760ml"
     3. "🏷️ Tudo por R$ 10 (Preço Único)"
     4. "👗 Moda Feminina Brás"
     5. "👕 Moda Masculina"
     6. "👖 Jeans & Atacado"
     7. "👟 Calçados & Bolsas"
     8. "💄 Serviços & Estética"
     9. "📺 Live Commerce"
4. Seção Especial em 1º Lugar: Campanha #COMPRADOBEM & #CamisetaNoCopo (760ml):
   - Bloco de destaque logo abaixo das categorias com barra de progresso de Crowdfunding em tempo real (Meta: 10.000 Copos / Arrecadado: R$ 84.500 para causas sociais).
   - Vitrine exclusiva de produtos personalizados #CamisetaNoCopo: mostre cards com fotos modernas de camisetas estampadas/personalizadas acompanhadas do copo de 760ml com tampa, opções de estampa/causa social, seletor de tamanho (P, M, G, GG) e botão "Apoiar & Comprar #CamisetaNoCopo".
5. Seção Especial em 2º Lugar: "LOJA DE R$ 10 — PREÇO ÚNICO FULLCENTER":
   - Faixa com gradiente Laranja e Vermelho, contador regressivo de oferta e grid de produtos onde todos os cards exibem o selo gigante amarelo "R$ 10,00 PREÇO ÚNICO" com botão rápido "+ Adicionar por R$ 10".
6. Lojas Oficiais Estilo "Stories" do Instagram (Fábricas do Brás):
   - Carrossel horizontal "Fábricas & Lojistas Verificados do Brás" com avatares circulares com borda gradiente Laranja/Vermelho (estilo Stories), selo de verificado e tag "AO VIVO" nas lojas que estão fazendo Live Commerce.
7. Grade Geral de Produtos & Serviços do Ecossistema:
   - Cards brancos limpos com foto de alta qualidade, selo de desconto, etiqueta "Fullcenter Brás", selo verde "+5% #COMPRADOBEM", avaliação em estrelas, preço riscado + preço destaque em Laranja/Vermelho, opção Atacado/Varejo e botão vibrante "Comprar Agora".

FUNCIONALIDADES NAVEGÁVEIS DO ECOSSISTEMA (PARA CONECTAR AO BACKEND DEPOIS):
- Página do Produto / #CamisetaNoCopo: Seletor de tamanho/cor, escolha da causa social #COMPRADOBEM que receberá o repasse, tabela de desconto Atacado vs. Varejo, calculadora de frete por CEP e botão de compra rápida.
- Vitrine Individual da Loja (`/loja`): Banner personalizado da fábrica, avatar, botão "Seguir", aba de Live Commerce e catálogo exclusivo.
- Carrinho Multi-Loja & Fullcenter: Agrupa itens por loja/fullcenter, calcula frete por CEP, exibe o resumo transparente do impacto gerado na #COMPRADOBEM e permite escolher Pix ou Cartão.
- Painel Ecossistema & Lojista (`/admin`): Menu lateral moderno com Dashboard de Vendas, Impacto #COMPRADOBEM, Gestão de Produtos, PDV Rápido, CRM com IA Varejista e Live Commerce.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://compradobem-dobrasecia.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7c95141d-ca37-4f1d-be2c-f72a3f75b0ae).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
