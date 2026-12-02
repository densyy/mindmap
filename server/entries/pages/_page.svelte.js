import { Ct as resolve } from "../../chunks/internal.js";
import { _ as attr, a as derived, n as attr_style, s as ensure_array_like, t as attr_class, u as stringify, w as escape_html } from "../../chunks/server2.js";
import { t as EmptyState } from "../../chunks/EmptyState.js";
import "../../chunks/paths.js";
import { t as Folder } from "../../chunks/folder.js";
import { a as getActiveFolders, c as getFolderById, d as mapsByFolder } from "../../chunks/dashboard.svelte.js";
import "../../chunks/editor.svelte.js";
// src/lib/components/dashboard/FolderCard.svelte
function FolderCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { folder, onEdit, isDragging = false } = $$props;
		const mapCount = derived(() => mapsByFolder(folder.id).length);
		const mapLabel = derived(() => mapCount() === 1 ? "1 mapa" : `${mapCount()} mapas`);
		$$renderer.push(`<div role="group" aria-roledescription="pasta arrastável"${attr_class("folder-card flex min-w-0 items-center rounded-xl shadow-sm transition svelte-1e20dcl", void 0, { "is-dragging": isDragging })} style="border: 1px solid var(--xmind-border); background-color: var(--xmind-surface); padding: var(--xmind-space-5); gap: var(--xmind-space-3);" draggable="true"${attr("data-folder-id", folder.id)}${attr("aria-label", `Pasta ${stringify(folder.name)}. Arraste de qualquer ponto para reordenar.`)}><span aria-hidden="true" class="drag-handle cursor-grab select-none text-base leading-none svelte-1e20dcl" style="color: var(--xmind-text-muted);">⠿</span> <span aria-hidden="true"${attr("data-testid", folder.color ? "folder-color" : "folder-icon")}${attr_class("folder-icon-tile svelte-1e20dcl", void 0, { "has-color": Boolean(folder.color) })}${attr_style(folder.color ? `--folder-accent: ${folder.color};` : void 0)}>`);
		Folder($$renderer, { size: 20 });
		$$renderer.push(`<!----></span> <div class="min-w-0 flex-1"><a${attr("href", resolve("/folder/[id]", { id: folder.id }))} class="card-link block min-w-0 rounded-md svelte-1e20dcl"><p class="card-title min-w-0 text-sm font-semibold svelte-1e20dcl" style="color: var(--xmind-text);">${escape_html(folder.name)}</p> <p class="card-count min-w-0 text-xs" style="color: var(--xmind-text-muted);">${escape_html(mapLabel())}</p></a></div> `);
		if (onEdit) $$renderer.push(`<!--[0--><button type="button"${attr("aria-label", `Editar ${stringify(folder.name)}`)} class="edit-btn self-start rounded-md text-xs font-medium svelte-1e20dcl" style="color: var(--xmind-text-muted); margin-left: auto;">Editar</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeFolders = derived(getActiveFolders);
		let dropIndex = null;
		let draggingId = null;
		let editingFolderId = null;
		let EditFolderModal = null;
		const editingFolder = derived(() => editingFolderId ? getFolderById(editingFolderId) ?? null : null);
		function openEdit(id) {
			editingFolderId = id;
			if (!EditFolderModal) import("../../chunks/EditFolderModal.js").then((module) => {
				EditFolderModal = module.default;
			}, () => {
				editingFolderId = null;
			});
		}
		function closeEdit() {
			editingFolderId = null;
		}
		$$renderer.push(`<div class="page"><div class="page-header"><div class="page-header-text"><h1>Mapas</h1> <p>Suas pastas de mapas mentais</p></div> <div class="page-actions"><button type="button" class="btn-primary" aria-label="Criar nova pasta"><span aria-hidden="true">＋</span> Nova pasta</button></div></div> `);
		if (activeFolders().length > 0) {
			$$renderer.push(`<!--[0--><div role="list" class="drop-grid page-grid svelte-1uha8ag"><!--[-->`);
			const each_array = ensure_array_like(activeFolders());
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let folder = each_array[i];
				$$renderer.push(`<div role="listitem" data-drop-wrap=""${attr("data-folder-id", folder.id)}${attr_class("drop-wrap svelte-1uha8ag", void 0, {
					"is-active": dropIndex === i,
					"is-before": dropIndex === i && true,
					"is-after": dropIndex === i && false,
					"is-source": draggingId === folder.id
				})}>`);
				if (dropIndex === i && true) $$renderer.push(`<!--[0--><div data-testid="drop-indicator" aria-hidden="true" class="drop-indicator drop-indicator--before svelte-1uha8ag"></div>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				FolderCard($$renderer, {
					folder,
					onEdit: openEdit,
					isDragging: draggingId === folder.id
				});
				$$renderer.push(`<!----> `);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="empty-wrap">`);
			EmptyState($$renderer, {
				title: "Nenhuma pasta ainda",
				hint: "Crie sua primeira pasta para começar."
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (editingFolder() && EditFolderModal) {
			$$renderer.push("<!--[0-->");
			if (EditFolderModal) {
				$$renderer.push("<!--[-->");
				EditFolderModal($$renderer, {
					folder: editingFolder(),
					onClose: closeEdit
				});
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map