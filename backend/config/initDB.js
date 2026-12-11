import { createUserTable } from "../models/user.model.js";
import { createContactTable } from "../models/contact.model.js";

export async function initDb() {
  await createUserTable();
  await createContactTable();
}
