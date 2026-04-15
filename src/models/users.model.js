import mongoose from "mongoose";
import { roleEnum } from "../common/enum/user.enum.js";
const { Schema } = mongoose;

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 20,
        trim: true,
        },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    role: {
        type: String,
        enum: Object.values(roleEnum),
        default: roleEnum.user
        },

    password: {
        type: String,
        minLength: 6,
        select: false
    }

    }, {
        timestamps: true,
        strictQuery: true
    })



export const userModel = mongoose.model("userModel", userSchema);
