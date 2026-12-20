import albumService from "./album.service.js";

async function createAlbum(req, res, next) {
    try {
        const album = await albumService.createAlbum(req.user.id, req.body);
        return res.status(201).json({
            status: "success",
            message: "Album created successfully",
            album,
        });
    } catch (error) {
        next(error);
    }
}

async function getAlbums(req, res, next) {
    try {
        const { page, limit, search } = req.validatedQuery || {};
        const albums = await albumService.getAlbums(
            req.user.id,
            page,
            limit,
            search,
        );
        return res.status(200).json({
            status: "success",
            message: "Albums fetched successfully",
            albums,
        });
    } catch (error) {
        next(error);
    }
}

async function getAlbumById(req, res, next) {
    try {
        const album = await albumService.getAlbumById(
            req.params.albumId,
            req.user.id,
        );
        return res.status(200).json({
            status: "success",
            message: "Album fetched successfully",
            album,
        });
    } catch (error) {
        next(error);
    }
}

async function updateAlbum(req, res, next) {
    try {
        const album = await albumService.updateAlbum(
            req.user.id,
            req.params.albumId,
            req.body,
        );
        return res.status(200).json({
            status: "success",
            message: "Album updated successfully",
            album,
        });
    } catch (error) {
        next(error);
    }
}

async function deleteAlbum(req, res, next) {
    try {
        const album = await albumService.deleteAlbum(
            req.params.albumId,
            req.user.id,
        );
        return res.status(200).json({
            status: "success",
            message: "Album deleted successfully",
            album,
        });
    } catch (error) {
        next(error);
    }
}

export default {
    createAlbum,
    getAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
};
