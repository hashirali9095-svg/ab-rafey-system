import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import Redis from "ioredis";

export const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: 2 })
  : null;

export const stats = { requests: 0, errors: 0 };
const memLimit = new Map();

export function cleanText(v) {
  return String(v || "").replace(/<[^>]*>?/gm, "").trim();
}

export function requestLogger(req, res, next) {
  const id = crypto.randomUUID();
  const start = Date.now();
  stats.requests += 1;
  res.setHeader("X-Request-Id", id);
  res.on("finish", () => {
    if (res.statusCode >= 500) stats.errors += 1;
    const ms = Date.now() - start;
    console.log(JSON.stringify({ id, m: req.method, p: req.path, s: res.statusCode, ms }));
  });
  next();
}

export function rateLimit(max = 10, windowSec = 60) {
  return async (req, res, next) => {
    const key = `rl:${req.ip}:${req.path}`;
    try {
      if (redis) {
        const count = await redis.incr(key);
        if (count === 1) await redis.expire(key, windowSec);
        if (count > max) return res.status(429).json({ error: "Too many requests" });
      } else {
        const now = Date.now();
        const rec = memLimit.get(key) || { n: 0, exp: now + windowSec * 1000 };
        if (now > rec.exp) { rec.n = 0; rec.exp = now + windowSec * 1000; }
        rec.n += 1;
        memLimit.set(key, rec);
        if (rec.n > max) return res.status(429).json({ error: "Too many requests" });
      }
      next();
    } catch {
      next();
    }
  };
}

export function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== "admin") return res.status(403).json({ error: "Forbidden" });
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
