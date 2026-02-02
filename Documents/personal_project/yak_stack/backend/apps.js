import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss";
import morgan from "morgan";
import routes from "./routers/index.js";
import { apiLimiter } from "./middleware/rateLimit.middleware.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { ApiError } from "./utils/apiError.js";
import { logger } from "./utils/logger.js";

const app = express();

// Custom XSS sanitization middleware
const sanitizeValue = (value) => {
  if (typeof value === "string") {
    return xss(value);
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value && typeof value === "object") {
    return sanitizeObject(value);
  }
  return value;
};

const sanitizeObject = (obj) => {
  const sanitized = {};
  for (const key of Object.keys(obj)) {
    sanitized[key] = sanitizeValue(obj[key]);
  }
  return sanitized;
};

const xssMiddleware = (req, _res, next) => {
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  next();
};

const resolveCorsOrigin = () => {
  const raw = process.env.CORS_ORIGIN || "";
  if (raw.trim() === "*") {
    return "*";
  }
  const list = raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  return list;
};

// Manual CORS middleware for Express 5 compatibility
app.use((req, res, next) => {
  const allowedOrigins = resolveCorsOrigin();
  const origin = req.headers.origin;
  
  if (allowedOrigins === "*") {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else if (origin) {
    // Allow any localhost origin for development
    if (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }
  }
  
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginOpenerPolicy: { policy: "unsafe-none" },
}));
app.use((req, _res, next) => {
  if (req.body) {
    req.body = mongoSanitize.sanitize(req.body);
  }
  if (req.params) {
    req.params = mongoSanitize.sanitize(req.params);
  }
  if (req.headers) {
    req.headers = mongoSanitize.sanitize(req.headers);
  }
  next();
});
app.use(xssMiddleware);
app.use(morgan("tiny", { stream: { write: (msg) => logger.info(msg.trim()) } }));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());
app.use(express.static("public"));

app.use(apiLimiter);
app.use("/api/v1", routes);

app.use((_req, _res, next) => {
  next(new ApiError(404, "Route not found"));
});

app.use(errorMiddleware);

export { app };
