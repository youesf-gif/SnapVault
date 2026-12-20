import { Router } from "express";

import {
    createAlbumDTO,
    albumQueryDTO,
    updateAlbumDTO,
    albumParamsDTO,
} from "./album.dto.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import albumController from "./album.controller.js";
import { photoMergeRouter } from "../photo/photo.route.js";

const albumRouter = Router();

albumRouter.use("/:albumId/photos", photoMergeRouter);

albumRouter.post(
    "/",
    authMiddleware,
    validationMiddleware(createAlbumDTO),
    albumController.createAlbum,
);
albumRouter.get(
    "/",
    authMiddleware,
    validationMiddleware(null, albumQueryDTO),
    albumController.getAlbums,
);
albumRouter.get(
    "/:albumId",
    authMiddleware,
    validationMiddleware(null, null, albumParamsDTO),
    albumController.getAlbumById,
);
albumRouter.patch(
    "/:albumId",
    authMiddleware,
    validationMiddleware(updateAlbumDTO, null, albumParamsDTO),
    albumController.updateAlbum,
);
albumRouter.delete(
    "/:albumId",
    authMiddleware,
    validationMiddleware(null, null, albumParamsDTO),
    albumController.deleteAlbum,
);

export default albumRouter;
