import { w as escape_html } from "./server2.js";
// src/lib/components/dashboard/EmptyState.svelte
function EmptyState($$renderer, $$props) {
	let { title, hint = "", children } = $$props;
	$$renderer.push(`<div class="empty-state flex flex-col items-center justify-center rounded-xl border border-dashed text-center" style="border-color: var(--xmind-border); background-color: var(--xmind-surface); padding: var(--xmind-space-12) var(--xmind-space-6); gap: var(--xmind-space-2);"><p class="text-sm font-semibold" style="color: var(--xmind-text);">${escape_html(title)}</p> `);
	if (hint) $$renderer.push(`<!--[0--><p class="text-sm" style="color: var(--xmind-text-muted); margin-top: 0;">${escape_html(hint)}</p>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> `);
	if (children) {
		$$renderer.push(`<!--[0--><div style="margin-top: var(--xmind-space-4);">`);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></div>`);
}
export { EmptyState as t };

//# sourceMappingURL=EmptyState.js.map