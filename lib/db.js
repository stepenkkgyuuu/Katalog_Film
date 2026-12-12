import mysql from "mysql2/promise";

const globalForDb = globalThis;

const db =
  globalForDb.__filmKatalogPool ??
  mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "film_katalog",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__filmKatalogPool = db;
}

export default db;