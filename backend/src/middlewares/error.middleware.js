const errorHandler = (err, req, res, next) => {
    const {statusCode = 500, message = "Internal server error" } = err;

    return res.status(statusCode).json({
        success: false,
        message
    })
}

export default errorHandler;