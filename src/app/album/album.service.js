import { AppError } from "../../common/utils/error/error.js";
import { deleteFile } from "../../common/utils/imageKit/imageKit.js";
import photoRepo from "../photo/photo.repository.js";
import albumRepository from "./album.repository.js";

async function createAlbum(ownerId, body) {
    return await albumRepository.createAlbum(ownerId, body);
}

async function getAlbums(ownerId, page, limit, search = "") {
    const formattedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const albums = await albumRepository.getAlbums(
        ownerId,
        page,
        limit,
        formattedSearch,
    );

    if (!albums.length) {
        throw new AppError("No albums found", 404);
    }

    return albums;
}

async function getAlbumById(albumId, ownerId) {
    const album = await albumRepository.getAlbumById(albumId, ownerId);
    if (!album) throw new AppError("Album not found", 404);

    return album;
}

async function updateAlbum(ownerId, albumId, body) {
    const album = await albumRepository.getAlbumById(albumId, ownerId);
    if (!album) throw new AppError("Album not found", 404);
    return await albumRepository.updateAlbum(ownerId, albumId, body);
}

async function deleteAlbum(albumId, ownerId) {
    const album = await albumRepository.getAlbumById(albumId, ownerId);
    if (!album) throw new AppError("Album not found", 404);

    const photos = await photoRepo.getAllPhotosByAlbumId(ownerId, albumId);

    await Promise.all(photos.map((photo) => deleteFile(photo.fileId)));

    await photoRepo.deleteAllPhotoByAlbumId(ownerId, albumId);

    return await albumRepository.deleteAlbum(albumId, ownerId);
}

export default {
    createAlbum,
    getAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
};
