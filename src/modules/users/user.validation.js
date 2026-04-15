import joi from "joi"
import { general_rules } from "../../utilities/generalRules.js";
import { roleEnum } from "../../common/enum/user.enum.js";


export const signUpSchema = {
    body: joi.object({
        fullName: joi.string().trim().min(3).max(40).required(),
        password: general_rules.password.required(),
        email: general_rules.email.required(),
        role: joi.string().valid(...Object.values(roleEnum))

    }).required().messages({
    "any.required": "Body must not be empty"
}), 

};


export const signInSchema = {
    body: joi.object({
        email: general_rules.email.required(),
        password: general_rules.password.required(),
    }).required().messages({
    "any.required": "Body must not be empty"
}),
}
