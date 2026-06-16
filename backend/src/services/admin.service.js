import pool from "../config/db.js";
import appError from "../utils/appError.js";

export const getOrdersService = async () => {
  const result = await pool.query(
    `
        SELECT o.id, o.total_amount, o.status, o.created_at,

        json_agg(
          json_build_object(
             'product_id', p.id,
             'product_name', p.name,
             'quantity', oi.quantity,
             'price', oi.price
          )
        ) AS items

        FROM orders o

        JOIN order_items oi
        ON oi.order_id = o.id

        JOIN products p
        ON p.id = oi.product_id
        GROUP BY o.id
        `,
  );

  const orders = result.rows;
  if (orders.length === 0) {
    throw appError(404, "orders not exists");
  }

  return orders;
};
