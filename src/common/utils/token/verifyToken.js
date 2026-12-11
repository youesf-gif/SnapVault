import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config/config.js";

function verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
}

export default verifyToken;
