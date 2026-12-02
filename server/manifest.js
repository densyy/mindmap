export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["apple-touch-icon.png","favicon.ico","favicon.png","favicon.svg","robots.txt","theme-init.js"]),
	mime_types: {".png":"image/png",".ico":"image/x-icon",".svg":"image/svg+xml",".txt":"text/plain",".js":"text/javascript"},
	client: {start:"_app/immutable/entry/start.BewfvZoE.js",app:"_app/immutable/entry/app.BKGQ0Jw9.js",imports:["_app/immutable/entry/start.BewfvZoE.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DclECHGd.js","_app/immutable/chunks/BswACBfh.js","_app/immutable/chunks/C9q5n4fU.js","_app/immutable/chunks/hWJyV7ZK.js","_app/immutable/chunks/CKsq4SY8.js","_app/immutable/entry/app.BKGQ0Jw9.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/favorites",
			pattern: /^\/favorites\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/folder/[id]",
			pattern: /^\/folder\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/map/[id]",
			pattern: /^\/map\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/settings",
			pattern: /^\/settings\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/trash",
			pattern: /^\/trash\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
