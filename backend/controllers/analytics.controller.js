import { sql } from "../config/db.js";

export async function getAnalytics(req, res) {
  try {
    const [data] = await sql`
      SELECT
        (SELECT COUNT(*)::int FROM contacts) AS "contactMessages",
        (SELECT COUNT(*)::int FROM contacts WHERE is_read = FALSE) AS "unreadMessages",
        (SELECT COUNT(*)::int FROM users WHERE role IN ('admin', 'superadmin')) AS "teamAccounts"
    `;
    res.status(200).json({ status: true, message: "Analytics fetched", data });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ status: false, message: "Server error", error: "Server error" });
  }
}
