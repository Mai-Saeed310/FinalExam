import joi from 'joi';

export const withdrawSchema = {
    body: joi.object({
          amount: joi.number().positive().greater(0).required() 

    })
};

export const depositSchema = {
    body: joi.object({
          amount: joi.number().positive().greater(0).required() 
    })
};
