const appError = (statusCode, message="Something went wrong") => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export default appError;
