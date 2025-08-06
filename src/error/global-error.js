import logger from "../helpers/log/logger.js";

export const globalError = (err, _req, res, _next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal server error";

    if (statusCode.toString().startsWith("5")) {
        logger.error(`${statusCode} ${message}`);
    }

    return res.status(statusCode).json({
        statusCode,
        message,
    });
};
