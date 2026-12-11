import userRepo from "../app/user/user.repository.js";
import { AppError } from "../common/utils/error/error.js";
import verifyToken from "../common/utils/token/verifyToken.js";

async function authMiddleware(req, res, next) {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) {
            throw new AppError("Unauthorized", 401);
        }

        if (!authorization.startsWith("Bearer ")) {
            throw new AppError("Please provide a valid token", 401);
        }

        const token = authorization.split(" ")[1];
        if (!token) {
            throw new AppError("Token is missing", 401);
        }

        const payload = verifyToken(token);

        const user = await userRepo.findUserById(payload.sub);
        if (!user) {
            throw new AppError("User not found", 401);
        }

        req.user = user;
        next();
    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError"
        ) {
            return next(new AppError("Invalid or expired token", 401));
        }
        next(error);
    }
}

export default authMiddleware;
