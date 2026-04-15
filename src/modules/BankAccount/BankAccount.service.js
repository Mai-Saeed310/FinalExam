import { bankAccountModel } from "../../models/BankAccount.model.js";



export const getMyAccount = async (req, res, next)=> {
    
 const account = await bankAccountModel.findOne({ userId: req.user.id });

        if (!account) {
        throw new Error("Account not found",{cause:409});

        }
      return res.status(200).json({ message: "done", data: account  });
};

