import "./server2.js";
import { D as SvelteDate, O as SvelteMap, S as remapBlocks, c as getCurrentMap, h as scheduleSave, i as clearCurrentMapIfPurged, k as SvelteSet, m as registerPersistProvider, u as getMapThemes } from "./editor.svelte.js";
// src/lib/stores/dashboard.svelte.ts
var folders = [];
var maps = [];
function getActiveFolders() {
	return folders.filter((f) => f.deletedAt === null);
}
function getFavoriteMaps() {
	return maps.filter((m) => m.starred && m.deletedAt === null);
}
function getTrashedItems() {
	return maps.filter((m) => m.deletedAt !== null);
}
function getTrashedFolders() {
	return folders.filter((f) => f.deletedAt !== null);
}
function emptyTrash() {
	const purgedMapIds = new SvelteSet(maps.filter((m) => m.deletedAt !== null).map((m) => m.id));
	maps = maps.filter((m) => m.deletedAt === null);
	folders = folders.filter((f) => f.deletedAt === null);
	clearCurrentMapIfPurged(purgedMapIds);
	scheduleSave();
}
function mapsByFolder(id) {
	return maps.filter((m) => m.folderId === id && m.deletedAt === null);
}
function getFolderById(id) {
	return folders.find((f) => f.id === id);
}
function resolveNextCurrent(state) {
	if (state.currentMapId === null) return null;
	return state.maps.find((entry) => entry.id === state.currentMapId) ?? null;
}
function buildRestoreSnapshot(state, nextCurrent) {
	const snapshot = {
		maps: [...state.maps],
		folders: [...state.folders],
		currentMapId: nextCurrent ? nextCurrent.id : null
	};
	if (state.mapThemes !== void 0) snapshot.mapThemes = { ...state.mapThemes };
	return snapshot;
}
function restoreFromBackup(state) {
	getCurrentMap();
	getMapThemes();
	buildRestoreSnapshot(state, resolveNextCurrent(state));
	return {
		ok: false,
		error: "Backup indisponível fora do navegador."
	};
}
function buildSnapshot() {
	const current = getCurrentMap();
	return {
		maps: current ? maps.some((entry) => entry.id === current.id) ? maps.map((entry) => entry.id === current.id ? current : entry) : [...maps, current] : [...maps],
		folders: [...folders],
		currentMapId: current ? current.id : null,
		mapThemes: getMapThemes()
	};
}
registerPersistProvider(buildSnapshot);
function getBackupSnapshot() {
	return buildSnapshot();
}
var FOLDER_COLORS = [
	"#ef4444",
	"#f59e0b",
	"#10b981",
	"#3b82f6",
	"#8b5cf6",
	"#ec4899",
	"#14b8a6",
	"#6b7280"
];
var MAP_COLORS = FOLDER_COLORS;
function duplicateMap(id) {
	const source = maps.find((map) => map.id === id);
	if (!source || source.deletedAt !== null) return null;
	const idByOld = new SvelteMap();
	for (const oldId of Object.keys(source.blocks)) idByOld.set(oldId, crypto.randomUUID());
	const blocks = remapBlocks(source.blocks, Object.keys(source.blocks), idByOld, true);
	const nextRootId = idByOld.get(source.rootBlockId) ?? crypto.randomUUID();
	const now = new SvelteDate().toISOString();
	const copy = {
		...source,
		id: crypto.randomUUID(),
		title: `${source.title} (cópia)`,
		rootBlockId: nextRootId,
		blocks,
		createdAt: now,
		updatedAt: now,
		deletedAt: null
	};
	maps = [...maps, copy];
	scheduleSave();
	return copy;
}
export { getActiveFolders as a, getFolderById as c, mapsByFolder as d, restoreFromBackup as f, emptyTrash as i, getTrashedFolders as l, MAP_COLORS as n, getBackupSnapshot as o, duplicateMap as r, getFavoriteMaps as s, FOLDER_COLORS as t, getTrashedItems as u };

//# sourceMappingURL=dashboard.svelte.js.map