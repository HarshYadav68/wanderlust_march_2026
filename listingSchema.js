const Joi = require("joi");

const listingSchema = Joi.object({
    listing : Joi.object({
        title : Joi.string().required().min(1).max(1000),
        description : Joi.string().required().min(1).max(1000),
        image : Joi.object({
            url : Joi.string().min(2).max(1000).required(),
            fileName : Joi.string(),
        }).optional(),
        price : Joi.number().min(0).max(10000000000000).required(),
        location : Joi.string().min(1).max(200).required(),
        country : Joi.string().min(1).max(50).required()
    }).required()
})

module.exports = listingSchema;