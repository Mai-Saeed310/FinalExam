import mongoose from "mongoose";
const { Schema } = mongoose;

const beneficiarySchema = new Schema({
    ownerUserId: {
        type: Schema.Types.ObjectId,
        ref: "userModel",
        required: true
    },
    accountNumber: {
        type: String,
        required: true,
        trim: true
    },
    bankName: {
        type: String,
        required: true,
        trim: true
    },
    nickname: {
        type: String,
        trim: true
    }
}, {
    timestamps: true,
    strictQuery: true
});

export const beneficiaryModel = mongoose.model("Beneficiary", beneficiarySchema);