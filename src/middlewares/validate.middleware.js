/**
 * Express middleware helper to validate request payload body against a Joi schema.
 * @param {import('joi').ObjectSchema} schema - The Joi object schema to validate against
 * @returns {function(import('express').Request, import('express').Response, import('express').NextFunction): void} Express middleware function
 */
const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
        if (error) {
            const errors = error.details.map((detail) => detail.message);
            return res.status(422).json({ success: false, errors: errors });
        }
        req.body = value;
        next();
    };
};

module.exports = validate;
