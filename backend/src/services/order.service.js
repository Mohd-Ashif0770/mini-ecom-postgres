import pool from "../config/db.js";
import appError from "../utils/appError.js";

export const createOrderService = async (user_id, items) => {
  //client for transaction
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    //1. get product ids
    const productIds = items.map((item) => item.product_id);

    //2 fetch products
    const productResult = await client.query(
      `
      SELECT id, price
      FROM products
      WHERE id = ANY($1)
      `,
      [productIds],
    );

    const products = productResult.rows;

    //3. calculate total price
    let totalAmount = 0;

    for (const item of items) {
      const product = products.find((p) => p.id === item.product_id);

      totalAmount += product.price * item.quantity;
    }

    //4 create order
    const orderResult = await client.query(
      `
      INSERT INTO orders(user_id, total_amount)
      VALUES ($1, $2)
      RETURNING *
      `,
      [user_id, totalAmount],
    );

    const order = orderResult.rows[0];

    //5 create order items
    const orderItems = [];
    for (const item of items) {
      const product = products.find((p) => p.id === item.product_id);

      await client.query(
        `
        INSERT INTO order_items(order_id, product_id, quantity, price)
        VALUES ($1, $2, $3, $4)
        `,
        [order.id, item.product_id, item.quantity, product.price],
      );

      orderItems.push({
        product_id: item.product_id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    await client.query("COMMIT");

    return {
      ...order,
      items: orderItems,
    };
  } catch (error) {
    await client.query("COMMIT");
    throw error;
  } finally {
    client.release();
  }
};

export const getOrderService = async (userId) => {
  const result = await pool.query(
    `     
    SELECT o.id, o.total_amount, o.status, 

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

    WHERE o.user_id = $1
    GROUP BY o.id     
        `,
    [userId],
  );

  const orders = result.rows;
  if (orders.length === 0) {
    throw appError(404, "Orders not found");
  }

  return orders;
};

export const getSingleOrderService = async (orderId, userId) => {
  const result = await pool.query(
    `     
       SELECT o.id, o.total_amount, o.status,

       json(
        json_build_object(
          'product_id', p.id,
          'product_name', p.name,
          'quantity', oi.quantity,
          'price', oi.price
        )
       ) AS items

       FROM orders o

       JOIN order_items oi
       ON o.id = oi.order_id

       JOIN products p
       ON p.id = oi.product_id

       WHERE o.id = $1
       AND  o.user_id = $2
        `,
    [orderId, userId],
  );

  const order = result.rows[0];
  if (!order) {
    throw appError(404, "Order not found");
  }

  return order;
};

export const cancelOrderService = async (orderId, userId) => {
  const result = await pool.query(
    `     
    SELECT * FROM orders
    WHERE id = $1
    AND user_id = $2
        `,
    [orderId, userId],
  );

  const order = result.rows[0];

  if (!order) {
    throw appError(404, "Order not exists");
  }

  if (order.status !== "pending") {
    throw appError(400, "Only pending order can be cancelled");
  }

  const updated = await pool.query(
    `
    UPDATE orders
    SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP
    WHERE id = $1
    RETURNING *
    `,
    [orderId],
  );

  return updated.rows[0];
};


