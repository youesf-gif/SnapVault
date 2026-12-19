import { fileTypeFromBuffer } from "file-type";
import { AppError } from "../common/utils/error/error.js";

// Middleware to validate file type by magic number (file signatures)
export const fileValidation = async (req, res, next) => {
    try {
        if (!req.file) throw new AppError("No file provided", 400);

        const buffer = req.file.buffer;
        const type = await fileTypeFromBuffer(buffer);

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!type || !allowedTypes.includes(type.mime))
            throw new AppError("Invalid file type", 400);

        return next();
    } catch (error) {
        return next(error);
    }
};
