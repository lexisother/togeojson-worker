import { Hono } from 'hono';
import { DOMParser } from '@xmldom/xmldom';
import togeojson from '@mapbox/togeojson';

const app = new Hono();

app.post('/', async (c) => {
	const gpx = await c.req.text();
	const dom = new DOMParser().parseFromString(gpx);
	return new Response(JSON.stringify(togeojson.gpx(dom)), {
		headers: {
			'content-type': 'application/json',
		},
	});
});

export default app;
