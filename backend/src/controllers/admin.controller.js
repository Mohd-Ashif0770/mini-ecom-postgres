import { getOrdersService } from "../services/admin.service.js";
import { successResponse } from "../utils/response.js";

export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await getOrdersService();

    return successResponse(res, 200, "Orders fetched successfully", orders);
  } catch (error) {
    next(error);
  }
};
