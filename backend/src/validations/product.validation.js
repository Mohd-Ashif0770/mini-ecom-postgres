import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(1, "price is required"),
  image: z.string().min(1, "Image url is required"),
  category_id: z.coerce.number().min(1, "category id is required"),
});

export const updateProductSchema = z.object({
  name: z.string().min(1, "Product name is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  price: z.coerce.number().min(1, "price is required").optional(),
  image: z.string().min(1, "Image url is required").optional(),
  category_id: z.coerce.number().min(1, "category id is required").optional(),
});
