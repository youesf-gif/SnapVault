import Photo from "../../common/db/models/Photo.js";

async function createPhoto(body) {
    const photo = await Photo.create({
        ...body,
    });
    return photo;
}

async function getAllPhotos(ownerId, albumId, page, limit, search = "") {
    const skipValue = (page - 1) * limit;
    const photos = await Photo.find({
        uploadedBy: ownerId,
        albumId,
        ...(search && { title: { $regex: search, $options: "i" } }),
    })
        .select("-createdAt -updatedAt -__v")
        .skip(skipValue)
        .limit(limit)
        .populate("albumId", "title");
    return photos;
}

async function getAllPhotosByAlbumId(ownerId, albumId) {
    const photos = await Photo.find({
        uploadedBy: ownerId,
        albumId,
    }).select("fileId");
    return photos;
}

async function deleteAllPhotoByAlbumId(ownerId, albumId) {
    return await Photo.deleteMany({ uploadedBy: ownerId, albumId });
}

async function getAllPhotosByUserId(ownerId) {
    const photos = await Photo.find({
        uploadedBy: ownerId,
    }).select("fileId");
    return photos;
}

async function deleteAllPhotoByUserId(ownerId) {
    return await Photo.deleteMany({ uploadedBy: ownerId });
}

async function getPhotoById(photoId, ownerId) {
    const photo = await Photo.findOne({
        _id: photoId,
        uploadedBy: ownerId,
    }).select("-createdAt -updatedAt -__v");

    return photo;
}

async function updatePhoto(photoId, ownerId, body) {
    return await Photo.findOneAndUpdate(
        { _id: photoId, uploadedBy: ownerId },
        body,
        {
            new: true,
            runValidators: true,
        },
    ).select("-createdAt -updatedAt -__v");
}

async function deletePhoto(photoId, ownerId) {
    return await Photo.findOneAndDelete({ _id: photoId, uploadedBy: ownerId });
}

export default {
    createPhoto,
    getAllPhotos,
    getPhotoById,
    updatePhoto,
    deletePhoto,
    getAllPhotosByAlbumId,
    deleteAllPhotoByAlbumId,
    getAllPhotosByUserId,
    deleteAllPhotoByUserId,
};
