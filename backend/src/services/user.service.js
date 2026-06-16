import pool from "../config/db.js";
import appError from "../utils/appError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUserService = async (name, email, password) => {
  const existingUser = await pool.query(
    `
    SELECT * FROM users
    WHERE email = $1
    `,
    [email],
  );

  const user = existingUser.rows[0];
  if (user) {
    throw appError(400, "Email already exists");
  }

  const hashed = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users(name, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, name, email
    `,
    [name, email, hashed],
  );

  return result.rows[0];
};

export const loginUserService = async (email, password) => {
  const existingUser = await pool.query(
    `
        SELECT * FROM users
        WHERE email = $1
        `,
    [email],
  );
  const user = existingUser.rows[0];

  if (!user) {
    throw appError(400, "Invalid credentials");
  }

  //compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw appError(400, "Invalid credentials");
  }

  //generate token
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const getProfileService = async (id) => {
  const result = await pool.query(
    `
        SELECT * FROM users
        WHERE id = $1
        `,
    [id],
  );

  const user = result.rows[0];

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};
