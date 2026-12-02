import { a as derived } from "../../../../chunks/server2.js";
import { t as page } from "../../../../chunks/state.js";
import { t as EmptyState } from "../../../../chunks/EmptyState.js";
import "../../../../chunks/Icon.js";
import { c as getCurrentMap, f as getSelectedId, o as getActiveThemeId, p as getSelectedIds, s as getCurrentLayout } from "../../../../chunks/editor.svelte.js";
({
	"name": "arrow-right",
	"size": 24,
	"node": [["path", { "d": "M5 12h14" }], ["path", { "d": "m12 5 7 7-7 7" }]]
}).node;
({
	"name": "move-horizontal",
	"size": 24,
	"node": [
		["path", { "d": "m18 8 4 4-4 4" }],
		["path", { "d": "M2 12h20" }],
		["path", { "d": "m6 8-4 4 4 4" }]
	]
}).node;
({
	"name": "tree-deciduous",
	"size": 24,
	"node": [["path", { "d": "M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z" }], ["path", { "d": "M12 19v3" }]]
}).node;
// src/routes/map/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const id = derived(() => page.params.id ?? "");
		let openedId = null;
		const loading = derived(() => openedId !== id());
		const map = derived(() => openedId === id() ? getCurrentMap() : null);
		const selectedId = derived(getSelectedId);
		const liveMap = derived(getCurrentMap);
		derived(getSelectedIds);
		derived(() => selectedId() && liveMap() ? liveMap().blocks[selectedId()] ?? null : null);
		derived(getActiveThemeId);
		derived(() => getCurrentLayout() ?? "balanced");
		$$renderer.push(`<div class="map-page svelte-1v08c81">`);
		if (loading()) $$renderer.push(`<!--[0--><div class="page"><p class="text-sm" style="color: var(--xmind-text-muted);">Carregando mapa…</p></div>`);
		else if (map()) {
			$$renderer.push("<!--[1-->");
			$$renderer.push(`<!--[-1--><div class="page"><p class="text-sm" style="color: var(--xmind-text-muted);">Carregando mapa…</p></div>`);
			$$renderer.push(`<!--]-->`);
		} else {
			$$renderer.push(`<!--[-1--><div class="page">`);
			EmptyState($$renderer, {
				title: "Mapa não encontrado",
				hint: "Verifique o endereço ou volte para Mapas."
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map