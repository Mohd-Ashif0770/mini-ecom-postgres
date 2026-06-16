import { createCategoryService, getCategoryService } from "../services/category.service.js";
import { errorResponse, successResponse } from "../utils/response.js";

export const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return errorResponse(res, 400, "Category name is required");
    }
    const category = await createCategoryService(name);

    return successResponse(res, 201, "Category created", category);
  } catch (error) {
    next(error);
  }
};

export const getCategory = async (req, res, next) => {
  try {
    const categories = await getCategoryService();

    return successResponse(
      res,
      200,
      "Categories fetched successfully",
      categories,
    );
  } catch (error) {
    next(error);
  }
};
