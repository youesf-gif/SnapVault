import { AppError } from "../common/utils/error/error.js";

function validationMiddleware(
    bodySchema,
    querySchema = null,
    paramsSchema = null,
) {
    return (req, res, next) => {
        const errors = [];
        if (bodySchema) {
            const validationResult = bodySchema.safeParse(req.body);
            if (!validationResult.success) {
                const errorMessages = validationResult.error.issues.map(
                    (issue) => ({
                        field: issue.path[0],
                        message: issue.message,
                    }),
                );
                errors.push(...errorMessages);
            } else req.body = validationResult.data;
        }
        if (querySchema) {
            const validationResult = querySchema.safeParse(req.query);
            if (!validationResult.success) {
                const errorMessages = validationResult.error.issues.map(
                    (issue) => ({
                        field: issue.path[0],
                        message: issue.message,
                    }),
                );
                errors.push(...errorMessages);
            } else req.validatedQuery = validationResult.data;
        }
        if (paramsSchema) {
            const validationResult = paramsSchema.safeParse(req.params);
            if (!validationResult.success) {
                const errorMessages = validationResult.error.issues.map(
                    (issue) => ({
                        field: issue.path[0],
                        message: issue.message,
                    }),
                );
                errors.push(...errorMessages);
            } else req.params = validationResult.data;
        }

        if (errors.length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                error: errors,
            });
        }

        next();
    };
}

export default validationMiddleware;
