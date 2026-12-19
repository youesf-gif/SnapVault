import ImageKit, { toFile } from "@imagekit/nodejs";
import { IMAGEKIT_PRIVATE_KEY } from "../../config/config.js";
import { AppError } from "../error/error.js";

const client = new ImageKit({
    privateKey: IMAGEKIT_PRIVATE_KEY,
});

export async function uploadFile(file, folder = "/SnapVault/Images") {
    const fileBuffer = await toFile(file.buffer, file.originalname, {
        type: file.mimetype,
    });
    try {
        const res = await client.files.upload({
            file: fileBuffer,
            fileName: `${Date.now()}-${file.originalname}`,
            folder,
        });
        return {
            url: res.url,
            fileId: res.fileId,
        };
    } catch (error) {
        throw new AppError("Failed to upload file", 500);
    }
}

export async function deleteFile(fileId) {
    try {
        return await client.files.delete(fileId);
    } catch (error) {
        throw new AppError("Failed to delete file", 500);
    }
}
