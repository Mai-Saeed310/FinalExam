import mongoose from "mongoose";
import { bankAccount_enum } from "../common/enum/bankAccount.enum.js";
const { Schema } = mongoose;

const bankAccountSchema = new Schema({
    bankAccountId: {
        type: Schema.Types.ObjectId,
        required: true,
        unique:true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "userModel",
        required: true
    },
    accountNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    balance: {
        type: Number,
        default: 0,
        min: 0
    },
    currency: {
        type: String,
        default: "EGP",
        uppercase: true
    },
    status: {
        type: String,
        enum: Object.values(bankAccount_enum),
        default: bankAccount_enum.active
    }
}, {
    timestamps: true,
    strictQuery: true
});

export const bankAccountModel = mongoose.model("BankAccount", bankAccountSchema);