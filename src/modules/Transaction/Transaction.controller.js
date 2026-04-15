import { Router } from "express"; 
import { validation } from "../middlewares/validation.js";
import * as TS  from "./Transaction.service.js";
import { depositSchema, withdrawSchema } from "./Transaction.validation.js";
import { authentication } from "../middlewares/authentication.js";


export const transactionRouter = Router (); 


transactionRouter.get("/my",authentication, TS.getMyTransactions);
transactionRouter.post("/deposite",authentication,validation(depositSchema), TS.deposit);
transactionRouter.get("/:id",authentication, TS.getTransactionById);
transactionRouter.post("/withdraw",authentication,validation(withdrawSchema), TS.withdraw);
