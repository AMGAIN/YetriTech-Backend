const {check, validationResult} = require('express-validator');

exports.validateLogin = [
    check('username').notEmpty().withMessage('Username is required'),
];