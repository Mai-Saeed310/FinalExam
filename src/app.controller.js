import express from "express";
import { checkConncetionDB } from "./DB/connectionDB.js";
import { userRouter } from "./modules/users/user.controller.js";
import cors from 'cors'; 
import { PORT } from "../config/config.service.js";
import helmet from "helmet"
import { rateLimit } from 'express-rate-limit'
import { bankAccountRouter } from "./modules/BankAccount/BankAccount.controller.js";
import { transactionRouter } from "./modules/Transaction/Transaction.controller.js";

const app = express(); 
const port = PORT ; 


const bootstrap = async () => { 

    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000, 
        limit: 50
    })

    app.use(limiter)

    checkConncetionDB(); 
    app.use(cors());
    app.use(helmet()); 
    app.use(express.json());
    app.use("/auth",userRouter);
    app.use("/accounts",bankAccountRouter);
    app.use("/transactions",transactionRouter);

    

    app.get("/", (req,res)=>{
    res.status(200).send("Let's start our final exam ");
    });

    app.use("{/*demo}",(req,res)=>{
        throw new Error(`This page ${req.originalUrl} Not found`,{cause:404});   

});

    // Global Error Middleware
    app.use((err, req, res, next) => 

    res.status(500).json({
        status: err.cause || 500,
        message: err.message
    }));


    app.listen(port,()=>{
        console.log(`Server is running on ${PORT}`);
    });
};



export default bootstrap ; 


