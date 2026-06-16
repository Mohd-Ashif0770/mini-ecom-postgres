import { errorResponse } from "../utils/response.js";

const admin = (req, res, next) => {
  if (!req.user) {
    return errorResponse(res, 401, "Unauthorized, Authentication required");
  }

  if (req.user.role !== "admin") {
    return errorResponse(res, 403, "admin action required");
  }

  return next();
};

export default admin;