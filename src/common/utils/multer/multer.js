import multer from "multer";
import { AppError } from "../error/error.js";

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedImages = ["image/jpeg", "image/png", "image/webp"];
        if (allowedImages.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new AppError("Invalid file type", 400), false);
        }
    },
    limits: {
        fileSize: 1024 * 1024 * 5,
        files: 1,
    },
});

export default upload;
