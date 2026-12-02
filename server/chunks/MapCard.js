import { Ct as resolve } from "./internal.js";
import { _ as attr, n as attr_style, t as attr_class, u as stringify, w as escape_html } from "./server2.js";
import "./paths.js";
// src/lib/components/dashboard/MapCard.svelte
function MapCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { map, onEdit, onDuplicate, isDragging = false } = $$props;
		$$renderer.push(`<div role="group" aria-roledescription="mapa arrastável"${attr_class("map-card flex min-w-0 items-center rounded-xl shadow-sm transition svelte-t4nj5v", void 0, { "is-dragging": isDragging })} style="border: 1px solid var(--xmind-border); background-color: var(--xmind-surface); padding: var(--xmind-space-5); gap: var(--xmind-space-2);" draggable="true"${attr("data-map-id", map.id)}${attr("aria-label", `Mapa ${stringify(map.title)}. Arraste de qualquer ponto para reordenar.`)}><span aria-hidden="true" class="drag-handle cursor-grab select-none text-base leading-none svelte-t4nj5v" style="color: var(--xmind-text-muted);">⠿</span> <div class="min-w-0 flex-1"><a${attr("href", resolve("/map/[id]", { id: map.id }))} class="card-link block min-w-0 rounded-md svelte-t4nj5v"><div class="flex min-w-0 items-center justify-between" style="gap: var(--xmind-space-2);"><p class="card-title min-w-0 text-sm font-semibold svelte-t4nj5v" style="color: var(--xmind-text);">`);
		if (map.color) $$renderer.push(`<!--[0--><span data-testid="map-color" role="img" aria-label="Cor do mapa" title="Cor do mapa" class="color-dot svelte-t4nj5v"${attr_style(`background-color: ${stringify(map.color)};`)}></span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->${escape_html(map.title)}</p> `);
		if (map.starred) $$renderer.push(`<!--[0--><span class="text-sm" style="color: var(--xmind-star);" title="Favorito" aria-label="Favorito">★</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (map.description) $$renderer.push(`<!--[0--><p class="line-clamp-2 text-xs" style="color: var(--xmind-text-muted); margin-top: var(--xmind-space-1);">${escape_html(map.description)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <p class="text-xs" style="color: var(--xmind-text-muted); margin-top: var(--xmind-space-1);">Atualizado em ${escape_html(map.updatedAt.slice(0, 10))}</p></a></div> `);
		if (onDuplicate) $$renderer.push(`<!--[0--><button type="button"${attr("aria-label", `Duplicar ${stringify(map.title)}`)} class="edit-btn self-start rounded-md text-xs font-medium svelte-t4nj5v" style="color: var(--xmind-text-muted); margin-left: auto;">Duplicar</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (onEdit) $$renderer.push(`<!--[0--><button type="button"${attr("aria-label", `Editar ${stringify(map.title)}`)} class="edit-btn self-start rounded-md text-xs font-medium svelte-t4nj5v" style="color: var(--xmind-text-muted); margin-left: auto;">Editar</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
export { MapCard as t };

//# sourceMappingURL=MapCard.js.map