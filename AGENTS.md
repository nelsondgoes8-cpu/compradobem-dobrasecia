<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Catalog, stores and causes are mock data in src/lib/data.ts; swap for backend later. Why: UI-first build, backend to connect later.
- Cart lives in React context (src/lib/cart.tsx) mounted in __root. Why: shared across pages without a backend yet.
- Brand colors are tokens in src/styles.css (brand gradient, gold, impact). Why: single source for the vibrant palette.
- Each printed shirt-and-cup set has its own catalog image; selecting a social cause does not change the print. Why: the artwork and beneficiary are independent choices.
- Partner offerings are defined in a shared browser-safe module and presented on /solucoes; selections stay in session until a backend is requested. Why: one catalog powers the homepage and detailed offerings without implying a completed enrollment.
- CommerceHub shares one selected product across live preview, photo comparison and scripted chat, using the existing cart context; all unconnected AI and streaming states must be labeled demonstrative. Why: UI-first commerce stays interconnected without misrepresenting working AI or storing private photos.
