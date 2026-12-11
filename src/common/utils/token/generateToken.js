import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config/config.js";

function generateToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "30m" });
}

export default generateToken;
