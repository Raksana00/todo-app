const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      return res.status(409).json({
        success: false,
        error: {
          code: 'CONFLICT',
          message: 'Email already exists',
          details: [],
        },
      });
    }
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message,
      details: err.details || [],
    },
  });
};

module.exports = errorHandler;
    let status_code = 500;
    if(err.status_code !== null && err.status_code !== undefined){
        status_code = err.status_code;
    }
    let err_code = "Internal Server Error";
    if(err.code !== null && err.code !== undefined){
        err_code = err.code;
    }
    let message = "Server error!";
    if(err.message !== null && err.message !== undefined){
        message = err.message;
    }
    let details = [];
    if(err.details !== null && err.details !== undefined){
        details = err.details;
    }
    if(err.code === "P2002"){
        status_code = 409;
        err_code = "Conflict";
        message = "This information is already exist.";
    }else if(err.code === "P2025"){
        status_code = 404;
        err_code = "Not Found";
        message = "Requested information was not found.";
    }
    res.status(status_code).json({
        success: false,
        error: {
            code: err_code,
            message: message,
            details: details
        }
    })

export default errorHandler;
