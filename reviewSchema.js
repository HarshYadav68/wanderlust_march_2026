const Joi = require("joi");

const reviewSchema = Joi.object({
    review : Joi.object({
        rating : Joi.number().min(1).max(5).default(4).required(),
        comment : Joi.string().min(0).max(1000).required()
    }).required()
})

module.exports = reviewSchema;