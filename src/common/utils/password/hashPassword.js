import bcrypt from "bcrypt";

async function hashPassword(password) {
    return await bcrypt.hash(password, 12);
}

async function comparePassword(password, hashPassword) {
    return await bcrypt.compare(password, hashPassword);
}

export { hashPassword, comparePassword };
