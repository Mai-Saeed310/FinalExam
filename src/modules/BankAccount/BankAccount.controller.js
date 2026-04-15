import { Router } from "express"; 
import { authentication } from "../middlewares/authentication.js";
import * as BC from "./BankAccount.service.js";


export const bankAccountRouter = Router (); 



bankAccountRouter.get("/me",authentication, BC.getMyAccount);


