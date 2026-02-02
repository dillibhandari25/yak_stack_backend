class ApiResponse {
  constructor({ data = null, message = "OK", statusCode = 200 }) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
  }
}

export { ApiResponse };
