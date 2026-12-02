import { Ct as resolve } from "../../chunks/internal.js";
import { _ as attr, a as derived, l as spread_props, n as attr_style, s as ensure_array_like, w as escape_html } from "../../chunks/server2.js";
import "../../chunks/paths.js";
import { t as page } from "../../chunks/state.js";
import { t as Folder } from "../../chunks/folder.js";
import { t as Icon } from "../../chunks/Icon.js";
import "../../chunks/dashboard.svelte.js";
import "../../chunks/editor.svelte.js";
// node_modules/@lucide/svelte/dist/icons/settings.svelte
var __iconData$2 = {
	"name": "settings",
	"size": 24,
	"node": [["path", { "d": "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		"cx": "12",
		"cy": "12",
		"r": "3"
	}]]
};
__iconData$2.node;
function Settings($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/star.svelte
var __iconData$1 = {
	"name": "star",
	"size": 24,
	"node": [["path", { "d": "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
__iconData$1.node;
function Star($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/trash.svelte
var __iconData = {
	"name": "trash",
	"size": 24,
	"node": [
		["path", { "d": "M10 11v6" }],
		["path", { "d": "M14 11v6" }],
		["path", { "d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
		["path", { "d": "M3 6h18" }],
		["path", { "d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
	],
	"aliases": ["trash-2"]
};
__iconData.node;
function Trash($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/layout/Sidebar.svelte
function Sidebar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, onClose } = $$props;
		const pathname = derived(() => page.url.pathname);
		const links = [
			{
				href: "/",
				label: "Mapas",
				icon: Folder
			},
			{
				href: "/favorites",
				label: "Favoritos",
				icon: Star
			},
			{
				href: "/trash",
				label: "Lixeira",
				icon: Trash
			},
			{
				href: "/settings",
				label: "Configurações",
				icon: Settings
			}
		];
		function isActive(href) {
			if (href === "/") return pathname() === "/" || pathname().startsWith("/folder");
			return pathname() === href || pathname().startsWith(href + "/");
		}
		if (open) $$renderer.push(`<!--[0--><div class="nav-backdrop svelte-6dohdz" role="presentation" aria-hidden="true"></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <nav class="nav flex w-60 shrink-0 flex-col svelte-6dohdz" style="border-right: 1px solid var(--xmind-border); background-color: var(--xmind-surface); gap: var(--xmind-space-1); padding: var(--xmind-space-4);" aria-label="Navegação principal"${attr("data-open", open ? "true" : "false")}><!--[-->`);
		const each_array = ensure_array_like(links);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let link = each_array[$$index];
			const Icon = link.icon;
			const active = isActive(link.href);
			$$renderer.push(`<a${attr("href", resolve(link.href))} class="nav-link flex items-center text-sm font-medium transition svelte-6dohdz"${attr("aria-current", active ? "page" : void 0)}${attr_style("", {
				"background-color": active ? "var(--xmind-bg)" : "transparent",
				color: active ? "var(--xmind-text)" : "var(--xmind-text-muted)"
			})}>`);
			if (Icon) {
				$$renderer.push("<!--[-->");
				Icon($$renderer, { size: 16 });
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(` <span>${escape_html(link.label)}</span></a>`);
		}
		$$renderer.push(`<!--]--></nav>`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { children } = $$props;
		let sidebarOpen = false;
		function closeSidebar() {
			sidebarOpen = false;
		}
		$$renderer.push(`<div class="shell svelte-12qhfyh" style="background-color: var(--xmind-bg); color: var(--xmind-text);"><header class="shell-bar svelte-12qhfyh" style="border-bottom: 1px solid var(--xmind-border);"><div class="shell-start svelte-12qhfyh"><button type="button" class="menu-btn svelte-12qhfyh"${attr("aria-expanded", sidebarOpen)} aria-controls="mindmap-nav"${attr("aria-label", sidebarOpen ? "Fechar navegação" : "Abrir navegação")}>${escape_html(sidebarOpen ? "✕" : "☰")}</button> <span class="shell-title svelte-12qhfyh">MindMap</span></div> <div class="shell-search svelte-12qhfyh">`);
		$$renderer.push(`<!--[-1--><div class="global-search-placeholder svelte-12qhfyh" aria-hidden="true"><span class="global-search-placeholder-text svelte-12qhfyh">Buscar em todos os mapas…</span></div>`);
		$$renderer.push(`<!--]--></div></header> <div class="layout-row flex flex-1 svelte-12qhfyh">`);
		Sidebar($$renderer, {
			open: sidebarOpen,
			onClose: closeSidebar
		});
		$$renderer.push(`<!----> <main class="layout-main flex-1 svelte-12qhfyh">`);
		children($$renderer);
		$$renderer.push(`<!----></main></div></div>`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map