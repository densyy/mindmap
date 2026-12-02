import { _ as attr, a as derived, h as subscribe_to_store, s as ensure_array_like, w as escape_html, x as noop } from "../../../chunks/server2.js";
import "../../../chunks/index-server.js";
import { f as restoreFromBackup, o as getBackupSnapshot } from "../../../chunks/dashboard.svelte.js";
import { T as isPersistedState, w as STORAGE_KEY } from "../../../chunks/editor.svelte.js";
import { z } from "zod";
// node_modules/svelte/src/internal/client/reactivity/equality.js
/**
* @param {unknown} a
* @param {unknown} b
* @returns {boolean}
*/
function safe_not_equal(a, b) {
	return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
}
// src/lib/components/dashboard/ConfirmBackupImportModal.svelte
function ConfirmBackupImportModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { mapCount, folderCount, favoriteCount, trashedCount, onConfirm, onClose } = $$props;
		$$renderer.push(`<div class="modal-backdrop svelte-yg0etr" role="presentation"><div class="modal svelte-yg0etr" role="dialog" aria-modal="true" aria-label="Importar backup"><header><h2 class="svelte-yg0etr">Importar backup</h2></header> <p class="summary svelte-yg0etr">${escape_html(mapCount)} mapas, ${escape_html(folderCount)} pastas, ${escape_html(favoriteCount)} favoritos e ${escape_html(trashedCount)} na lixeira serão restaurados.</p> <p class="warning svelte-yg0etr">Esta ação substitui os dados atuais e não pode ser desfeita.</p> <footer class="svelte-yg0etr"><button type="button" class="btn-secondary svelte-yg0etr">Cancelar</button> <button type="button" class="btn-danger svelte-yg0etr">Confirmar</button></footer></div></div>`);
	});
}
// src/lib/utils/backup.ts
var BACKUP_VERSION = STORAGE_KEY;
function fail(kind, message) {
	return {
		ok: false,
		error: {
			kind,
			message
		}
	};
}
function isRecord(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	return Object.getPrototypeOf(value) === Object.prototype;
}
function exportBackup(state) {
	const file = {
		version: BACKUP_VERSION,
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		state
	};
	return JSON.stringify(file);
}
function parseBackup(raw) {
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return fail("json-invalido", "Arquivo inválido: o conteúdo não é um JSON válido.");
	}
	if (!isRecord(parsed)) return fail("esquema-invalido", "Backup inválido: o arquivo não tem o formato esperado.");
	if (parsed.version !== BACKUP_VERSION) return fail("versao-incompativel", `Versão incompatível: esperado "${BACKUP_VERSION}".`);
	if (!isRecord(parsed.state) || !isPersistedState(parsed.state)) return fail("esquema-invalido", "Backup inválido: o esquema do estado não é válido.");
	return {
		ok: true,
		state: parsed.state
	};
}
// src/lib/sync/sync-config.ts
var SYNC_REGION_IDS = [
	"frankfurt",
	"london",
	"new-york",
	"los-angeles",
	"singapore",
	"stockholm",
	"sao-paulo",
	"johannesburg",
	"sydney"
];
var SYNC_REGIONS = [
	{
		id: "frankfurt",
		label: "Frankfurt",
		host: "storage.bunnycdn.com"
	},
	{
		id: "london",
		label: "Londres",
		host: "uk.storage.bunnycdn.com"
	},
	{
		id: "new-york",
		label: "Nova York",
		host: "ny.storage.bunnycdn.com"
	},
	{
		id: "los-angeles",
		label: "Los Angeles",
		host: "la.storage.bunnycdn.com"
	},
	{
		id: "singapore",
		label: "Singapura",
		host: "sg.storage.bunnycdn.com"
	},
	{
		id: "stockholm",
		label: "Estocolmo",
		host: "se.storage.bunnycdn.com"
	},
	{
		id: "sao-paulo",
		label: "São Paulo",
		host: "br.storage.bunnycdn.com"
	},
	{
		id: "johannesburg",
		label: "Joanesburgo",
		host: "jh.storage.bunnycdn.com"
	},
	{
		id: "sydney",
		label: "Sydney",
		host: "syd.storage.bunnycdn.com"
	}
];
var FALLBACK_REGION_HOST = "storage.bunnycdn.com";
function regionHost(id) {
	const region = SYNC_REGIONS.find((entry) => entry.id === id);
	return region ? region.host : FALLBACK_REGION_HOST;
}
var DEFAULT_REMOTE_PATH = "backup.json";
var SYNC_CONFIG_KEY = "xmind:sync:config:v1";
var SYNC_LAST_UPLOADED_KEY = "xmind:sync:last-uploaded-at:v1";
var SYNC_LAST_DOWNLOADED_KEY = "xmind:sync:last-downloaded-at:v1";
var syncConfigSchema = z.object({
	storageZone: z.string().max(500),
	accessKey: z.string().max(500),
	region: z.enum(SYNC_REGION_IDS),
	remotePath: z.string().max(1e4),
	autoBackup: z.boolean()
});
function zoneFromUrl(value) {
	let url;
	try {
		url = new URL(value);
	} catch {
		throw new Error("storage zone invalida: URL malformada");
	}
	if (!/(^|\.)bunnycdn\.com$/i.test(url.hostname)) throw new Error("storage zone invalida: informe apenas o nome da zona");
	const name = url.pathname.split("/").filter(Boolean)[0] ?? "";
	if (name === "") throw new Error("storage zone invalida: informe o nome da zona");
	return name;
}
function zoneFromPath(value) {
	if (!value.includes("/")) return value;
	const parts = value.split("/").filter(Boolean);
	if (parts.length === 2 && /bunnycdn\.com$/i.test(parts[0] ?? "")) return parts[1] ?? "";
	throw new Error("storage zone invalida: informe apenas o nome da zona");
}
function normalizeStorageZone(raw) {
	let value = (raw ?? "").trim();
	if (value === "") return "";
	if (/^https?:\/\//i.test(value)) value = zoneFromUrl(value);
	value = value.replace(/^\/+/, "").replace(/\/+$/, "");
	value = zoneFromPath(value);
	if (value.length > 100) throw new Error("storage zone invalida: acima do maximo de 100 caracteres");
	if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value)) throw new Error("storage zone invalida: caractere nao permitido");
	return value;
}
var DEFAULT_SYNC_CONFIG = {
	storageZone: "",
	accessKey: "",
	region: "frankfurt",
	remotePath: DEFAULT_REMOTE_PATH,
	autoBackup: false
};
function assertValidSegment(segment) {
	if (segment === "" || segment === "." || segment === "..") throw new Error("caminho remoto invalido: segmento vazio ou reservado");
	if (!/^[A-Za-z0-9._-]+$/.test(segment)) throw new Error("caminho remoto invalido: caractere nao permitido");
}
function normalizeRemotePath(raw) {
	let value = (raw ?? "").trim();
	value = value.replace(/^\/+/, "").replace(/\/+$/, "");
	value = value.replace(/\/{2,}/g, "/");
	if (value === "") return DEFAULT_REMOTE_PATH;
	const segments = value.split("/");
	for (const segment of segments) assertValidSegment(segment);
	let normalized = segments.join("/");
	const base = segments[segments.length - 1] ?? "";
	const hasJsonExtension = /\.json$/i.test(base);
	if (!hasJsonExtension) normalized = `${normalized}.json`;
	if ((hasJsonExtension ? base.slice(0, -5) : base) === "") throw new Error("caminho remoto invalido: nome base vazio");
	if (normalized.length > 200) throw new Error("caminho remoto invalido: acima do maximo de 200 caracteres");
	return normalized;
}
function parseSyncConfig(input) {
	const parsed = syncConfigSchema.parse(input);
	return {
		storageZone: normalizeStorageZone(parsed.storageZone),
		accessKey: parsed.accessKey.trim(),
		region: parsed.region,
		remotePath: normalizeRemotePath(parsed.remotePath),
		autoBackup: parsed.autoBackup
	};
}
function isSyncConfigComplete(config) {
	return config.storageZone.trim() !== "" && config.accessKey.trim() !== "";
}
function syncConfigScope(config) {
	return [
		config.region,
		encodeURIComponent(normalizeStorageZone(config.storageZone)),
		encodeURIComponent(normalizeRemotePath(config.remotePath))
	].join("|");
}
// src/lib/sync/sync-storage.ts
function defaultSyncStorage() {
	try {
		if (typeof window === "undefined" || !window.localStorage) return null;
		return window.localStorage;
	} catch {
		return null;
	}
}
function resolveStorage(storage) {
	if (storage === null) return null;
	return storage === void 0 ? defaultSyncStorage() : storage;
}
function defaultsState() {
	return {
		config: { ...DEFAULT_SYNC_CONFIG },
		invalid: false
	};
}
function loadSyncConfig(storage) {
	const target = resolveStorage(storage);
	if (!target) return defaultsState();
	let raw;
	try {
		raw = target.getItem(SYNC_CONFIG_KEY);
	} catch {
		return defaultsState();
	}
	if (!raw) return defaultsState();
	try {
		return {
			config: parseSyncConfig(JSON.parse(raw)),
			invalid: false
		};
	} catch {
		return {
			config: { ...DEFAULT_SYNC_CONFIG },
			invalid: true
		};
	}
}
function isValidIso(value) {
	return Number.isFinite(Date.parse(value));
}
function lastUploadedKey(scope) {
	return scope ? `${SYNC_LAST_UPLOADED_KEY}:${scope}` : SYNC_LAST_UPLOADED_KEY;
}
function lastDownloadedKey(scope) {
	return scope ? `${SYNC_LAST_DOWNLOADED_KEY}:${scope}` : SYNC_LAST_DOWNLOADED_KEY;
}
function saveLastAt(key, value, storage, scope) {
	const target = resolveStorage(storage);
	if (!target) return;
	if (value === null) {
		try {
			target.removeItem(key(scope));
		} catch {}
		return;
	}
	if (!isValidIso(value)) throw new Error("data invalida");
	target.setItem(key(scope), value);
}
function saveLastUploadedAt(value, storage, scope) {
	saveLastAt(lastUploadedKey, value, storage, scope);
}
function saveLastDownloadedAt(value, storage, scope) {
	saveLastAt(lastDownloadedKey, value, storage, scope);
}
// src/lib/sync/bunny-client.ts
var SyncError = class extends Error {
	code;
	status;
	constructor(code, message, status) {
		super(message);
		this.name = "SyncError";
		this.code = code;
		this.status = status;
	}
};
function byteLength(text) {
	return new TextEncoder().encode(text).byteLength;
}
function zoneRootUrl(config) {
	return `https://${regionHost(config.region)}/${encodeURIComponent(config.storageZone)}/`;
}
function remoteFileUrl(config) {
	let path;
	try {
		path = normalizeRemotePath(config.remotePath);
	} catch {
		throw new SyncError("config", "caminho remoto invalido");
	}
	const encoded = path.split("/").map((segment) => encodeURIComponent(segment)).join("/");
	return `${zoneRootUrl(config)}${encoded}`;
}
function networkError(error, accessKey) {
	const raw = error instanceof Error && error.message.trim() !== "" ? error.message.trim() : String(error);
	return new SyncError("network", `falha de rede ao acessar o Bunny (${(accessKey === "" ? raw : raw.split(accessKey).join("[redacted]")).slice(0, 200)}). Verifique sua internet, VPN/adblock e tente novamente.`);
}
function notFoundErrorFor(context) {
	if (context === "connection") return new SyncError("not-found", "zona ou regiao nao encontrada (HTTP 404)", 404);
	if (context === "download") return new SyncError("not-found", "backup remoto nao encontrado (HTTP 404). Envie um backup antes de baixar.", 404);
	return new SyncError("not-found", "zona ou caminho remoto nao encontrado (HTTP 404)", 404);
}
function httpError(status, context) {
	if (status === 401 || status === 403) return new SyncError("auth", `credencial invalida (HTTP ${status})`, status);
	if (status === 404) return notFoundErrorFor(context);
	return new SyncError("http", `falha HTTP ${status}`, status);
}
function createBunnyClient(config, deps = {}) {
	if (config.storageZone.trim() === "") throw new SyncError("config", "storage zone ausente");
	const fetchFn = deps.fetch ?? globalThis.fetch;
	const maxBytes = deps.maxBytes ?? 5242880;
	const authHeaders = { AccessKey: config.accessKey };
	const rootUrl = zoneRootUrl(config);
	const fileUrl = remoteFileUrl(config);
	async function request(url, init) {
		try {
			return await fetchFn(url, init);
		} catch (error) {
			if (error instanceof SyncError) throw error;
			throw networkError(error, config.accessKey);
		}
	}
	function assertSize(size, message) {
		if (size > maxBytes) throw new SyncError("payload", message);
	}
	return {
		async testConnection() {
			const response = await request(rootUrl, {
				method: "GET",
				headers: { ...authHeaders }
			});
			if (!response.ok) throw httpError(response.status, "connection");
		},
		async upload(payload) {
			assertSize(byteLength(payload), "backup invalido: arquivo muito grande (max 5MB)");
			const response = await request(fileUrl, {
				method: "PUT",
				headers: {
					...authHeaders,
					"Content-Type": "application/json"
				},
				body: payload
			});
			if (!response.ok) throw httpError(response.status, "upload");
		},
		async download() {
			const response = await request(fileUrl, {
				method: "GET",
				headers: { ...authHeaders }
			});
			if (!response.ok) throw httpError(response.status, "download");
			let text;
			try {
				text = await response.text();
			} catch (error) {
				if (error instanceof SyncError) throw error;
				throw networkError(error, config.accessKey);
			}
			assertSize(byteLength(text), "backup remoto invalido: arquivo muito grande (max 5MB)");
			const parsed = parseBackup(text);
			if (!parsed.ok) throw new SyncError("payload", `backup remoto invalido: ${parsed.error.message}`);
			return text;
		}
	};
}
// node_modules/svelte/src/store/shared/index.js
/** @import { Readable, StartStopNotifier, Subscriber, Unsubscriber, Updater, Writable } from '../public.js' */
/** @import { Stores, StoresValues, SubscribeInvalidateTuple } from '../private.js' */
/**
* @type {Array<SubscribeInvalidateTuple<any> | any>}
*/
var subscriber_queue = [];
/**
* Create a `Writable` store that allows both updating and reading by subscription.
*
* @template T
* @param {T} [value] initial value
* @param {StartStopNotifier<T>} [start]
* @returns {Writable<T>}
*/
function writable(value, start = noop) {
	/** @type {Unsubscriber | null} */
	let stop = null;
	/** @type {Set<SubscribeInvalidateTuple<T>>} */
	const subscribers = /* @__PURE__ */ new Set();
	/**
	* @param {T} new_value
	* @returns {void}
	*/
	function set(new_value) {
		if (safe_not_equal(value, new_value)) {
			value = new_value;
			if (stop) {
				const run_queue = !subscriber_queue.length;
				for (const subscriber of subscribers) {
					subscriber[1]();
					subscriber_queue.push(subscriber, value);
				}
				if (run_queue) {
					for (let i = 0; i < subscriber_queue.length; i += 2) subscriber_queue[i][0](subscriber_queue[i + 1]);
					subscriber_queue.length = 0;
				}
			}
		}
	}
	/**
	* @param {Updater<T>} fn
	* @returns {void}
	*/
	function update(fn) {
		set(fn(value));
	}
	/**
	* @param {Subscriber<T>} run
	* @param {() => void} [invalidate]
	* @returns {Unsubscriber}
	*/
	function subscribe(run, invalidate = noop) {
		/** @type {SubscribeInvalidateTuple<T>} */
		const subscriber = [run, invalidate];
		subscribers.add(subscriber);
		if (subscribers.size === 1) stop = start(set, update) || noop;
		run(value);
		return () => {
			subscribers.delete(subscriber);
			if (subscribers.size === 0 && stop) {
				stop();
				stop = null;
			}
		};
	}
	return {
		set,
		update,
		subscribe
	};
}
/**
* Get the current value from a store by subscribing and immediately unsubscribing.
*
* @template T
* @param {Readable<T>} store
* @returns {T}
*/
function get(store) {
	let value;
	subscribe_to_store(store, (_) => value = _)();
	return value;
}
function describeError(error) {
	return error instanceof Error ? error.message : String(error);
}
function initialStatus(configState) {
	return {
		running: false,
		pending: false,
		lastAttemptAt: null,
		lastSuccessAt: null,
		lastDownloadedAt: null,
		lastError: null,
		lastSource: null,
		configState,
		remoteState: "unknown"
	};
}
function configStateOf(state) {
	return !state.invalid && isSyncConfigComplete(state.config) ? "ready" : "incomplete";
}
function createSyncService(deps = {}) {
	const storageFactory = deps.storageFactory ?? ((config) => createBunnyClient(config));
	const exportSnapshotFn = deps.exportSnapshot ?? (async () => exportBackup(getBackupSnapshot()));
	const importSnapshotFn = deps.importSnapshot ?? (async (text) => {
		const parsed = parseBackup(text);
		if (!parsed.ok) throw new Error(parsed.error.message);
		return restoreFromBackup(parsed.state);
	});
	const now = deps.now ?? (() => Date.now());
	const setIntervalFn = deps.setIntervalFn ?? ((handler, ms) => setInterval(handler, ms));
	const clearIntervalFn = deps.clearIntervalFn ?? ((timer) => clearInterval(timer));
	const documentObj = deps.document === void 0 ? typeof document === "undefined" ? null : document : deps.document;
	const heartbeatMs = deps.heartbeatMs ?? 6e4;
	const backupIntervalMs = deps.backupIntervalMs ?? 36e5;
	const configStorage = deps.configStorage;
	const statusState = writable(initialStatus(configStateOf(loadSyncConfig(configStorage))));
	let started = false;
	let timer;
	let dueAt = null;
	let running = false;
	let pending = false;
	let pendingReason = null;
	function readConfig() {
		return loadSyncConfig(configStorage);
	}
	function refreshConfig() {
		const state = readConfig();
		statusState.update((current) => ({
			...current,
			configState: configStateOf(state)
		}));
	}
	function heartbeat() {
		if (!started) return;
		const current = now();
		if (dueAt === null) dueAt = current + backupIntervalMs;
		if (current >= dueAt) {
			dueAt = current + backupIntervalMs;
			requestUpload("interval");
		}
	}
	function handleVisibility() {
		if (!started || documentObj && documentObj.hidden) return;
		heartbeat();
	}
	function finishJob(again, nextReason) {
		pending = false;
		pendingReason = null;
		running = false;
		statusState.update((current) => ({
			...current,
			running: false,
			pending: false
		}));
		if (again) {
			if (nextReason === "restore") runRestore();
			else runUpload(nextReason);
		}
	}
	function beginJob(reason) {
		running = true;
		pendingReason = null;
		statusState.update((current) => ({
			...current,
			running: true,
			pending: false,
			lastAttemptAt: new Date(now()).toISOString(),
			lastSource: reason,
			lastError: null
		}));
	}
	function finishOk(patch) {
		statusState.update((current) => ({
			...current,
			...patch,
			lastError: null,
			remoteState: "checked"
		}));
	}
	function failJob(error) {
		statusState.update((current) => ({
			...current,
			lastError: describeError(error)
		}));
	}
	async function runUpload(reason) {
		beginJob(reason);
		try {
			const state = readConfig();
			refreshConfig();
			if (state.invalid || !isSyncConfigComplete(state.config)) return;
			if (reason !== "manual" && !state.config.autoBackup) return;
			const client = storageFactory(state.config);
			const scope = syncConfigScope(state.config);
			const payload = await exportSnapshotFn();
			await client.upload(payload);
			const successAt = new Date(now()).toISOString();
			saveLastUploadedAt(successAt, configStorage, scope);
			finishOk({ lastSuccessAt: successAt });
		} catch (error) {
			failJob(error);
		} finally {
			finishJob(pending, pendingReason ?? reason);
		}
	}
	async function runRestore() {
		beginJob("restore");
		try {
			const state = readConfig();
			refreshConfig();
			if (state.invalid || !isSyncConfigComplete(state.config)) {
				statusState.update((current) => ({
					...current,
					lastError: "Salve a sincronização antes de baixar o backup."
				}));
				return;
			}
			const client = storageFactory(state.config);
			const scope = syncConfigScope(state.config);
			const payload = await client.download();
			await importSnapshotFn(payload);
			const downloadedAt = new Date(now()).toISOString();
			saveLastDownloadedAt(downloadedAt, configStorage, scope);
			finishOk({ lastDownloadedAt: downloadedAt });
		} catch (error) {
			failJob(error);
		} finally {
			finishJob(pending, pendingReason ?? "restore");
		}
	}
	function requestUpload(reason) {
		const state = readConfig();
		if (reason !== "manual" && !state.config.autoBackup) return Promise.resolve();
		if (state.invalid || !isSyncConfigComplete(state.config)) {
			refreshConfig();
			return Promise.resolve();
		}
		if (running) {
			pending = true;
			pendingReason = reason;
			statusState.update((current) => ({
				...current,
				pending: true
			}));
			return Promise.resolve();
		}
		return runUpload(reason);
	}
	function requestRestore() {
		if (running) {
			pending = true;
			pendingReason = "restore";
			statusState.update((current) => ({
				...current,
				pending: true
			}));
			return Promise.resolve();
		}
		return runRestore();
	}
	function start() {
		if (started) return;
		started = true;
		refreshConfig();
		timer = setIntervalFn(heartbeat, heartbeatMs);
		dueAt = now() + backupIntervalMs;
		if (documentObj) documentObj.addEventListener("visibilitychange", handleVisibility);
	}
	function stop() {
		started = false;
		if (timer !== void 0) {
			clearIntervalFn(timer);
			timer = void 0;
		}
		if (documentObj) documentObj.removeEventListener("visibilitychange", handleVisibility);
		dueAt = null;
		pending = false;
		pendingReason = null;
		running = false;
		statusState.update((current) => ({
			...current,
			running: false,
			pending: false
		}));
	}
	async function uploadNow(options) {
		return requestUpload(options.reason);
	}
	async function restoreNow() {
		return requestRestore();
	}
	function notifyLocalChange() {
		requestUpload("change");
	}
	async function testConnection(config) {
		await storageFactory(config).testConnection();
	}
	return {
		subscribe: statusState.subscribe,
		getStatus: () => get(statusState),
		start,
		stop,
		refreshConfig,
		notifyLocalChange,
		uploadNow,
		restoreNow,
		testConnection
	};
}
createSyncService();
// src/lib/utils/sync-ui.ts
function resolveSyncBanner(state) {
	if (state.invalid) return {
		kind: "error",
		text: "A configuração salva é inválida. Revise os campos e salve novamente.",
		lead: true
	};
	if (state.error) return {
		kind: "error",
		text: state.error,
		lead: false
	};
	if (state.lastError) return {
		kind: "error",
		text: state.lastError,
		lead: false
	};
	if (state.feedback) return {
		kind: "info",
		text: state.feedback,
		lead: false
	};
	if (state.ready) return {
		kind: "success",
		text: "Pronto. Configuração salva e ativa.",
		lead: true
	};
	return null;
}
// src/routes/settings/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let preview = null;
		let fileName = "";
		let error = "";
		let success = "";
		let showConfirm = false;
		const EMPTY_SYNC_STATUS = {
			running: false,
			pending: false,
			lastAttemptAt: null,
			lastSuccessAt: null,
			lastDownloadedAt: null,
			lastError: null,
			lastSource: null,
			configState: "incomplete",
			remoteState: "unknown"
		};
		const regionOptions = SYNC_REGIONS.map((region) => ({
			value: region.id,
			label: region.label
		}));
		let syncDraft = { ...DEFAULT_SYNC_CONFIG };
		let syncInvalid = false;
		let syncStatus = { ...EMPTY_SYNC_STATUS };
		let syncBusy = false;
		let syncFeedback = "";
		let syncError = null;
		const syncReady = derived(() => syncStatus.configState === "ready");
		const syncCanSend = derived(() => syncReady());
		const syncBanner = derived(() => resolveSyncBanner({
			invalid: syncInvalid,
			error: syncError,
			lastError: syncStatus.lastError,
			feedback: syncFeedback,
			ready: syncReady()
		}));
		const mapCount = derived(() => preview ? preview.maps.length : 0);
		const folderCount = derived(() => preview ? preview.folders.length : 0);
		const favoriteCount = derived(() => preview ? preview.maps.filter((map) => map.starred && map.deletedAt === null).length : 0);
		const trashedCount = derived(() => preview ? preview.maps.filter((map) => map.deletedAt !== null).length : 0);
		function closeConfirm() {
			showConfirm = false;
		}
		function confirmImport() {
			if (!preview) return;
			const result = restoreFromBackup(preview);
			showConfirm = false;
			if (!result.ok) {
				error = result.error;
				return;
			}
			preview = null;
			fileName = "";
			success = "Backup importado com sucesso.";
		}
		$$renderer.push(`<div class="page page-stack"><div class="page-header" style="margin-bottom: 0;"><div class="page-header-text"><h1>Configurações</h1> <p>Backup dos dados (mapas, pastas, favoritos e lixeira)</p></div></div> `);
		if (error !== "" || success !== "") {
			$$renderer.push(`<!--[0--><div class="alert-stack">`);
			if (error !== "") $$renderer.push(`<!--[0--><p role="alert" class="text-sm font-medium" style="color: var(--xmind-danger-text);">${escape_html(error)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (success !== "") $$renderer.push(`<!--[0--><p role="status" class="text-sm font-medium" style="color: var(--xmind-text);">${escape_html(success)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <section class="page-section" aria-labelledby="settings-appearance"><h2 id="settings-appearance">Aparência</h2> <p>Escolha entre modo claro e escuro.</p> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></section> <section class="page-section" aria-labelledby="settings-export"><h2 id="settings-export">Exportar</h2> <p>Baixa um arquivo JSON com o estado completo atual.</p> <div class="page-actions"><button type="button" class="btn-primary">Exportar backup</button></div></section> <section class="page-section" aria-labelledby="settings-import"><h2 id="settings-import">Importar</h2> <p>Selecione um arquivo de backup para pré-visualizar antes de aplicar.</p> <label class="field-label svelte-1i19ct2" for="backup-file">Arquivo de backup (JSON)</label> <input id="backup-file" type="file" accept=".json,application/json" class="file-input svelte-1i19ct2"/> `);
		if (preview) $$renderer.push(`<!--[0--><div class="preview svelte-1i19ct2" style="color: var(--xmind-text);"><p class="svelte-1i19ct2">Arquivo: ${escape_html(fileName)}</p> <p class="svelte-1i19ct2">${escape_html(mapCount())} mapas, ${escape_html(folderCount())} pastas, ${escape_html(favoriteCount())} favoritos, ${escape_html(trashedCount())} na lixeira.</p></div> <div class="page-actions"><button type="button" class="btn-secondary">Importar backup</button></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></section> <section class="page-section" aria-labelledby="settings-sync"><h2 id="settings-sync">Sincronização</h2> <p>Envia o backup ao Bunny a partir deste dispositivo.</p> `);
		if (syncBanner()) {
			$$renderer.push(`<!--[0--><div class="alert-stack" style="margin-top: var(--xmind-space-4); margin-bottom: 0;"><p${attr("role", syncBanner().kind === "error" ? "alert" : "status")} class="sync-banner svelte-1i19ct2"${attr("data-kind", syncBanner().kind)}>`);
			if (syncBanner().lead) $$renderer.push(`<!--[0--><span aria-hidden="true">●</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->${escape_html(syncBanner().text)}</p></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <section aria-labelledby="sync-conexao-title" style="margin-top: var(--xmind-space-6);"><h3 id="sync-conexao-title" class="sync-subtitle svelte-1i19ct2">Conexão</h3> <p class="sync-hint svelte-1i19ct2">Dados da storage zone neste dispositivo.</p> <div class="sync-grid svelte-1i19ct2"><div><label class="field-label svelte-1i19ct2" for="sync-storage-zone">Storage zone</label> <input id="sync-storage-zone" type="text"${attr("value", syncDraft.storageZone)} placeholder="minha-storage-zone" autocomplete="off" required=""${attr("disabled", syncBusy, true)} aria-describedby="sync-storage-zone-hint" class="sync-input svelte-1i19ct2"/> <p id="sync-storage-zone-hint" class="sync-hint svelte-1i19ct2">Só o nome. Sem URL.</p></div> <div><label class="field-label svelte-1i19ct2" for="sync-access-key">Access key</label> <input id="sync-access-key" type="password"${attr("value", syncDraft.accessKey)} autocomplete="new-password" required=""${attr("disabled", syncBusy, true)} aria-describedby="sync-access-key-hint" class="sync-input svelte-1i19ct2"/> <p id="sync-access-key-hint" class="sync-hint svelte-1i19ct2">Senha da zona. Só neste dispositivo.</p></div> <div><label class="field-label svelte-1i19ct2" for="sync-region">Região</label> `);
		$$renderer.select({
			id: "sync-region",
			value: syncDraft.region,
			disabled: syncBusy,
			"aria-describedby": "sync-region-hint",
			class: "sync-input"
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(regionOptions);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let opt = each_array[$$index];
				$$renderer.option({ value: opt.value }, ($$renderer) => {
					$$renderer.push(`${escape_html(opt.label)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
		}, "svelte-1i19ct2");
		$$renderer.push(` <p id="sync-region-hint" class="sync-hint svelte-1i19ct2">Onde a zona foi criada.</p></div> <div><label class="field-label svelte-1i19ct2" for="sync-remote-path">Caminho remoto</label> <input id="sync-remote-path" type="text"${attr("value", syncDraft.remotePath)} placeholder="backup.json" autocomplete="off"${attr("disabled", syncBusy, true)} aria-describedby="sync-remote-path-hint" class="sync-input svelte-1i19ct2"/> <p id="sync-remote-path-hint" class="sync-hint svelte-1i19ct2">Sobrescrito a cada envio.</p></div></div> <div class="sync-check-row svelte-1i19ct2"><input id="sync-auto-backup" type="checkbox"${attr("checked", syncDraft.autoBackup, true)}${attr("disabled", syncBusy, true)} class="sync-check svelte-1i19ct2"/> <label for="sync-auto-backup" class="sync-check-label svelte-1i19ct2">Backup automático a cada hora.</label></div></section> <section aria-labelledby="sync-acoes-title" style="margin-top: var(--xmind-space-6);"><h3 id="sync-acoes-title" class="sync-subtitle svelte-1i19ct2">Ações</h3> <p id="sync-save-hint" class="sync-hint svelte-1i19ct2">`);
		if (syncReady()) $$renderer.push(`<!--[0-->Configuração ativa. Teste ou envie quando precisar.`);
		else $$renderer.push(`<!--[-1-->Preencha a conexão e salve para liberar o envio.`);
		$$renderer.push(`<!--]--></p> <div class="page-actions"><button type="button"${attr("disabled", syncBusy, true)} class="btn-primary">Salvar sincronização</button> <button type="button"${attr("disabled", syncBusy, true)} class="btn-secondary">Testar conexão</button> <button type="button"${attr("aria-disabled", !syncCanSend())} aria-describedby="sync-save-hint"${attr("title", syncReady() ? "Enviar backup agora" : "Salve a sincronização antes de enviar")}${attr("disabled", !syncCanSend(), true)} class="btn-secondary">Enviar agora</button></div> <div style="margin-top: var(--xmind-space-2);"><button type="button"${attr("disabled", syncBusy, true)} class="sync-clear svelte-1i19ct2">Limpar configurações</button></div></section></section> <section class="page-section" aria-labelledby="settings-version"><h2 id="settings-version">Versão</h2> <p>MindMap 1.0.0</p></section></div> `);
		if (showConfirm && preview) {
			$$renderer.push("<!--[0-->");
			ConfirmBackupImportModal($$renderer, {
				mapCount: mapCount(),
				folderCount: folderCount(),
				favoriteCount: favoriteCount(),
				trashedCount: trashedCount(),
				onConfirm: confirmImport,
				onClose: closeConfirm
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map