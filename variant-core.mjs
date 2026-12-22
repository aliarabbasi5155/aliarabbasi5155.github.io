// A personalised version of the site (Japply, PRJ-285): the pure parts, kept apart from the page
// so they can be tested in Node (tests/variant.test.mjs).
//
// A link to a version carries a key after # (#t=<32 hex>), so the key never reaches a server.
// The Worker keeps the version encrypted under an id made from the key; the page asks for it by
// that id and decrypts it here, with the key, in the visitor's browser. Japply's side
// (backend/japply/site/ in Japply) makes the same id and key from the same key text.

const TEXT = new TextEncoder();
const hex = buffer => [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, '0')).join('');
const bytes = base64 => Uint8Array.from(atob(base64), char => char.charCodeAt(0));

// A link's key: #t=<key>, or #p=<key> when Ali looks at a version from Japply (not counted as an
// open). The page's head reads the address with this same pattern (a test checks it).
export const LINK = /^#([tp])=([0-9a-f]{32})$/;

export function tokenFrom(hash) {
    const found = LINK.exec(hash || '');
    return found ? { token: found[2], preview: found[1] === 'p' } : null;
}

// The id the Worker knows the version by, and the AES key that opens it: two different hashes of
// the link's key, so the id gives nothing away about the key
export async function derive(token) {
    const [id, key] = await Promise.all(['site-id:', 'site-key:'].map(label => crypto.subtle.digest('SHA-256', TEXT.encode(label + token))));
    return { id: hex(id).slice(0, 32), key: await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['decrypt']) };
}

// The version itself: { v, headline, about: [...], skills: [...], projects: [...], cv: base64 | null }.
// Throws when the key is wrong or the stored text was changed (AES-GCM checks both).
export async function openSealed(token, sealed) {
    const { id, key } = await derive(token);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(sealed.iv), additionalData: TEXT.encode(id) }, key, bytes(sealed.data));
    return JSON.parse(new TextDecoder().decode(plain));
}

const STOP = new Set(['and', 'for', 'the', 'of', 'a', 'an', 'with', 'to', 'in', 'on', 'at', 'by']);
const norm = text => String(text).toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();
const words = text => new Set(norm(text).split(' ').filter(word => word && !STOP.has(word)));

function same(name, wanted, loose) {
    if (!loose) return norm(name) === norm(wanted);
    const a = words(name);
    const b = words(wanted);
    const shared = [...b].filter(word => a.has(word)).length;
    return shared / Math.max(a.size, b.size, 1) >= 0.6;
}

// The order to show names in: the wanted ones first, in the order wanted, then the rest as they
// were. loose: a name matches when most of its words do (project titles)
export function rank(names, wanted, { loose = false } = {}) {
    const order = [];
    for (const want of wanted) {
        const found = names.findIndex((name, index) => !order.includes(index) && same(name, want, loose));
        if (found >= 0) order.push(found);
    }
    return [...order, ...names.map((_, index) => index).filter(index => !order.includes(index))];
}

// The order of skill groups (each a list of names): by the best place any of their names has in
// wanted; groups with none come after, as they were
export function groupOrder(groups, wanted) {
    const best = groups.map(names => {
        const at = wanted.findIndex(want => names.some(name => same(name, want, false)));
        return at < 0 ? Infinity : at;
    });
    return groups.map((_, index) => index).sort((a, b) => best[a] - best[b] || a - b);
}

// "**bold** text" as parts, so the page builds it from text nodes and never from HTML
export function boldParts(text) {
    const source = String(text);
    const parts = [];
    let last = 0;
    for (const match of source.matchAll(/\*\*(.+?)\*\*/g)) {
        if (match.index > last) parts.push({ text: source.slice(last, match.index), bold: false });
        parts.push({ text: match[1], bold: true });
        last = match.index + match[0].length;
    }
    if (last < source.length) parts.push({ text: source.slice(last), bold: false });
    return parts;
}
