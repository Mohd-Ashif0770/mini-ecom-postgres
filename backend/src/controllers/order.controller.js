import {
  cancelOrderService,
  createOrderService,
  getOrderService,
  getSingleOrderService,
} from "../services/order.service.js";
import { errorResponse, successResponse } from "../utils/response.js";

export const createOrder = async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!items) {
      return errorResponse(res, 400, "items required to place order");
    }

    const order = await createOrderService(req.user.id, items);

    return successResponse(res, 201, "Order created successfully", order);
  } catch (error) {
    next(error);
  }
};

export const getUserOrder = async (req, res, next) => {
  try {
    const orders = await getOrderService(req.user.id);

    return successResponse(res, 200, "User Orders fetched", orders);
  } catch (error) {
    next(error);
  }
};

export const getSingleOrder = async (req, res, next) => {
  try {
    const orderId = req.params.id;
    const userId = req.user.id;
    const order = await getSingleOrderService(orderId, userId);

    return successResponse(res, 200, "Single Order fetched", order);
  } catch (error) {
    next(error);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const orderId = req.params.id;
    const userId = req.user.id;

    const order = await cancelOrderService(orderId, userId);

    return successResponse(res, 200, " Order cancelled successfully", order);
  } catch (error) {
    next(error);
  }
};
