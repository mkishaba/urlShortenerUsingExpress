import { findLinkById } from '../storage/links.js';

export function linkIdExists(req, res, next) {
    const link = findLinkById(req.params.id);
    if (!link) {
        const err = new Error(`id: ${req.params.id} not found!`);
        Object.assign(err, { code: 404 });
        throw err;
    }
    next();
}