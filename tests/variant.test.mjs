import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LINK, tokenFrom, derive, openSealed, rank, groupOrder, boldParts } from '../variant-core.mjs';

// The same numbers are in Japply's tests (backend/tests/test_site.py): the two sides must agree
const TOKEN = '00112233445566778899aabbccddeeff';
const ID = '0ce9747252d1efb6e4b42f440e61749c';
const KEY_HEX = '52daa39c147f88ee6e0f94fa4c563f2cac38a741ca1bc5fedae10f6e468ad8ce';

const b64 = bytes => Buffer.from(bytes).toString('base64');

// What Japply uploads: AES-GCM with a random 12-byte IV, the id as additional data
async function seal(payload, keyHex = KEY_HEX, id = ID) {
    const key = await crypto.subtle.importKey('raw', Buffer.from(keyHex, 'hex'), 'AES-GCM', false, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(id) }, key, new TextEncoder().encode(JSON.stringify(payload)));
    return { v: 1, iv: b64(iv), data: b64(new Uint8Array(data)) };
}

test('only a key of 32 hex characters after #t= (or #p=, Ali looking at it) counts as a personalised link', () => {
    assert.deepEqual(tokenFrom(`#t=${TOKEN}`), { token: TOKEN, preview: false });
    assert.deepEqual(tokenFrom(`#p=${TOKEN}`), { token: TOKEN, preview: true });
    for (const hash of ['', '#about', `#t=${TOKEN}0`, `#t=${TOKEN.slice(1)}`, `#t=${TOKEN.toUpperCase()}`, `#x=${TOKEN}`, `#t=${TOKEN}&a=1`]) {
        assert.equal(tokenFrom(hash), null, hash);
    }
    // The page's head reads the link with the very same pattern (it can't import this module)
    assert.ok(readFileSync(new URL('../_layouts/cv.html', import.meta.url), 'utf8').includes(String(LINK)));
});

test('the id sent to the Worker comes from the key, and the key itself never leaves the page', async () => {
    const { id } = await derive(TOKEN);
    assert.equal(id, ID);
    assert.ok(!id.includes(TOKEN) && !TOKEN.includes(id));
});

test('a sealed version opens with its key and fails with any other', async () => {
    const payload = { v: 1, headline: 'AI Engineer', about: ['One **bold** line.'], skills: ['LangGraph'], projects: [], cv: null };
    const sealed = await seal(payload);
    assert.deepEqual(await openSealed(TOKEN, sealed), payload);
    await assert.rejects(openSealed('ffeeddccbbaa99887766554433221100', sealed));
    const tampered = { ...sealed, data: b64(Buffer.from(sealed.data, 'base64').map((x, i) => (i === 3 ? x ^ 1 : x))) };
    await assert.rejects(openSealed(TOKEN, tampered));
    // A version stored under another id doesn't open either (the id is bound in)
    await assert.rejects(openSealed(TOKEN, await seal(payload, KEY_HEX, 'ffffffffffffffffffffffffffffffff')));
});

test('ranking puts the wanted names first, in their order, and keeps the rest as they were', () => {
    const tags = ['Python', 'C++', 'LangGraph', 'Agentic RAG', 'PyTorch'];
    assert.deepEqual(rank(tags, ['agentic rag', 'LangGraph']), [3, 2, 0, 1, 4]);
    assert.deepEqual(rank(tags, []), [0, 1, 2, 3, 4]);
    assert.deepEqual(rank(tags, ['Kubernetes']), [0, 1, 2, 3, 4]);
    // Punctuation and case don't matter; a project title matches by most of its words
    const projects = ['Local Image Studio: Private AI Image Generation and Editing', 'Vector DB Manager for Weaviate and Qdrant', 'Fake News Detection'];
    assert.deepEqual(rank(projects, ['Vector DB manager (Weaviate, Qdrant)'], { loose: true }), [1, 0, 2]);
    assert.deepEqual(rank(projects, ['Weaviate'], { loose: true }), [0, 1, 2]);
});

test('skill groups follow their best wanted skill; groups with none keep their place after them', () => {
    const groups = [['Python', 'C++'], ['LangGraph', 'Agentic RAG'], ['PyTorch'], ['Docker', 'AWS']];
    assert.deepEqual(groupOrder(groups, ['agentic rag', 'AWS', 'Python']), [1, 3, 0, 2]);
    assert.deepEqual(groupOrder(groups, []), [0, 1, 2, 3]);
});

test('bold text in **stars** becomes separate parts, with no HTML involved', () => {
    assert.deepEqual(boldParts('**Fullstack AI Engineer** with 5+ years'), [{ text: 'Fullstack AI Engineer', bold: true }, { text: ' with 5+ years', bold: false }]);
    assert.deepEqual(boldParts('<b>plain</b>'), [{ text: '<b>plain</b>', bold: false }]);
    assert.deepEqual(boldParts('a **b'), [{ text: 'a **b', bold: false }]);
});
