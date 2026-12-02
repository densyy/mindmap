import { a as derived, s as ensure_array_like } from "../../../chunks/server2.js";
import { t as EmptyState } from "../../../chunks/EmptyState.js";
import { t as MapCard } from "../../../chunks/MapCard.js";
import { s as getFavoriteMaps } from "../../../chunks/dashboard.svelte.js";
// src/routes/favorites/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const favoriteMaps = derived(getFavoriteMaps);
		$$renderer.push(`<div class="page"><div class="page-header"><div class="page-header-text"><h1>Favoritos</h1> <p>Mapas marcados com estrela</p></div></div> `);
		if (favoriteMaps().length > 0) {
			$$renderer.push(`<!--[0--><div class="page-grid"><!--[-->`);
			const each_array = ensure_array_like(favoriteMaps());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let map = each_array[$$index];
				MapCard($$renderer, { map });
			}
			$$renderer.push(`<!--]--></div>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="empty-wrap">`);
			EmptyState($$renderer, {
				title: "Nenhum favorito ainda",
				hint: "Marque um mapa com estrela para vê-lo aqui."
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map