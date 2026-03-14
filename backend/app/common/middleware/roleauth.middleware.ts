
import type { ErrorResponse } from "../dto/response.helper";
import { type ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const response: ErrorResponse = {
    success: false,
    error_code: (err?.status ?? 500) as number,
    message: (err?.message ?? "Something went wrong!") as string,
    data: err?.data ?? {},
  };

  // Hide stack trace in production
  if (process.env.NODE_ENV === "production") {
    delete (response as any).stack;
  } else if (err?.stack) {
    (response as any).stack = err.stack;
  }

  res.status(response.error_code).send(response);
  next();
};

export default errorHandler;