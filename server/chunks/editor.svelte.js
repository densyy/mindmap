import { a as derived } from "./server2.js";
import "@dagrejs/dagre";
// src/lib/utils/storage.ts
function safeStorage() {
	return null;
}
// node_modules/svelte/src/reactivity/index-server.js
var SvelteDate = globalThis.Date;
var SvelteSet = globalThis.Set;
var SvelteMap = globalThis.Map;
globalThis.URL;
globalThis.URLSearchParams;
var MediaQuery = class {
	current;
	/**
	* @param {string} query
	* @param {boolean} [matches]
	*/
	constructor(query, matches = false) {
		this.current = matches;
	}
};
// src/lib/utils/color.ts
var HEX_6 = /^#[0-9a-fA-F]{6}$/;
function isHexColor(value) {
	return typeof value === "string" && HEX_6.test(value);
}
// src/lib/utils/persistence.ts
var STORAGE_KEY = "xmind-v1";
var LAYOUTS = /* @__PURE__ */ new Set([
	"balanced",
	"right",
	"tree"
]);
var UNSAFE_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
function isPlainObject(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	return Object.getPrototypeOf(value) === Object.prototype;
}
function isShortString(value, max, allowEmpty) {
	if (typeof value !== "string") return false;
	if (!allowEmpty && value.length === 0) return false;
	return value.length <= max;
}
function isBorderWidthValue(value) {
	return value === 0 || value === 1 || value === 2 || value === 3;
}
function isBlockStyle(value) {
	if (!isPlainObject(value)) return false;
	return isHexColor(value.backgroundColor) && isHexColor(value.textColor) && isHexColor(value.borderColor) && isBorderWidthValue(value.borderWidth);
}
function isStringArray(value, max) {
	if (!Array.isArray(value) || value.length > max) return false;
	return value.every((entry) => typeof entry === "string" && entry.length > 0 && entry.length <= 200);
}
function isBlock(value) {
	if (!isPlainObject(value)) return false;
	if (!isShortString(value.id, 200, false)) return false;
	if (typeof value.text !== "string" || value.text.length > 2e3) return false;
	const parentId = value.parentId;
	if (!(parentId === null || typeof parentId === "string" && parentId.length <= 200)) return false;
	if (!isStringArray(value.childrenIds, 2e3)) return false;
	if (!isBlockStyle(value.style)) return false;
	return typeof value.collapsed === "boolean";
}
function isBlocksRecord(value) {
	if (!isPlainObject(value)) return false;
	const keys = Object.keys(value);
	if (keys.length > 2e3) return false;
	for (const key of keys) {
		if (UNSAFE_KEYS.has(key)) return false;
		if (key.length === 0 || key.length > 200) return false;
		if (!isBlock(value[key])) return false;
	}
	return true;
}
function isOptionalHexColor(value) {
	return value === void 0 || isHexColor(value);
}
function isMindMap(value) {
	if (!isPlainObject(value)) return false;
	if (!isShortString(value.id, 200, false)) return false;
	if (typeof value.title !== "string" || value.title.length > 200) return false;
	if (typeof value.folderId !== "string" || value.folderId.length > 200) return false;
	if (typeof value.layout !== "string" || !LAYOUTS.has(value.layout)) return false;
	if (!isShortString(value.rootBlockId, 200, false)) return false;
	if (!isBlocksRecord(value.blocks)) return false;
	if (typeof value.starred !== "boolean") return false;
	if (!isOptionalHexColor(value.color)) return false;
	const description = value.description;
	if (description !== void 0 && (typeof description !== "string" || description.length > 2e3)) return false;
	if (typeof value.createdAt !== "string" || typeof value.updatedAt !== "string") return false;
	const deletedAt = value.deletedAt;
	if (!(deletedAt === null || typeof deletedAt === "string")) return false;
	return true;
}
function isFolder(value) {
	if (!isPlainObject(value)) return false;
	if (!isShortString(value.id, 200, false)) return false;
	if (typeof value.name !== "string" || value.name.length > 200) return false;
	if (!isOptionalHexColor(value.color)) return false;
	if (typeof value.createdAt !== "string") return false;
	const deletedAt = value.deletedAt;
	if (!(deletedAt === null || typeof deletedAt === "string")) return false;
	return true;
}
function isPersistedState(value) {
	if (!isPlainObject(value)) return false;
	const maps = value.maps;
	const folders = value.folders;
	const currentMapId = value.currentMapId;
	if (!Array.isArray(maps) || maps.length > 500) return false;
	if (!Array.isArray(folders) || folders.length > 500) return false;
	if (!(currentMapId === null || typeof currentMapId === "string" && currentMapId.length <= 200)) return false;
	const mapThemes = value.mapThemes;
	if (mapThemes !== void 0 && !isMapThemes(mapThemes)) return false;
	return maps.every(isMindMap) && folders.every(isFolder);
}
function isMapThemes(value) {
	if (!isPlainObject(value)) return false;
	for (const [key, entry] of Object.entries(value)) {
		if (UNSAFE_KEYS.has(key)) return false;
		if (key.length === 0 || key.length > 200) return false;
		if (typeof entry !== "string" || entry.length === 0 || entry.length > 200) return false;
	}
	return true;
}
// src/lib/utils/indexeddb.ts
var IDB_DB_NAME = "xmind-db";
var IDB_STORE = "entity-colors";
var IDB_APP_STORE = "app-state";
var IDB_APP_KEY = "xmind-v1";
function factory() {
	return null;
}
function closeQuietly(db) {
	try {
		db.close();
	} catch {}
}
function openDb() {
	const f = factory();
	if (!f) return Promise.resolve(null);
	return new Promise((resolve) => {
		let req;
		try {
			req = f.open(IDB_DB_NAME, 2);
		} catch {
			resolve(null);
			return;
		}
		req.onupgradeneeded = () => {
			try {
				const db = req.result;
				if (!db.objectStoreNames.contains("entity-colors")) db.createObjectStore(IDB_STORE, { keyPath: "id" });
				if (!db.objectStoreNames.contains("app-state")) db.createObjectStore(IDB_APP_STORE, { keyPath: "key" });
			} catch {}
		};
		req.onsuccess = () => resolve(req.result ?? null);
		req.onerror = () => resolve(null);
		req.onblocked = () => resolve(null);
	});
}
function openTransaction(db, storeName, mode) {
	try {
		return db.transaction(storeName, mode);
	} catch {
		return null;
	}
}
function withStoreIn(storeName, mode, run) {
	return openDb().then((db) => new Promise((resolve) => {
		if (!db) {
			resolve();
			return;
		}
		const tx = openTransaction(db, storeName, mode);
		if (!tx) {
			closeQuietly(db);
			resolve();
			return;
		}
		tx.oncomplete = () => {
			closeQuietly(db);
			resolve();
		};
		tx.onerror = () => {
			closeQuietly(db);
			resolve();
		};
		tx.onabort = () => {
			closeQuietly(db);
			resolve();
		};
		try {
			run(tx.objectStore(storeName));
		} catch {
			try {
				tx.abort();
			} catch {
				resolve();
			}
		}
	}));
}
async function saveAppStateToIdb(state) {
	if (!isPersistedState(state)) return;
	let snapshot;
	try {
		snapshot = JSON.parse(JSON.stringify(state));
	} catch {
		return;
	}
	if (!isPersistedState(snapshot)) return;
	const record = {
		key: IDB_APP_KEY,
		state: snapshot,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await withStoreIn(IDB_APP_STORE, "readwrite", (store) => {
		try {
			store.put(record);
		} catch {}
	});
}
// src/lib/utils/block-tree.ts
function cloneBlockDeep(block) {
	return {
		...block,
		childrenIds: [...block.childrenIds],
		style: { ...block.style }
	};
}
function remapBlocks(source, ids, idByOld, keepUnmappedChildren) {
	const clones = {};
	for (const oldId of ids) {
		const origin = source[oldId];
		if (!origin) continue;
		const nextId = idByOld.get(oldId);
		if (!nextId) continue;
		const childrenIds = keepUnmappedChildren ? origin.childrenIds.map((childId) => idByOld.get(childId) ?? childId) : origin.childrenIds.flatMap((childId) => {
			const mapped = idByOld.get(childId);
			return mapped === void 0 ? [] : [mapped];
		});
		clones[nextId] = {
			...origin,
			id: nextId,
			parentId: origin.parentId ? idByOld.get(origin.parentId) ?? null : null,
			childrenIds,
			style: { ...origin.style }
		};
	}
	return clones;
}
// src/lib/utils/debounce.ts
function createDebounce(callback, delay) {
	let timer = null;
	function clear() {
		if (timer !== null) {
			clearTimeout(timer);
			timer = null;
		}
	}
	return {
		schedule() {
			clear();
			timer = setTimeout(() => {
				timer = null;
				callback();
			}, delay);
		},
		flush() {
			if (timer === null) return;
			clear();
			callback();
		},
		cancel() {
			clear();
		},
		hasPending() {
			return timer !== null;
		}
	};
}
// src/lib/utils/history.ts
function cloneBlocks(blocks) {
	const next = {};
	for (const [id, block] of Object.entries(blocks)) next[id] = cloneBlockDeep(block);
	return next;
}
function snapshotsEqual(a, b) {
	const aIds = Object.keys(a);
	const bIds = Object.keys(b);
	if (aIds.length !== bIds.length) return false;
	for (const id of aIds) {
		const left = a[id];
		const right = b[id];
		if (!left || !right) return false;
		if (JSON.stringify(left) !== JSON.stringify(right)) return false;
	}
	return true;
}
// src/lib/themes/mindmap-themes.ts
var MINDMAP_THEMES = [
	{
		id: "claro",
		name: "Claro",
		description: "Fundo branco com azul suave, padrão atual do app",
		edgeColor: "#64748b",
		stylesByRole: {
			root: {
				backgroundColor: "#dbeafe",
				textColor: "#1e3a8a",
				borderColor: "#3b82f6",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#ffffff",
				textColor: "#1a1a1a",
				borderColor: "#e5e7eb",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#f3f4f6",
				textColor: "#1a1a1a",
				borderColor: "#d1d5db",
				borderWidth: 1
			}
		}
	},
	{
		id: "escuro",
		name: "Escuro",
		description: "Alto contraste para leitura noturna",
		edgeColor: "#64748b",
		stylesByRole: {
			root: {
				backgroundColor: "#1e293b",
				textColor: "#f8fafc",
				borderColor: "#38bdf8",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#334155",
				textColor: "#f1f5f9",
				borderColor: "#475569",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#0f172a",
				textColor: "#e2e8f0",
				borderColor: "#64748b",
				borderWidth: 1
			}
		}
	},
	{
		id: "oceano",
		name: "Oceano",
		description: "Tons de azul e ciano, frio e calmo",
		edgeColor: "#0284c7",
		stylesByRole: {
			root: {
				backgroundColor: "#0c4a6e",
				textColor: "#ffffff",
				borderColor: "#0284c7",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#e0f2fe",
				textColor: "#0c4a6e",
				borderColor: "#0284c7",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#f0f9ff",
				textColor: "#164e63",
				borderColor: "#7dd3fc",
				borderWidth: 1
			}
		}
	},
	{
		id: "floresta",
		name: "Floresta",
		description: "Verdes naturais, raiz escura com texto branco",
		edgeColor: "#16a34a",
		stylesByRole: {
			root: {
				backgroundColor: "#14532d",
				textColor: "#ffffff",
				borderColor: "#16a34a",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#dcfce7",
				textColor: "#14532d",
				borderColor: "#16a34a",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#f0fdf4",
				textColor: "#1a2e1a",
				borderColor: "#86efac",
				borderWidth: 1
			}
		}
	},
	{
		id: "por-do-sol",
		name: "Pôr-do-sol",
		description: "Laranjas quentes, energia e destaque",
		edgeColor: "#ea580c",
		stylesByRole: {
			root: {
				backgroundColor: "#7c2d12",
				textColor: "#ffffff",
				borderColor: "#ea580c",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#ffedd5",
				textColor: "#7c2d12",
				borderColor: "#f97316",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#fff7ed",
				textColor: "#431407",
				borderColor: "#fdba74",
				borderWidth: 1
			}
		}
	},
	{
		id: "violeta",
		name: "Violeta",
		description: "Roxos criativos, contraste alto nos três papéis",
		edgeColor: "#8b5cf6",
		stylesByRole: {
			root: {
				backgroundColor: "#4c1d95",
				textColor: "#ffffff",
				borderColor: "#8b5cf6",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#ede9fe",
				textColor: "#4c1d95",
				borderColor: "#8b5cf6",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#f5f3ff",
				textColor: "#2e1065",
				borderColor: "#c4b5fd",
				borderWidth: 1
			}
		}
	},
	{
		id: "mel",
		name: "Mel",
		description: "Amarelos quentes de mel e palha",
		edgeColor: "#ca8a04",
		stylesByRole: {
			root: {
				backgroundColor: "#713f12",
				textColor: "#ffffff",
				borderColor: "#ca8a04",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#fef9c3",
				textColor: "#713f12",
				borderColor: "#ca8a04",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#fefce8",
				textColor: "#422006",
				borderColor: "#fde68a",
				borderWidth: 1
			}
		}
	},
	{
		id: "bordo",
		name: "Bordô",
		description: "Vermelhos vinho, elegante e marcante",
		edgeColor: "#dc2626",
		stylesByRole: {
			root: {
				backgroundColor: "#7f1d1d",
				textColor: "#ffffff",
				borderColor: "#dc2626",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#fee2e2",
				textColor: "#7f1d1d",
				borderColor: "#dc2626",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#fef2f2",
				textColor: "#450a0a",
				borderColor: "#fca5a5",
				borderWidth: 1
			}
		}
	},
	{
		id: "petroleo",
		name: "Petróleo",
		description: "Verde-azulados profundos, técnico e calmo",
		edgeColor: "#0f766e",
		stylesByRole: {
			root: {
				backgroundColor: "#134e4a",
				textColor: "#ffffff",
				borderColor: "#0f766e",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#ccfbf1",
				textColor: "#134e4a",
				borderColor: "#0f766e",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#f0fdfa",
				textColor: "#042f2e",
				borderColor: "#5eead4",
				borderWidth: 1
			}
		}
	},
	{
		id: "rosa",
		name: "Rosa",
		description: "Rosados suaves com raiz intensa",
		edgeColor: "#db2777",
		stylesByRole: {
			root: {
				backgroundColor: "#831843",
				textColor: "#ffffff",
				borderColor: "#db2777",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#fce7f3",
				textColor: "#831843",
				borderColor: "#db2777",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#fdf2f8",
				textColor: "#500724",
				borderColor: "#f9a8d4",
				borderWidth: 1
			}
		}
	},
	{
		id: "areia",
		name: "Areia",
		description: "Neutros quentes de pedra e areia",
		edgeColor: "#a8a29e",
		stylesByRole: {
			root: {
				backgroundColor: "#44403c",
				textColor: "#ffffff",
				borderColor: "#a8a29e",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#f5f5f4",
				textColor: "#1c1917",
				borderColor: "#a8a29e",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#fafaf9",
				textColor: "#292524",
				borderColor: "#d6d3d1",
				borderWidth: 1
			}
		}
	},
	{
		id: "creme",
		name: "Creme",
		description: "Claro quente de papel e manteiga",
		edgeColor: "#d97706",
		stylesByRole: {
			root: {
				backgroundColor: "#fde68d",
				textColor: "#451a03",
				borderColor: "#d97706",
				borderWidth: 2
			},
			primary: {
				backgroundColor: "#fffbeb",
				textColor: "#78350f",
				borderColor: "#d97706",
				borderWidth: 1
			},
			leaf: {
				backgroundColor: "#ffffff",
				textColor: "#1c1917",
				borderColor: "#fde68d",
				borderWidth: 1
			}
		}
	}
];
var DEFAULT_THEME_ID = "claro";
function getThemeById(id) {
	return MINDMAP_THEMES.find((theme) => theme.id === id) ?? null;
}
function isThemeId(value) {
	return typeof value === "string" && MINDMAP_THEMES.some((theme) => theme.id === value);
}
function roleForDepth(depth) {
	if (depth <= 0) return "root";
	if (depth === 1) return "primary";
	return "leaf";
}
function getStyleForDepth(theme, depth) {
	return { ...theme.stylesByRole[roleForDepth(depth)] };
}
var BLOCK_SCALE_CHILD = 1.3;
var BLOCK_SCALE_GRANDCHILD = .9;
function scaleForDepth(depth) {
	if (depth <= 0) return 2;
	if (depth === 1) return BLOCK_SCALE_CHILD;
	return BLOCK_SCALE_GRANDCHILD;
}
// src/lib/stores/editor.svelte.ts
var DEMO_MAP_ID = "demo";
var POSITIONS = {
	"demo-root": {
		x: 0,
		y: 160
	},
	"demo-a": {
		x: 320,
		y: 0
	},
	"demo-b": {
		x: 320,
		y: 160
	},
	"demo-c": {
		x: 320,
		y: 320
	}
};
var currentMap = {
	id: DEMO_MAP_ID,
	title: "Mapa demo",
	folderId: "p1",
	layout: "right",
	rootBlockId: "demo-root",
	blocks: {
		"demo-root": {
			id: "demo-root",
			text: "Mapa demo",
			parentId: null,
			childrenIds: [
				"demo-a",
				"demo-b",
				"demo-c"
			],
			style: {
				backgroundColor: "#dbeafe",
				textColor: "#1a1a1a",
				borderColor: "#3b82f6",
				borderWidth: 2
			},
			collapsed: false
		},
		"demo-a": {
			id: "demo-a",
			text: "Ideia A",
			parentId: "demo-root",
			childrenIds: [],
			style: {
				backgroundColor: "#dcfce7",
				textColor: "#1a1a1a",
				borderColor: "#22c55e",
				borderWidth: 1
			},
			collapsed: false
		},
		"demo-b": {
			id: "demo-b",
			text: "Ideia B",
			parentId: "demo-root",
			childrenIds: [],
			style: {
				backgroundColor: "#fef3c7",
				textColor: "#1a1a1a",
				borderColor: "#f59e0b",
				borderWidth: 0
			},
			collapsed: false
		},
		"demo-c": {
			id: "demo-c",
			text: "Ideia C",
			parentId: "demo-root",
			childrenIds: [],
			style: {
				backgroundColor: "#fce7f3",
				textColor: "#1a1a1a",
				borderColor: "#ec4899",
				borderWidth: 1
			},
			collapsed: false
		}
	},
	starred: false,
	createdAt: "2026-11-23T10:00:00.000Z",
	updatedAt: "2026-11-23T10:00:00.000Z",
	deletedAt: null
};
function registerPersistProvider(provider) {}
var persistDebounced = createDebounce(() => {}, 1e3);
function scheduleSave() {
	persistDebounced.schedule();
}
var undoEntries = [];
var redoEntries = [];
function captureEntry() {
	if (!currentMap) return null;
	return {
		blocks: cloneBlocks(currentMap.blocks),
		themeId: mapThemes[currentMap.id]
	};
}
function pushEntry(entry) {
	const top = undoEntries[undoEntries.length - 1];
	if (top && snapshotsEqual(top.blocks, entry.blocks) && top.themeId === entry.themeId) return;
	undoEntries.push(entry);
	if (undoEntries.length > 50) undoEntries.shift();
	redoEntries.length = 0;
}
function clearHistory() {
	undoEntries.length = 0;
	redoEntries.length = 0;
}
function canUndo() {
	return currentMap !== null && undoEntries.length > 0;
}
function canRedo() {
	return currentMap !== null && redoEntries.length > 0;
}
function pruneSelection(isGone) {
	if (selectedIds !== null) {
		const remaining = selectedIds.filter((selected) => !isGone(selected));
		if (remaining.length === 0) {
			selectedIds = null;
			selectedId = null;
		} else if (remaining.length === 1) {
			selectedIds = null;
			selectedId = remaining[0];
		} else {
			selectedIds = remaining;
			if (selectedId !== null && isGone(selectedId)) selectedId = remaining[0];
		}
		return;
	}
	if (selectedId !== null && isGone(selectedId)) selectedId = null;
}
function clearSelection() {
	selectedId = null;
	selectedIds = null;
}
function retainSelection(blocks) {
	pruneSelection((id) => !blocks[id]);
}
function restoreEntry(entry) {
	if (!currentMap) return;
	const cloned = cloneBlocks(entry.blocks);
	currentMap = touchMap({
		...currentMap,
		blocks: cloned
	});
	setCurrentThemeId(entry.themeId);
	retainSelection(cloned);
	scheduleSave();
}
var mapThemes = {};
function getMapThemes() {
	return { ...mapThemes };
}
function setMapThemesFromRestore(themes) {
	if (!themes) {
		mapThemes = {};
		return;
	}
	const next = {};
	for (const [mapId, themeId] of Object.entries(themes)) if (isThemeId(themeId)) next[mapId] = themeId;
	mapThemes = next;
}
function getActiveThemeId() {
	if (!currentMap) return DEFAULT_THEME_ID;
	const stored = mapThemes[currentMap.id];
	return stored !== void 0 && isThemeId(stored) ? stored : DEFAULT_THEME_ID;
}
function setCurrentThemeId(themeId) {
	if (!currentMap) return;
	if (themeId === void 0) {
		if (currentMap.id in mapThemes) {
			const next = { ...mapThemes };
			delete next[currentMap.id];
			mapThemes = next;
		}
		return;
	}
	mapThemes = {
		...mapThemes,
		[currentMap.id]: themeId
	};
}
function persistNow() {
	return true;
}
function applyThemeToEmptyMap(theme, previous) {
	const map = currentMap;
	if (!map) return {
		ok: false,
		themeName: theme.name,
		count: 0
	};
	const prevThemeId = mapThemes[map.id];
	setCurrentThemeId(theme.id);
	if (!persistNow()) {
		setCurrentThemeId(prevThemeId);
		return {
			ok: false,
			themeName: theme.name,
			count: 0
		};
	}
	if (previous) pushEntry(previous);
	scheduleSave();
	return {
		ok: true,
		themeName: theme.name,
		count: 0
	};
}
function applyTheme(themeId) {
	const theme = getThemeById(themeId);
	if (!currentMap || !theme) return {
		ok: false,
		themeName: theme?.name ?? themeId,
		count: 0
	};
	const previous = captureEntry();
	const ids = Object.keys(currentMap.blocks);
	if (ids.length === 0) return applyThemeToEmptyMap(theme, previous);
	const depths = depthsOfBlocks(currentMap);
	const nextBlocks = { ...currentMap.blocks };
	for (const id of ids) {
		const target = nextBlocks[id];
		if (!target) continue;
		nextBlocks[id] = {
			...target,
			style: getStyleForDepth(theme, depths.get(id) ?? 0)
		};
	}
	currentMap = touchMap({
		...currentMap,
		blocks: nextBlocks
	});
	setCurrentThemeId(theme.id);
	if (!persistNow()) {
		if (previous) restoreEntry(previous);
		return {
			ok: false,
			themeName: theme.name,
			count: 0
		};
	}
	if (previous) pushEntry(previous);
	scheduleSave();
	return {
		ok: true,
		themeName: theme.name,
		count: ids.length
	};
}
var selectedId = null;
var selectedIds = null;
function touchMap(map) {
	return {
		...map,
		updatedAt: new SvelteDate().toISOString()
	};
}
function depthsOfBlocks(map) {
	const depths = new SvelteMap();
	const rootId = map.rootBlockId;
	if (!map.blocks[rootId]) {
		for (const id of Object.keys(map.blocks)) if (!depths.has(id)) depths.set(id, 0);
		return depths;
	}
	depths.set(rootId, 0);
	const queue = [rootId];
	let head = 0;
	while (head < queue.length) {
		const current = queue[head++];
		const depth = depths.get(current) ?? 0;
		const block = map.blocks[current];
		if (!block) continue;
		for (const childId of block.childrenIds) {
			if (depths.has(childId) || !map.blocks[childId]) continue;
			depths.set(childId, depth + 1);
			queue.push(childId);
		}
	}
	for (const id of Object.keys(map.blocks)) if (!depths.has(id)) depths.set(id, 0);
	return depths;
}
var nodes = derived(() => {
	if (!currentMap) return [];
	const depths = depthsOfBlocks(currentMap);
	return Object.values(currentMap.blocks).map((block) => {
		const depth = depths.get(block.id) ?? 0;
		return {
			id: block.id,
			type: "mindBlock",
			position: POSITIONS[block.id] ?? {
				x: 0,
				y: 0
			},
			data: {
				block,
				depth,
				blockScale: scaleForDepth(depth)
			}
		};
	});
});
function childEdges(block, blocks) {
	const out = [];
	for (const childId of block.childrenIds) if (blocks[childId]) out.push({
		id: `e-${block.id}-${childId}`,
		source: block.id,
		target: childId,
		type: "smoothstep"
	});
	return out;
}
var edges = derived(() => {
	if (!currentMap) return [];
	const result = [];
	for (const block of Object.values(currentMap.blocks)) result.push(...childEdges(block, currentMap.blocks));
	return result;
});
function getCurrentMap() {
	return currentMap;
}
function clearCurrentMapIfPurged(purgedIds) {
	if (!currentMap) return;
	if (purgedIds.has(currentMap.id) || currentMap.deletedAt !== null) {
		currentMap = null;
		clearSelection();
	}
}
function setCurrentMapForRestore(map) {
	currentMap = map;
	clearHistory();
	clearSelection();
}
function getCurrentLayout() {
	return currentMap ? currentMap.layout : null;
}
function setLayout(layout) {
	if (!currentMap) return;
	currentMap = {
		...currentMap,
		layout,
		updatedAt: new SvelteDate().toISOString()
	};
	scheduleSave();
}
function getSelectedId() {
	return selectedId;
}
function getSelectedIds() {
	if (selectedIds !== null) return [...selectedIds];
	return selectedId ? [selectedId] : [];
}
function selectBlock(id) {
	if (!currentMap || !currentMap.blocks[id]) return;
	selectedId = id;
	selectedIds = null;
}
function selectBlocks(ids) {
	if (!currentMap) return;
	const valid = ids.filter((id) => currentMap?.blocks[id]);
	if (valid.length === 0) {
		selectedId = null;
		selectedIds = null;
		return;
	}
	if (valid.length === 1) {
		selectedId = valid[0];
		selectedIds = null;
		return;
	}
	selectedIds = [...valid];
	selectedId = valid[0];
}
function deselect() {
	clearSelection();
}
function getNodes() {
	return nodes();
}
function getEdges() {
	return edges();
}
export { safeStorage as A, saveAppStateToIdb as C, SvelteDate as D, MediaQuery as E, SvelteMap as O, remapBlocks as S, isPersistedState as T, selectBlocks as _, deselect as a, setMapThemesFromRestore as b, getCurrentMap as c, getNodes as d, getSelectedId as f, selectBlock as g, scheduleSave as h, clearCurrentMapIfPurged as i, SvelteSet as k, getEdges as l, registerPersistProvider as m, canRedo as n, getActiveThemeId as o, getSelectedIds as p, canUndo as r, getCurrentLayout as s, applyTheme as t, getMapThemes as u, setCurrentMapForRestore as v, STORAGE_KEY as w, MINDMAP_THEMES as x, setLayout as y };

//# sourceMappingURL=editor.svelte.js.map