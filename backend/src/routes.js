import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "./db.js";
import { cleanText, rateLimit, redis, requireAdmin, stats } from "./middleware.js";

const router = Router();
const inquirySchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(200),
  phone: z.string().regex(/^\+92\s?3\d{2}\s?\d{3}\s?\d{4}$/),
  company: z.string().max(150).optional().default(""),
  service: z.string().min(1).max(100),
  message: z.string().min(1).max(2000),
  hp: z.string().max(0).optional(),
});

router.get("/healthz", (_req, res) => res.json({ status: "ok" }));

router.get("/readyz", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    if (redis) await redis.ping();
    res.json({ status: "ready" });
  } catch {
    res.status(503).json({ status: "unavailable" });
  }
});

router.get("/metrics", requireAdmin, (_req, res) => res.json(stats));

router.post("/api/v1/inquiries", rateLimit(5, 60), async (req, res) => {
  const idem = req.headers["idempotency-key"];
  if (idem && redis && (await redis.get(`idem:${idem}`))) {
    return res.status(200).json({ ok: true, duplicate: true });
  }
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const d = parsed.data;
  const { rows } = await pool.query(
    `INSERT INTO inquiries (name, email, phone, company, service, message)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, created_at`,
    [cleanText(d.name), d.email.trim(), d.phone.trim(), cleanText(d.company), cleanText(d.service), cleanText(d.message)]
  );
  if (idem && redis) await redis.set(`idem:${idem}`, "1", "EX", 300);
  res.status(201).json({ ok: true, id: rows[0].id });
});

router.post("/api/v1/auth/login", rateLimit(5, 300), async (req, res) => {
  const { email, password } = req.body || {};
  if (email !== process.env.ADMIN_EMAIL) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(String(password || ""), process.env.ADMIN_PASSWORD_HASH || "");
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ sub: email, role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });
  res.json({ token });
});

router.get("/api/v1/admin/inquiries", requireAdmin, async (_req, res) => {
  const { rows } = await pool.query("SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 100");
  res.json({ inquiries: rows });
});

router.get("/api/v1/content", async (_req, res) => {
  const { rows } = await pool.query("SELECT key, value FROM site_content");
  res.json({ content: rows });
});

router.put("/api/v1/admin/content", requireAdmin, async (req, res) => {
  const key = cleanText(req.body?.key).slice(0, 60);
  const value = cleanText(req.body?.value).slice(0, 2000);
  if (!key || !value) return res.status(400).json({ error: "Key and value required" });
  await pool.query(
    `INSERT INTO site_content (key, value) VALUES ($1, $2)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    [key, value]
  );
  await pool.query("INSERT INTO audit_logs (actor, action, meta) VALUES ($1, $2, $3)", [
    req.user.sub, "update_content", key,
  ]);
  res.json({ ok: true });
});

export default router;
