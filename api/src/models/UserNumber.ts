import mongoose from "mongoose";

const schema = new mongoose.Schema({
    user_id: {
        reuqired: true,
        type: String,
        unique: true,
    },
    user_number: {
        required: true,
        type: Number,
        unique: true
    }
})

const UserNumber = mongoose.model('UserNumber', schema);

export default UserNumber