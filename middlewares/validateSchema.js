export function validateSchema(schema) {
    return function (req, res, next) {
        const { error, value } = schema.validate(req.body);
        if (error) {
            throw Object.assign(error, { code: 400 });
        }
        next();
    }
}