import joi from "joi"
import { Types } from "mongoose";


export const customID = (value,helper)=> {
   const isValid = Types.ObjectId.isValid(value)
   return isValid ? value : helper.message("invalid mongodb id")
}

export const general_rules = {
    email: joi.string().trim().email().required(),
    password: joi.string().min(6).required(),
    id: joi.string().custom(customID)
}

