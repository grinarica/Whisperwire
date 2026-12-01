import mongoose from "mongoose";
const { Schema } = mongoose

const friendshipSchema = new Schema({
    from: {
        type: Schema.Types.ObjectId, ref: 'user',
        required: true
    },
    to: {
        type: Schema.Types.ObjectId, ref: 'user',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'blocked'],
        default: 'pending', // optional default
        required: true,
    },
},
    { timestamps: true }
)

export const Friendship = mongoose.model('Friendship', friendshipSchema)