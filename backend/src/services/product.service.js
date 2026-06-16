import pool from "../config/db.js";
import appError from "../utils/appError.js";

export const createProductService = async (
  name,
  description,
  price,
  image,
  category_id,
) => {
  const result = await pool.query(
    `
        INSERT INTO products(name, description, price, image, category_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
        `,
    [name, description, price, image, category_id],
  );

  return result.rows[0];
};

export const getProductsService = async () => {
  const result = await pool.query(
    `
        SELECT p.*, c.name AS category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        `,
  );

  return result.rows;
};

export const getProductByIdService = async (id) => {
  const result = await pool.query(
    `
        SELECT p.*, c.name AS category_name
        FROM products p
        JOIN categories c
        ON p.category_id = c.id
        WHERE p.id = $1
       `,
    [id],
  );

  return result.rows[0];
};

export const updateProductService = async (
  id,
  name,
  description,
  price,
  image,
  category_id,
) => {
  const updatedProduct = await pool.query(
    `
        UPDATE products
        SET name = $1, description = $2, price = $3, image = $4, category_id = $5, updated_at = CURRENT_TIMESTAMP
        WHERE id = $6
        RETURNING *
        `,
    [name, description, price, image, category_id, id],
  );

  const product = updatedProduct.rows[0];
  if (!product) {
    throw appError(404, "Product not found");
  }

  const result = await pool.query(
    `
        SELECT p.*, c.name AS category_name
        FROM products p
        JOIN categories c
        ON p.category_id = c.id
        WHERE p.id = $1
       `,
    [id],
  );

  return result.rows[0];
};

export const deleteProductService = async (id) => {
  const result = await pool.query(
    `
        DELETE FROM products
        WHERE id = $1
        RETURNING *
        `,
    [id],
  );

  const product = result.rows[0];
  if (!product) {
    throw appError(404, "product not found");
  }

  return product;
};
