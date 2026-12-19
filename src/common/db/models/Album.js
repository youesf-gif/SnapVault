import { model } from "mongoose";
import { Schema } from "mongoose";

const schema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: { type: String, trim: true, default: "" },
        ownerId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    },
);

const Album = model("Album", schema);

export default Album;
