import { errorResponse } from "../utils/response.js";
import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return errorResponse(res, 401, "Unauthorized, token not provided");
    }
    //decode token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return errorResponse(res, 401, "Unauthorized, invalid token provided");
    }

    req.user = decoded;

    return next();
  } catch (error) {
    next(error);
  }
};

export default protect;
