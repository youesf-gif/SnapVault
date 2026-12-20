import { AppError } from "../../common/utils/error/error.js";
import {
    deleteFile,
    uploadFile,
} from "../../common/utils/imageKit/imageKit.js";
import albumRepo from "../album/album.repository.js";
import photoRepo from "./photo.repository.js";

async function uploadPhoto(ownerId, albumId, file, body) {
    const album = await albumRepo.getAlbumById(albumId, ownerId);
    if (!album) {
        throw new AppError("Album not found", 404);
    }

    const { fileId, url } = await uploadFile(
        file,
        `snapvault/photos/${ownerId}`,
    );

    try {
        const photo = await photoRepo.createPhoto({
            title: body.title || file.originalname,
            description: body.description,
            albumId,
            uploadedBy: ownerId,
            fileId,
            size: file.size,
            mimeType: file.mimetype,
            url,
        });

        return photo;
    } catch (error) {
        await deleteFile(fileId);
        throw error;
    }
}

async function getAllPhotos(ownerId, albumId, page, limit, search = "") {
    const album = await albumRepo.getAlbumById(albumId, ownerId);
    if (!album) {
        throw new AppError("Album not found", 404);
    }

    const formattedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const photos = await photoRepo.getAllPhotos(
        ownerId,
        albumId,
        page,
        limit,
        formattedSearch,
    );
    return photos;
}

async function getPhotoById(photoId, ownerId) {
    const photo = await photoRepo.getPhotoById(photoId, ownerId);
    if (!photo) {
        throw new AppError("Photo not found", 404);
    }
    return photo;
}

async function updatePhoto(photoId, ownerId, body) {
    const photo = await photoRepo.getPhotoById(photoId, ownerId);
    if (!photo) {
        throw new AppError("Photo not found", 404);
    }

    const updatedPhoto = await photoRepo.updatePhoto(photoId, ownerId, body);
    return updatedPhoto;
}

async function deletePhoto(photoId, ownerId) {
    const photo = await photoRepo.getPhotoById(photoId, ownerId);
    if (!photo) {
        throw new AppError("Photo not found", 404);
    }

    await deleteFile(photo.fileId);

    const deletedPhoto = await photoRepo.deletePhoto(photoId, ownerId);
    return deletedPhoto;
}

export default {
    uploadPhoto,
    getAllPhotos,
    getPhotoById,
    updatePhoto,
    deletePhoto,
};
