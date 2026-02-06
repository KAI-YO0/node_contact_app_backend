const constant = require('../constants')

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    console.log(statusCode);

    let errorTitle = "";

    switch(statusCode) {
        case constant.contrants.VALIDATION_ERROR:
            errorTitle = "Validation Field";
            break;
        case constant.constants.NOT_FOUND:
            errorTitle = "Not Found";
            break;
        case constant.constants.UNAUTHORIZED:
            errorTitle = "Unauthorized";
            break;
        case constant.constants.FORBIDDEN:
            errorTitle = "Forbidden";
            break;
        case constant.constants.SERVER_ERROR:
            errorTitle = "Server Error";
            break;
        default:
            errorTitle = "Unknow Error";
    }
    res.status(statusCode).json({
        title: errorTitle,
        message: error.message,
        stackTrace: err.stack
    })
}

module.exports = errorHandler;