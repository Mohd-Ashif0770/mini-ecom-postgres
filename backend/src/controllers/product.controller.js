import {
  createProductService,
  deleteProductService,
  getProductByIdService,
  getProductsService,
  updateProductService,
} from "../services/product.service.js";
import { errorResponse, successResponse } from "../utils/response.js";

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, image, category_id } = req.body;

    const product = await createProductService(
      name,
      description,
      price,
      image,
      category_id,
    );

    return successResponse(res, 201, "Product created", product);
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const products = await getProductsService();
    if (products.length === 0) {
      return errorResponse(res, 404, "Products does not exists");
    }

    return successResponse(res, 200, "Products fetched successfully", products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await getProductByIdService(req.params.id);
    if (!product) {
      return errorResponse(res, 404, "Product not found");
    }

    return successResponse(res, 200, "Product fetched successfully", product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { name, description, price, image, category_id } = req.body;
    const { id } = req.params;

    const product = await updateProductService(
      id,
      name,
      description,
      price,
      image,
      category_id,
    );

    return successResponse(res, 200, "Product updated", product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await deleteProductService(req.params.id);

    return successResponse(res, 200, "Product deleted successfully", product);
  } catch (error) {
    next(error);
  }
};
