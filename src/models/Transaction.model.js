import mongoose from "mongoose";
import { transactionStatus_enum, transactionType_enum } from "../common/enum/transfer.status.enum.js";

const { Schema } = mongoose;

const transactionSchema = new Schema({

    accountId: {
        type: Schema.Types.ObjectId,
        ref: "BankAccount",
        required: true
    },
    type: {
        type: String,
        enum:  Object.values(transactionType_enum),
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: [0.01, "Amount must be greater than 0"]
    },
    balanceBefore: {
        type: Number,
        required: true
    },
    balanceAfter: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: Object.values(transactionStatus_enum),
        default: transactionStatus_enum.completed
    }

}, {
    timestamps: true,
    strictQuery: true
});

export const transactionModel = mongoose.model("Transaction", transactionSchema);