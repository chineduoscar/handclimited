import { createUserTable } from "../models/user.model.js";
// import { createProductTable } from '../models/product.model.js';

export async function initDb() {
  await createUserTable();
  // await createProductTable();
}