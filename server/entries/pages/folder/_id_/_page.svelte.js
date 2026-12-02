import { _ as attr, a as derived, n as attr_style, s as ensure_array_like, t as attr_class, u as stringify, w as escape_html } from "../../../../chunks/server2.js";
import { t as page } from "../../../../chunks/state.js";
import { a as getActiveFolders, c as getFolderById, d as mapsByFolder, n as MAP_COLORS, r as duplicateMap } from "../../../../chunks/dashboard.svelte.js";
import { t as EmptyState } from "../../../../chunks/EmptyState.js";
import { t as MapCard } from "../../../../chunks/MapCard.js";
import "../../../../chunks/editor.svelte.js";
// src/lib/components/dashboard/CreateMapModal.svelte
function CreateMapModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { folderId, folders, onClose } = $$props;
		let title = "";
		let description = "";
		let starred = false;
		let selectedFolderId = "";
		let color = "";
		const canCreate = derived(() => title.trim() !== "" && false);
		const isCustomColor = derived(() => false);
		const sameFolder = derived(() => selectedFolderId === folderId);
		$$renderer.push(`<div class="modal-backdrop svelte-twdbni" role="presentation"><div class="modal svelte-twdbni" role="dialog" aria-modal="true" aria-label="Criar mapa"><header><h2 class="svelte-twdbni">Novo mapa</h2></header> <label class="field svelte-twdbni" for="create-map-title">Nome</label> <input id="create-map-title" type="text" maxlength="200"${attr("value", title)} class="svelte-twdbni"/> <label class="field svelte-twdbni" for="create-map-description">Descrição</label> <textarea id="create-map-description" rows="3" maxlength="2000" class="svelte-twdbni">`);
		const $$body = escape_html(description);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea> <p class="counter svelte-twdbni">${escape_html(description.trim().length)} / 2000</p> <label class="check svelte-twdbni" for="create-map-starred"><input id="create-map-starred" type="checkbox"${attr("checked", starred, true)} class="svelte-twdbni"/> Favorito</label> <label class="field svelte-twdbni" for="create-map-folder">Pasta</label> `);
		$$renderer.select({
			id: "create-map-folder",
			value: selectedFolderId,
			class: ""
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(folders);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let folder = each_array[$$index];
				$$renderer.option({ value: folder.id }, ($$renderer) => {
					$$renderer.push(`${escape_html(folder.name)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
		}, "svelte-twdbni");
		$$renderer.push(` `);
		if (!sameFolder()) $$renderer.push(`<!--[0--><p class="hint svelte-twdbni">O mapa será criado na pasta selecionada.</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <fieldset class="field svelte-twdbni"><legend class="field-legend svelte-twdbni">Cor</legend> <div class="palette svelte-twdbni" role="radiogroup" aria-label="Cor do mapa"><button type="button"${attr_class("swatch svelte-twdbni", void 0, { "selected": true })} aria-label="Sem cor"${attr("aria-pressed", true)} title="Sem cor"><span class="swatch-none svelte-twdbni" aria-hidden="true"></span></button> <!--[-->`);
		const each_array_1 = ensure_array_like(MAP_COLORS);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let preset = each_array_1[$$index_1];
			$$renderer.push(`<button type="button"${attr_class("swatch svelte-twdbni", void 0, { "selected": color === preset })}${attr("aria-label", `Cor ${stringify(preset)}`)}${attr("aria-pressed", color === preset)}${attr("title", preset)}${attr_style(`background-color: ${stringify(preset)};`)}></button>`);
		}
		$$renderer.push(`<!--]--> <label${attr_class("swatch swatch-custom svelte-twdbni", void 0, { "selected": isCustomColor() })}${attr("title", isCustomColor() ? `Cor personalizada (${color})` : "Cor personalizada")} aria-label="Cor personalizada"${attr_style(isCustomColor() ? `background-color: ${color};` : void 0)}><span aria-hidden="true" class="swatch-custom-plus svelte-twdbni">+</span> <input id="create-map-color" type="color" class="swatch-custom-input svelte-twdbni"${attr("value", "#3b82f6")} aria-label="Escolher cor personalizada"/></label></div></fieldset> <footer class="svelte-twdbni"><div class="actions svelte-twdbni"><button type="button" class="btn-secondary svelte-twdbni">Cancelar</button> <button type="button" class="btn-primary svelte-twdbni"${attr("disabled", !canCreate(), true)}>Criar</button></div></footer></div></div>`);
	});
}
// src/lib/components/dashboard/EditMapModal.svelte
function EditMapModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { map, folders, onClose } = $$props;
		let title = "";
		let description = "";
		let starred = false;
		let folderId = "";
		let color = "";
		let confirmDelete = false;
		const sameFolder = derived(() => folderId === map.folderId);
		const isCustomColor = derived(() => false);
		$$renderer.push(`<div class="modal-backdrop svelte-1lrfye2" role="presentation"><div class="modal svelte-1lrfye2" role="dialog" aria-modal="true" aria-label="Editar mapa"><header><h2 class="svelte-1lrfye2">Editar mapa</h2></header> <label class="field svelte-1lrfye2" for="edit-map-title">Nome</label> <input id="edit-map-title" type="text" maxlength="200"${attr("value", title)} class="svelte-1lrfye2"/> <label class="field svelte-1lrfye2" for="edit-map-description">Descrição</label> <textarea id="edit-map-description" rows="3" maxlength="2000" class="svelte-1lrfye2">`);
		const $$body = escape_html(description);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea> <p class="counter svelte-1lrfye2">${escape_html(description.trim().length)} / 2000</p> <label class="check svelte-1lrfye2" for="edit-map-starred"><input id="edit-map-starred" type="checkbox"${attr("checked", starred, true)} class="svelte-1lrfye2"/> Favorito</label> <label class="field svelte-1lrfye2" for="edit-map-folder">Pasta</label> `);
		$$renderer.select({
			id: "edit-map-folder",
			value: folderId,
			class: ""
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(folders);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let folder = each_array[$$index];
				$$renderer.option({ value: folder.id }, ($$renderer) => {
					$$renderer.push(`${escape_html(folder.name)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
		}, "svelte-1lrfye2");
		$$renderer.push(` `);
		if (sameFolder()) $$renderer.push(`<!--[0--><p class="hint svelte-1lrfye2">Este mapa já está nesta pasta.</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <fieldset class="field svelte-1lrfye2"><legend class="field-legend svelte-1lrfye2">Cor</legend> <div class="palette svelte-1lrfye2" role="radiogroup" aria-label="Cor do mapa"><button type="button"${attr_class("swatch svelte-1lrfye2", void 0, { "selected": true })} aria-label="Sem cor"${attr("aria-pressed", true)} title="Sem cor"><span class="swatch-none svelte-1lrfye2" aria-hidden="true"></span></button> <!--[-->`);
		const each_array_1 = ensure_array_like(MAP_COLORS);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let preset = each_array_1[$$index_1];
			$$renderer.push(`<button type="button"${attr_class("swatch svelte-1lrfye2", void 0, { "selected": color === preset })}${attr("aria-label", `Cor ${stringify(preset)}`)}${attr("aria-pressed", color === preset)}${attr("title", preset)}${attr_style(`background-color: ${stringify(preset)};`)}></button>`);
		}
		$$renderer.push(`<!--]--> <label${attr_class("swatch swatch-custom svelte-1lrfye2", void 0, { "selected": isCustomColor() })}${attr("title", isCustomColor() ? `Cor personalizada (${color})` : "Cor personalizada")} aria-label="Cor personalizada"${attr_style(isCustomColor() ? `background-color: ${color};` : void 0)}><span aria-hidden="true" class="swatch-custom-plus svelte-1lrfye2">+</span> <input id="edit-map-color" type="color" class="swatch-custom-input svelte-1lrfye2"${attr("value", "#3b82f6")} aria-label="Escolher cor personalizada"/></label></div></fieldset> <footer class="svelte-1lrfye2"><div class="danger-zone svelte-1lrfye2"><button type="button"${attr_class("btn-danger btn-delete svelte-1lrfye2", void 0, { "btn-confirm": confirmDelete })}${attr("aria-label", `Excluir mapa ${map.title}`)}>${escape_html("Excluir")}</button></div> <div class="actions svelte-1lrfye2"><button type="button" class="btn-secondary svelte-1lrfye2">Cancelar</button> <button type="button" class="btn-primary svelte-1lrfye2">Salvar</button></div></footer></div></div>`);
	});
}
// src/routes/folder/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const id = derived(() => page.params.id ?? "");
		const folder = derived(() => getFolderById(id()));
		const list = derived(() => mapsByFolder(id()));
		const notFound = derived(() => !folder() || folder().deletedAt !== null);
		let editingMapId = null;
		let isCreating = false;
		let dropIndex = null;
		let draggingId = null;
		const editingMap = derived(() => list().find((map) => map.id === editingMapId) ?? null);
		const folders = derived(getActiveFolders);
		function openEdit(mapId) {
			editingMapId = mapId;
		}
		function handleDuplicate(mapId) {
			duplicateMap(mapId);
		}
		function closeEdit() {
			editingMapId = null;
		}
		function closeCreate() {
			isCreating = false;
		}
		$$renderer.push(`<div class="page">`);
		if (notFound()) {
			$$renderer.push("<!--[0-->");
			EmptyState($$renderer, {
				title: "Pasta não encontrada",
				hint: "Verifique o endereço ou volte para Mapas."
			});
		} else {
			$$renderer.push(`<!--[-1--><div class="page-header"><div class="page-header-text min-w-0"><h1 tabindex="-1">${escape_html(folder()?.name ?? "")}</h1> <p>Mapas desta pasta</p></div> <div class="page-actions"><button type="button" class="btn-primary" aria-label="Criar novo mapa nesta pasta"><span aria-hidden="true">＋</span> Novo mapa</button></div></div> `);
			if (list().length > 0) {
				$$renderer.push(`<!--[0--><div role="list" class="drop-grid page-grid svelte-twcb5d"><!--[-->`);
				const each_array = ensure_array_like(list());
				for (let i = 0, $$length = each_array.length; i < $$length; i++) {
					let map = each_array[i];
					$$renderer.push(`<div role="listitem" data-drop-wrap=""${attr("data-map-id", map.id)}${attr_class("drop-wrap svelte-twcb5d", void 0, {
						"is-active": dropIndex === i,
						"is-before": dropIndex === i && true,
						"is-after": dropIndex === i && false,
						"is-source": draggingId === map.id
					})}>`);
					if (dropIndex === i && true) $$renderer.push(`<!--[0--><div data-testid="drop-indicator" aria-hidden="true" class="drop-indicator drop-indicator--before svelte-twcb5d"></div>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> `);
					MapCard($$renderer, {
						map,
						onEdit: openEdit,
						onDuplicate: handleDuplicate,
						isDragging: draggingId === map.id
					});
					$$renderer.push(`<!----> `);
					$$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else {
				$$renderer.push(`<!--[-1--><div class="empty-wrap">`);
				EmptyState($$renderer, {
					title: "Nenhum mapa nesta pasta",
					hint: "Os mapas desta pasta aparecem aqui."
				});
				$$renderer.push(`<!----></div>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (editingMap()) {
			$$renderer.push("<!--[0-->");
			EditMapModal($$renderer, {
				map: editingMap(),
				folders: folders(),
				onClose: closeEdit
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (isCreating && !notFound()) {
			$$renderer.push("<!--[0-->");
			CreateMapModal($$renderer, {
				folderId: id(),
				folders: folders(),
				onClose: closeCreate
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map