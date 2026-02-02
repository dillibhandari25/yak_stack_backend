import winston from "winston";

const logFormat = winston.format.printf(({ level, message, timestamp, meta }) => {
  const metaString = meta ? ` ${JSON.stringify(meta)}` : "";
  return `${timestamp} ${level}: ${message}${metaString}`;
});

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    logFormat
  ),
  transports: [new winston.transports.Console()],
});

export { logger };
