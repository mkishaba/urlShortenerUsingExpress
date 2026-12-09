export function validateId(req, res, next) {
    if (parseInt(req.params.id) !== req.body.id) {
        const err = new Error(`param id:${req.params.id} !== body id:${req.body.id}`);
        Object.assign(err, { code: 400 });
        throw err;
    }
    next();
}