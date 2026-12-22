// A personalised version of the site (PRJ-285), for a visit that came with its link.
//
// The link's key arrived after # (#t=…). A small script in the page's head kept it for this visit
// (sessionStorage) and took it out of the address bar before anything else read it. Here the
// version is fetched from the Worker by an id made from the key, opened with the key and shown:
// the role under the name, the about text, the order of the skills and the projects, and the CV
// to download. It looks like the normal site; nothing on the page says it was made for anyone.
// A wrong or expired link shows the normal site. Only the English page changes, since a
// version's words are English. The pure parts are in variant-core.mjs, with their tests.
import { derive, openSealed, rank, groupOrder, boldParts } from './variant-core.mjs';

const KEY = 'site-key';
const PREVIEW = 'site-preview';
const KEPT = 'site-version';

const read = name => {
    try {
        return sessionStorage.getItem(name);
    } catch {
        return null;
    }
};

// Fetched once a visit: a reload shows the kept copy and doesn't count as another open
async function version(token) {
    try {
        const kept = JSON.parse(read(KEPT) || 'null');
        if (kept) return kept;
    } catch {}
    const endpoint = document.getElementById('ask')?.dataset.endpoint;
    if (!endpoint) return null;
    const { id } = await derive(token);
    const address = new URL(`v/${id}`, endpoint);
    if (read(PREVIEW)) address.searchParams.set('p', '1');
    const response = await fetch(address);
    if (!response.ok) return null;
    const found = await openSealed(token, await response.json());
    try {
        sessionStorage.setItem(KEPT, JSON.stringify(found));
    } catch {}
    return found;
}

// Text with **bold** parts, built from text nodes
function write(element, text) {
    element.replaceChildren(...boldParts(text).map(part => {
        if (!part.bold) return document.createTextNode(part.text);
        const strong = document.createElement('strong');
        strong.textContent = part.text;
        return strong;
    }));
}

function show(found) {
    if (found.headline) for (const role of document.querySelectorAll('.home-role')) role.textContent = found.headline;
    (found.about || []).forEach((text, index) => {
        const paragraph = document.querySelector(`[data-ref="about-${index}"]`);
        if (paragraph && text) write(paragraph, text);
    });
    const skills = found.skills || [];
    if (skills.length) {
        for (const tags of document.querySelectorAll('.skill-tags')) {
            const items = [...tags.querySelectorAll(':scope > .skill-tag')];
            for (const index of rank(items.map(item => item.textContent), skills)) tags.append(items[index]);
        }
        for (const grid of document.querySelectorAll('.skills-grid')) {
            const groups = [...grid.querySelectorAll(':scope > .skill-category')];
            const names = groups.map(group => [...group.querySelectorAll('.skill-tag')].map(tag => tag.textContent));
            for (const index of groupOrder(names, skills)) grid.append(groups[index]);
        }
    }
    if ((found.projects || []).length) {
        for (const list of document.querySelectorAll('.projects')) {
            const items = [...list.querySelectorAll(':scope > .project')];
            const titles = items.map(item => item.querySelector('h4')?.textContent || '');
            for (const index of rank(titles, found.projects, { loose: true })) list.append(items[index]);
        }
    }
    if (found.cv) {
        // The CV that went with the application, under the usual file name
        const pdf = Uint8Array.from(atob(found.cv), char => char.charCodeAt(0));
        const address = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
        for (const link of document.querySelectorAll('a[data-ref="resume"]')) link.href = address;
    }
}

const token = read(KEY);
if (token && document.documentElement.lang === 'en') {
    version(token).then(found => found && show(found)).catch(() => {});
}
