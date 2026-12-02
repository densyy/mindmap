import { _ as attr, a as derived, n as attr_style, s as ensure_array_like, t as attr_class, u as stringify, w as escape_html } from "./server2.js";
import { t as FOLDER_COLORS } from "./dashboard.svelte.js";
// src/lib/components/dashboard/EditFolderModal.svelte
function EditFolderModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { folder, onClose } = $$props;
		let name = "";
		let color = "";
		let confirmDelete = false;
		const isCustomColor = derived(() => false);
		$$renderer.push(`<div class="modal-backdrop svelte-1o96ywa" role="presentation"><div class="modal svelte-1o96ywa" role="dialog" aria-modal="true" aria-label="Editar pasta"><header><h2 class="svelte-1o96ywa">Editar pasta</h2></header> <label class="field svelte-1o96ywa" for="edit-folder-name">Nome</label> <input id="edit-folder-name" type="text" maxlength="200"${attr("value", name)} class="svelte-1o96ywa"/> <fieldset class="field svelte-1o96ywa"><legend class="field-legend svelte-1o96ywa">Cor</legend> <div class="palette svelte-1o96ywa" role="radiogroup" aria-label="Cor da pasta"><button type="button"${attr_class("swatch svelte-1o96ywa", void 0, { "selected": true })} aria-label="Sem cor"${attr("aria-pressed", true)} title="Sem cor"><span class="swatch-none svelte-1o96ywa" aria-hidden="true"></span></button> <!--[-->`);
		const each_array = ensure_array_like(FOLDER_COLORS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let preset = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class("swatch svelte-1o96ywa", void 0, { "selected": color === preset })}${attr("aria-label", `Cor ${stringify(preset)}`)}${attr("aria-pressed", color === preset)}${attr("title", preset)}${attr_style(`background-color: ${stringify(preset)};`)}></button>`);
		}
		$$renderer.push(`<!--]--> <label${attr_class("swatch swatch-custom svelte-1o96ywa", void 0, { "selected": isCustomColor() })}${attr("title", isCustomColor() ? `Cor personalizada (${color})` : "Cor personalizada")} aria-label="Cor personalizada"${attr_style(isCustomColor() ? `background-color: ${color};` : void 0)}><span aria-hidden="true" class="swatch-custom-plus svelte-1o96ywa">+</span> <input id="edit-folder-color" type="color" class="swatch-custom-input svelte-1o96ywa"${attr("value", "#3b82f6")} aria-label="Escolher cor personalizada"/></label></div></fieldset> <footer class="svelte-1o96ywa"><div class="danger-zone svelte-1o96ywa"><button type="button"${attr_class("btn-danger btn-delete svelte-1o96ywa", void 0, { "btn-confirm": confirmDelete })}${attr("aria-label", `Excluir pasta ${folder.name}`)}>${escape_html("Excluir")}</button></div> <div class="actions svelte-1o96ywa"><button type="button" class="btn-secondary svelte-1o96ywa">Cancelar</button> <button type="button" class="btn-primary svelte-1o96ywa">Salvar</button></div></footer></div></div>`);
	});
}
export { EditFolderModal as default };

//# sourceMappingURL=EditFolderModal.js.map