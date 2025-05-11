import { Response } from "express";

export class ErrorResponse {
  static badRequest = (res: Response, error: Error): Response =>
    ErrorResponse.error(res, 400, error.name, error.message);

  static forbidden = (res: Response, error: Error): Response =>
    ErrorResponse.error(res, 403, error.name, error.message);

  static notFound = (res: Response): Response =>
    ErrorResponse.error(res, 404, "NotFound", "Resource Not Found");

  private static error = (
    res: Response,
    status: number,
    title: string,
    detail: string,
  ) =>
    res.status(status).json({
      status: status,
      title: title,
      detail: detail,
    });
}
