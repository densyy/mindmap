import { _ as attr, a as derived, s as ensure_array_like, w as escape_html } from "../../../chunks/server2.js";
import { t as EmptyState } from "../../../chunks/EmptyState.js";
import { t as MapCard } from "../../../chunks/MapCard.js";
import { i as emptyTrash, l as getTrashedFolders, u as getTrashedItems } from "../../../chunks/dashboard.svelte.js";
// src/lib/components/dashboard/ConfirmEmptyTrashModal.svelte
function ConfirmEmptyTrashModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { mapCount, folderCount, onConfirm, onClose } = $$props;
		$$renderer.push(`<div class="modal-backdrop svelte-t1u3id" role="presentation"><div class="modal svelte-t1u3id" role="dialog" aria-modal="true" aria-label="Esvaziar lixeira"><header><h2 class="svelte-t1u3id">Esvaziar lixeira</h2></header> <p class="summary svelte-t1u3id">${escape_html(mapCount)} mapas e ${escape_html(folderCount)} pastas serão apagados permanentemente.</p> <p class="warning svelte-t1u3id">Esta ação não pode ser desfeita.</p> <footer class="svelte-t1u3id"><button type="button" class="btn-secondary svelte-t1u3id">Cancelar</button> <button type="button" class="btn-danger svelte-t1u3id">Confirmar</button></footer></div></div>`);
	});
}
// src/routes/trash/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const trashedItems = derived(getTrashedItems);
		const trashedFolders = derived(getTrashedFolders);
		const isEmpty = derived(() => trashedItems().length === 0 && trashedFolders().length === 0);
		let showConfirm = false;
		function closeConfirm() {
			showConfirm = false;
		}
		function confirmEmpty() {
			emptyTrash();
			showConfirm = false;
		}
		$$renderer.push(`<div class="page"><div class="page-header"><div class="page-header-text"><h1>Lixeira</h1> <p>Itens excluídos</p></div> <div class="page-actions"><button type="button"${attr("disabled", isEmpty(), true)} class="btn-danger">Esvaziar lixeira</button></div></div> `);
		if (trashedItems().length > 0) {
			$$renderer.push(`<!--[0--><div class="page-grid"><!--[-->`);
			const each_array = ensure_array_like(trashedItems());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let map = each_array[$$index];
				MapCard($$renderer, { map });
			}
			$$renderer.push(`<!--]--></div>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="empty-wrap">`);
			EmptyState($$renderer, {
				title: "Lixeira vazia",
				hint: "Itens excluídos aparecem aqui."
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--> `);
		if (showConfirm) {
			$$renderer.push("<!--[0-->");
			ConfirmEmptyTrashModal($$renderer, {
				mapCount: trashedItems().length,
				folderCount: trashedFolders().length,
				onConfirm: confirmEmpty,
				onClose: closeConfirm
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map