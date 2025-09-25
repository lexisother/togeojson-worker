declare module '@mapbox/togeojson' {
	interface API {
		gpx: (doc: Document) => unknown;
	}
	const api: API;

	export = api;
}
