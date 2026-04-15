import { bankAccount_enum } from "../../common/enum/bankAccount.enum.js";
import { transactionStatus_enum, transactionType_enum } from "../../common/enum/transfer.status.enum.js";
import { bankAccountModel } from "../../models/BankAccount.model.js";
import { transactionModel } from "../../models/Transaction.model.js";


export const getMyTransactions = async (req, res, next) => {
    const account = await bankAccountModel.findOne({ userId: req.user._id });

    if (!account) {
        throw new Error("Account not found", { cause: 404 });
    }

    const page = 1;
    const limit = 5;

    const transactions = await transactionModel
        .find({ accountId: account._id })
        .skip((page - 1) * limit)
        .limit(limit);

    const total = await transactionModel.countDocuments({
        accountId: account._id
    });

    res.status(200).json({
        message: "done",
        pagination: {
            total,
            page,
            pages: Math.ceil(total / limit)
        },
        data: transactions
    });
};


export const getTransactionById = async (req, res, next) => {
     const { id } = req.params;
     const account = await bankAccountModel.findOne({ userId: req.user._id });  

    if (!account) {
        throw new Error("Account not found", { cause: 404 });
    }
    const transaction = await transactionModel.findOne({ 
        _id: id, 
        accountId: account._id 
    });

   if (!transaction) {
        throw new Error(" transaction not found", { cause: 404 }); 
    }

   return res.status(200).json({ 
            message: "Transaction details retrieved successfully", 
            data: transaction 
        });

};


export const deposit = async (req, res, next) => {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
        throw new Error("Invalid amount", { cause: 400 });
    }

    const account = await bankAccountModel.findOne({ userId: req.user._id });

    if (!account) {
        throw new Error("Account not found", { cause: 404 });
    }

    if (
        account.status === bankAccount_enum.frozen ||
        account.status === bankAccount_enum.inactive
    ) {
        throw new Error("Account is frozen or inactive", { cause: 403 });
    }

    const balanceBefore = account.balance;
    const balanceAfter = balanceBefore + amount;

    await bankAccountModel.updateOne(
        { _id: account._id },
        { $inc: { balance: amount } }
    );

    const transaction = await transactionModel.create({
        accountId: account._id,
        type: transactionType_enum.deposit,
        amount,
        balanceBefore,
        balanceAfter,
        status: transactionStatus_enum.completed
    });

    return res.status(200).json({
        message: "Deposit successful",
        data: transaction
    });
};

export const withdraw = async (req, res, next) => {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
        return next(new Error("Invalid amount", { cause: 400 }));
    }
    const account = await bankAccountModel.findOne({ userId: req.user._id });
    
    if (!account) {
        return next(new Error("Account not found", { cause: 404 }));
    }

    if (account.status === bankAccount_enum.frozen || account.status === bankAccount_enum.inactive) {
        return next(new Error("Account is frozen or inactive", { cause: 403 }));
    }

    if (account.balance < amount) {
        return next(new Error("Insufficient balance", { cause: 400 }));
    }

    const balanceBefore = account.balance;
    const balanceAfter = balanceBefore - amount;

    account.balance = balanceAfter;
    await account.save();

    const transaction = await transactionModel.create({
        accountId: account._id,
        type: transactionType_enum.withdraw,
        amount,
        balanceBefore,
        balanceAfter,
        status:transactionStatus_enum.completed
        
    });

    return res.status(200).json({
        message: "Withdrawal processed successfully",
        data: transaction
    });
};