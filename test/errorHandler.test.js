const httpErrors = require("http-errors");
const { notFoundHandler, errorHandler } = require("../src/infrastructure/web/middlewares/errorHandler");

describe("error handlers", () => {
  it("creates 404 error on notFoundHandler", () => {
    const next = jest.fn();
    notFoundHandler({}, {}, next);
    expect(next).toHaveBeenCalledWith(expect.any(httpErrors.HttpError));
    expect(next.mock.calls[0][0].status).toBe(404);
  });

  it("returns error payload with details", () => {
    const send = jest.fn();
    const status = jest.fn().mockReturnValue({ json: send });
    const res = { status };
    const err = httpErrors(422, "Invalid", { errors: [{ field: "status" }] });

    errorHandler(err, {}, res);

    expect(status).toHaveBeenCalledWith(422);
    expect(send).toHaveBeenCalledWith({ message: "Invalid", details: [{ field: "status" }] });
  });
});
