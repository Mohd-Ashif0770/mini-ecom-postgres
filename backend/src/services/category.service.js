import pool from "../config/db.js";
import appError from "../utils/appError.js";

export const createCategoryService = async (name) => {
  const existingCategory = await pool.query(
    `
        SELECT * FROM categories
        WHERE name = $1        
        `,
    [name],
  );
  const category = existingCategory.rows[0];

  if (category) {
    throw appError(409, "Category already exists");
  }

  const result = await pool.query(
    `
        INSERT INTO categories(name)
        VALUES($1)
        RETURNING *
        `,
    [name],
  );

  return result.rows[0];
};

export const getCategoryService = async () => {
  const result = await pool.query(
    `
        SELECT * FROM categories     
        `,
  );

  if (result.rows.length === 0) {
    throw appError(404, "Categories not exists");
  }

  return result.rows;
};
