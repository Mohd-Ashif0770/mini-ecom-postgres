import pool from "../config/db.js";
import fs from "fs";
import path from "path";

const initDB = async () => {
  try {

    const sqlPath = path.join(process.cwd(), "src/data/schema.sql");
    const sql = await fs.readFileSync(sqlPath, "utf-8");

    await pool.query(sql);

    console.log("Database initialization completed");
  } catch (error) {
    console.log("Error in init Database");
    console.log(error.message);
  }
};

export default initDB;
