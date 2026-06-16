import {
  registerUserService,
  loginUserService,
  getProfileService,
} from "../services/user.service.js";
import { successResponse } from "../utils/response.js";

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const user = await registerUserService(name, email, password);

    return successResponse(res, 201, "User Registered successfully", user);
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await loginUserService(email, password);

    res.cookie("token", token, { httpOnly: true });

    return successResponse(res, 200, "User login successful", user);
  } catch (error) {
    next(error);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    res.clearCookie("token");
    return successResponse(res, 200, "User logout successful");
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const { id } = req.user;
    const user = await getProfileService(id);

    return successResponse(res, 200, "User profile fetched", user);
  } catch (error) {
    next(error);
  }
};
