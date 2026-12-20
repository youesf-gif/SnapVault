import zod from "zod";

const createAlbumDTO = zod.object({
    title: zod.string().min(3).max(50).trim(),
    description: zod.string().min(3).max(255).trim().optional(),
});
const updateAlbumDTO = zod.object({
    title: zod.string().min(3).max(50).trim().optional(),
    description: zod.string().min(3).max(255).trim().optional(),
});

const albumQueryDTO = zod.object({
    page: zod.coerce.number().int().min(1).default(1),
    limit: zod.coerce.number().int().min(1).default(10),
    search: zod.string().optional().default(""),
});

const albumParamsDTO = zod.object({
    albumId: zod.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid album ID"),
});

export { createAlbumDTO, albumQueryDTO, updateAlbumDTO, albumParamsDTO };
