// src/hooks.server.ts
var CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
var handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	response.headers.set("Content-Security-Policy", CSP);
	return response;
};
export { handle };

//# sourceMappingURL=hooks.server.js.map