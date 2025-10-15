// To handle other errors, this extends to Error built in in JavaScript. This enables to put status code in defining the error.
class CustomAPIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const createCustomError = (message, statusCode) => {
  return new CustomAPIError(message, statusCode);
}

module.exports = {
  CustomAPIError,
  createCustomError
};