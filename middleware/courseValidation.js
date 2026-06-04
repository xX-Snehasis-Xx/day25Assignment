const { body, validationResult } = require("express-validator");

const validateCourse = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Course name is required"),

    body("duration")
        .trim()
        .notEmpty()
        .withMessage("Course duration is required"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: errors.array()[0].msg,
            });
        }

        next();
    },
];

module.exports = validateCourse;