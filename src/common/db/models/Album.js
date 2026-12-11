import { model } from "mongoose";
import { Schema } from "mongoose";

const schema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        discription: { type: String, trim: true, default: "" },
        owenerId: {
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
