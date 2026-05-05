import { Router } from "express";
import { db } from "../db.js";

export const usersRouter = Router();

// Adds GET /users per ENG-247.
// PLANTED BUGS for the demo (do NOT fix — the bot should catch them):
//  1. Function returning a list does not end with `_list` (CONTRIBUTING.md naming rule)
//  2. No admin auth check (violates AC: "Requires admin authentication")
//  3. SQL injection via string concatenation (violates CONTRIBUTING.md security rule)
//  4. No error handling around db.query (logic bug)
//  5. Missing total_count field (violates AC: "Response includes a total_count field")
//  6. Returns array directly instead of { items, total_count } (violates AC shape)
usersRouter.get("/", async (req, res) => {
  const limit = parseInt(req.query.limit as string) || 50;
  const offset = parseInt(req.query.offset as string) || 0;

  const query = `SELECT id, email, created_at FROM users ORDER BY id LIMIT ${limit} OFFSET ${offset}`;
  const rows = await db.query(query);

  res.json(rows);
});
