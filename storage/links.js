import { readFile, writeFile } from 'node:fs/promises';

const LINKS_FILE_PATH = './storage/links.csv'
const fileRaw = await readFile(LINKS_FILE_PATH, { encoding: 'utf8' });
export let links = fileRaw.split('\n')
    .map(line => line.split(','))
    .map((properties) => ({
        id: parseInt(properties[0]),
        slug: properties[1],
        link: properties[2]
    }));
let nextId = links.length + 1;

export function getLinkBySlug(slug) {
    return links.find((link) => link.slug === slug);
}

export function findLinkById(id) {
    return links.find(link => link.id === parseInt(id));
}

function toFileFormat(links) {
    return links
        .map(linkData => `${linkData.id},${linkData.slug},${linkData.link}`)
        .join('\n');
}

async function saveLinks() {
    await writeFile(LINKS_FILE_PATH, toFileFormat(links));
}

export async function createLink(data) {
    const newLink = {
        id: nextId++,
        slug: data.slug,
        link: data.link
    };
    links.push(newLink);
    await saveLinks();
    return newLink;
}

export async function updateLink(newLink) {
    const toUpdateLink = links.find(link => link.id === newLink.id);
    if (toUpdateLink) {
        Object.assign(toUpdateLink, newLink);
        await saveLinks();

    }
    return toUpdateLink;
}

export async function removeLink(id) {
    const toRemoveLinkIndex = links.findIndex(link => link.id === parseInt(id));
    if (toRemoveLinkIndex >= 0) {
        links.splice(toRemoveLinkIndex, 1);
        await saveLinks();
    }
}