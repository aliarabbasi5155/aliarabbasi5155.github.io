import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../cloudflare/alino/worker.js';

const SITE = 'https://aliarabbasi5155.github.io';
const ID = '0ce9747252d1efb6e4b42f440e61749c';
const UPLOAD_KEY = 'an-upload-key-of-forty-characters-0123456';
const SEALED = { v: 1, iv: 'AAAAAAAAAAAAAAAA', data: 'c2VhbGVk' };

// Cloudflare KV, in memory
function kv() {
    const values = new Map();
    const ttls = new Map();
    return {
        values, ttls,
        async get(key, options) {
            const value = values.get(key);
            if (value === undefined) return null;
            return options === 'json' || options?.type === 'json' ? JSON.parse(value) : value;
        },
        async put(key, value, options) {
            values.set(key, String(value));
            ttls.set(key, options?.expirationTtl);
        },
        async delete(key) {
            values.delete(key);
        },
    };
}

const setup = (extra = {}) => ({ VARIANTS: kv(), UPLOAD_KEY, ...extra });
const context = () => {
    const waits = [];
    return { waits, waitUntil: promise => waits.push(promise), done: () => Promise.all(waits) };
};
const call = async (env, path, { method = 'GET', origin, auth, body } = {}) => {
    const headers = {};
    if (origin) headers.origin = origin;
    if (auth) headers.authorization = `Bearer ${auth}`;
    const ctx = context();
    const response = await worker.fetch(new Request(`https://worker.example${path}`, { method, headers, body }), env, ctx);
    await ctx.done();
    return response;
};

test('Japply stores a version only with the upload key, and only an iv and data', async () => {
    const env = setup();
    const body = JSON.stringify({ iv: SEALED.iv, data: SEALED.data, company: 'never kept' });
    assert.equal((await call(env, `/v/${ID}`, { method: 'PUT', body })).status, 401);
    assert.equal((await call(env, `/v/${ID}`, { method: 'PUT', body, auth: 'wrong' })).status, 401);
    assert.equal((await call(env, `/v/${ID}`, { method: 'PUT', body: '{"iv": 1}', auth: UPLOAD_KEY })).status, 400);
    assert.equal((await call(env, `/v/${ID}`, { method: 'PUT', body: 'x'.repeat(4_000_001), auth: UPLOAD_KEY })).status, 413);
    assert.equal((await call(env, `/v/${ID}`, { method: 'PUT', body, auth: UPLOAD_KEY })).status, 204);
    assert.deepEqual(JSON.parse(env.VARIANTS.values.get(`v:${ID}`)), SEALED);
    assert.ok(env.VARIANTS.ttls.get(`v:${ID}`) > 300 * 86400);
    // A short or missing secret never authorises anything
    assert.equal((await call(setup({ UPLOAD_KEY: '' }), `/v/${ID}`, { method: 'PUT', body, auth: '' })).status, 401);
    assert.equal((await call(setup({ UPLOAD_KEY: 'short' }), `/v/${ID}`, { method: 'PUT', body, auth: 'short' })).status, 401);
});

test('the site fetches a version by its id, and each fetch counts as an open', async () => {
    const env = setup();
    await call(env, `/v/${ID}`, { method: 'PUT', body: JSON.stringify(SEALED), auth: UPLOAD_KEY });
    const response = await call(env, `/v/${ID}`, { origin: SITE });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), SEALED);
    assert.equal(response.headers.get('access-control-allow-origin'), SITE);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    let opens = JSON.parse(env.VARIANTS.values.get(`o:${ID}`));
    assert.equal(opens.n, 1);
    assert.equal(opens.first, opens.last);
    await call(env, `/v/${ID}`, { origin: SITE });
    opens = JSON.parse(env.VARIANTS.values.get(`o:${ID}`));
    assert.equal(opens.n, 2);
    // Only when and how many: nothing about the visitor
    assert.deepEqual(Object.keys(opens).sort(), ['first', 'last', 'n']);
    // Ali looking at his own version (?p=1) is not an open
    assert.equal((await call(env, `/v/${ID}?p=1`, { origin: SITE })).status, 200);
    assert.equal(JSON.parse(env.VARIANTS.values.get(`o:${ID}`)).n, 2);
});

test('another site cannot fetch a version, and an unknown id is not found and not counted', async () => {
    const env = setup();
    await call(env, `/v/${ID}`, { method: 'PUT', body: JSON.stringify(SEALED), auth: UPLOAD_KEY });
    assert.equal((await call(env, `/v/${ID}`, { origin: 'https://evil.example' })).status, 403);
    const other = 'ffffffffffffffffffffffffffffffff';
    assert.equal((await call(env, `/v/${other}`, { origin: SITE })).status, 404);
    assert.equal(env.VARIANTS.values.get(`o:${other}`), undefined);
    assert.equal(env.VARIANTS.values.get(`o:${ID}`), undefined);
    const preflight = await call(env, `/v/${ID}`, { method: 'OPTIONS', origin: SITE });
    assert.equal(preflight.status, 204);
});

test('Japply reads the opens back with its key, and can delete a version', async () => {
    const env = setup();
    await call(env, `/v/${ID}`, { method: 'PUT', body: JSON.stringify(SEALED), auth: UPLOAD_KEY });
    await call(env, `/v/${ID}`, { origin: SITE });
    const other = 'ffffffffffffffffffffffffffffffff';
    const ids = JSON.stringify({ ids: [ID, other, 'not-an-id'] });
    assert.equal((await call(env, '/v-opens', { method: 'POST', body: ids })).status, 401);
    const opens = await (await call(env, '/v-opens', { method: 'POST', body: ids, auth: UPLOAD_KEY })).json();
    assert.deepEqual(Object.keys(opens).sort(), [ID, other].sort());
    assert.equal(opens[ID].n, 1);
    assert.equal(opens[other], null);
    // Japply's check that the Worker is ready: only this code, with its store and the same key, answers {}
    const ready = await call(env, '/v-opens', { method: 'POST', body: JSON.stringify({ ids: [] }), auth: UPLOAD_KEY });
    assert.equal(ready.status, 200);
    assert.deepEqual(await ready.json(), {});
    assert.equal((await call(env, `/v/${ID}`, { method: 'DELETE', auth: UPLOAD_KEY })).status, 204);
    assert.equal((await call(env, `/v/${ID}`, { origin: SITE })).status, 404);
});

test('without its KV store the Worker says the versions are not set up, and Alino is untouched', async () => {
    const env = { UPLOAD_KEY };
    assert.equal((await call(env, `/v/${ID}`, { origin: SITE })).status, 503);
    const alino = await call(env, '/', { method: 'OPTIONS', origin: SITE });
    assert.equal(alino.status, 204);
    assert.match(alino.headers.get('access-control-allow-methods'), /POST/);
});
