import photoService from "./photo.service.js";

async function uploadPhoto(req, res, next) {
    try {
        const { albumId } = req.params;
        const file = req.file;
        const ownerId = req.user.id;

        const photo = await photoService.uploadPhoto(
            ownerId,
            albumId,
            file,
            req.body,
        );

        res.status(201).json({ message: "Photo uploaded successfully", photo });
    } catch (error) {
        next(error);
    }
}

async function getAllPhoto(req, res, next) {
    try {
        const { albumId } = req.params;
        const ownerId = req.user.id;
        const { page, limit, search } = req.validatedQuery;

        const photos = await photoService.getAllPhotos(
            ownerId,
            albumId,
            page,
            limit,
            search,
        );

        res.status(200).json({
            message: "Photos fetched successfully",
            data: {
                photos,
                pagination: {
                    page,
                    limit,
                    total: photos.length,
                },
            },
        });
    } catch (error) {
        next(error);
    }
}

async function getPhotoById(req, res, next) {
    try {
        const { photoId } = req.params;
        const ownerId = req.user.id;

        const photo = await photoService.getPhotoById(photoId, ownerId);

        res.status(200).json({ message: "Photo fetched successfully", photo });
    } catch (error) {
        next(error);
    }
}

async function updatePhoto(req, res, next) {
    try {
        const { photoId } = req.params;
        const ownerId = req.user.id;

        const photo = await photoService.updatePhoto(
            photoId,
            ownerId,
            req.body,
        );

        res.status(200).json({ message: "Photo updated successfully", photo });
    } catch (error) {
        next(error);
    }
}

async function deletePhoto(req, res, next) {
    try {
        const { photoId } = req.params;
        const ownerId = req.user.id;

        const photo = await photoService.deletePhoto(photoId, ownerId);

        res.status(200).json({ message: "Photo deleted successfully", photo });
    } catch (error) {
        next(error);
    }
}

export default {
    uploadPhoto,
    getAllPhoto,
    getPhotoById,
    updatePhoto,
    deletePhoto,
};
