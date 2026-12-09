import Joi from 'joi';

const linkSchema = Joi.object({
    id: Joi.number().greater(0).alter({
        create: s => s.forbidden(),
        update: s => s.required()
    }),
    slug: Joi.string()
        .pattern(/[;\r\n]/, { invert: true })
        .required(),
    link: Joi.string()
        .uri({ scheme: ['http', 'https'] })
        .pattern(/[;\r\n]/, { invert: true })
        .required()
});

export const createLinkSchema = linkSchema.tailor('create');
export const updateLinkSchema = linkSchema.tailor('update');