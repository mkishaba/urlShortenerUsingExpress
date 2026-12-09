import express from 'express';
import { links, createLink, findLinkById, updateLink, removeLink, getLinkBySlug } from '../storage/links.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { validateSlug } from '../middlewares/validateSlug.js';
import { linkIdExists } from '../middlewares/idExists.js';
import { createLinkSchema, updateLinkSchema } from '../schemas/linkSchema.js';

export const linksRoute = express.Router();

linksRoute.get('/', (req, res) => {
    return res.status(200).json(links);
});

linksRoute.post('/', validateSchema(createLinkSchema), async (req, res) => {
    return res.status(201).json(await createLink(req.body));
});

linksRoute.put('/:id', validateSchema(updateLinkSchema), validateId, linkIdExists, validateSlug, async (req, res) => {
    return res.status(200).json(await updateLink(req.body));
});

linksRoute.delete('/:id', linkIdExists, async (req, res) => {
    return res.status(204).json(await removeLink(req.params.id));
});