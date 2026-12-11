import { config } from "dotenv";
import { existsSync } from "fs";
import { resolve } from "path";

const env = process.env.NODE_ENV || "development";
const candidateEnvPath = resolve(`.env.${env}`);
const envPath = existsSync(candidateEnvPath)
    ? candidateEnvPath
    : resolve(".env");

config({ path: envPath });

const requiredEnvVars = ["DB_URL", "DB_NAME", "JWT_SECRET", "PORT"];
const missing = requiredEnvVars.filter((key) => !process.env[key]);
if (missing.length > 0) {
    throw new Error(
        `Missing required environment variables: ${missing.join(", ")}`,
    );
}

export const DB_URL = process.env.DB_URL;
export const DB_NAME = process.env.DB_NAME;
export const PORT = process.env.PORT;
export const EMAIL_USER = process.env.EMAIL_USER;
export const EMAIL_PASS = process.env.EMAIL_PASS;
export const JWT_SECRET = process.env.JWT_SECRET;
