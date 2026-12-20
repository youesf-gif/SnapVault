import Album from "../../common/db/models/Album.js";

async function createAlbum(ownerId, body) {
    return await Album.create({ ownerId, ...body });
}

async function getAlbums(ownerId, page, limit, search) {
    const skipValue = (page - 1) * limit;
    return await Album.find({
        ownerId,
        ...(search && { title: { $regex: search, $options: "i" } }),
    })
        .select("-createdAt -updatedAt -__v")
        .skip(skipValue)
        .limit(limit);
}

async function getAlbumById(albumId, ownerId) {
    return await Album.findOne({ _id: albumId, ownerId }).select(
        "-createdAt -updatedAt -__v",
    );
}

async function updateAlbum(ownerId, albumId, body) {
    return await Album.findOneAndUpdate({ _id: albumId, ownerId }, body, {
        new: true,
        runValidators: true,
    }).select("-createdAt -updatedAt -__v");
}

async function deleteAlbum(albumId, ownerId) {
    return await Album.findOneAndDelete({ _id: albumId, ownerId });
}

async function deleteAllAlbumByUserId(ownerId) {
    return await Album.deleteMany({ ownerId });
}

export default {
    createAlbum,
    getAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
    deleteAllAlbumByUserId,
};
