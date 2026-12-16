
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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- **Catalog lives in the database.** Categories, tools and references come from `categories`, `tools`, `tool_references` through `getCatalog` (`src/lib/catalog.functions.ts`) and the `["catalog"]` query. Why: the admin panel will edit them; never hard-code tool names or descriptions in pages.
- **A tool is clickable only when it is `active` in the catalog and has an entry in `TOOL_ROUTES` (`src/lib/tool-routes.ts`).** Why: the catalog can never link to a page that does not exist. New tool page = route file + `TOOL_ROUTES` entry + `toolLoader(slug)`.
- **Clinical maths stays out of components.** Formulas live in `src/lib/calculators/*` as pure functions with tests in `src/test/`; screens use `CalculatorTool` with a `CalculatorDefinition`. Why: formulas must be reviewable and testable on their own.
- **Clinical text is built by pure functions in `src/lib/clinical-text/*`** from field definitions; form tools reuse `StructuredTextTool` and `OutputPanel`. Why: one place enforces "only what was typed, empty fields omitted".
- **Clinical form state uses `useSessionState` (sessionStorage) only**; never send it to a server function, log it or put it in the URL. Why: no patient data leaves the browser.
- **Tool pages render inside `ToolPage`**, which supplies the back-to-home button, favorite toggle and the "Referências e limitações" section.
- **Colors are tokens in `src/styles.css`**: `brand` (brown, headings), `primary` (orange buttons, dark text on top), `teal` for indicators and `teal-strong` for teal text. Why: brand orange and teal fail AA as text on white.
- **UI copy is Brazilian Portuguese.**
- **Home page lists every catalog tool in one flat grid of `CompactToolCard` (`src/components/tools/compact-card.tsx`), then "Links úteis" from `USEFUL_LINKS` (`src/lib/useful-links.ts`).** Why: the user asked for a plain catalog with no area sections, icons or buttons; `ToolCard` stays for /ferramentas and /favoritos. Only confirmed addresses go in `USEFUL_LINKS`.
- **Unavailable tools use the `pending-*` tokens and the shared `pendingBadge` (`compact-card.tsx`) in every card variant**, with no link and no hover style. Why: the user set this palette and a card must never look openable when it is not.
- **The header holds only the home link (logo + name), the search and "Sobre"**; other pages are reached from the catalog, the search and the footer. Why: the user removed the rest of the top menu.
- **`/sobre` sections come from the `SECTIONS` array in `src/routes/sobre.tsx`**; an empty `text` renders the "Texto provisório" box. Why: institutional content is supplied by the user, never written for them.
