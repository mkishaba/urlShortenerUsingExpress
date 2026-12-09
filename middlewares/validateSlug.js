import { getLinkBySlug } from '../storage/links.js'

export function validateSlug(req, res, next) {
    if (getLinkBySlug(req.body.slug)) {
        const err = new Error(`slug: '${req.body.slug}' already in use!`);
        Object.assign(err, { code: 400 });
        throw err;
    }
    next();
}