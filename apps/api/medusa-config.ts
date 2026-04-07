import { loadEnv, defineConfig } from "@medusajs/framework/utils"

loadEnv(process.env.NODE_ENV || "development", process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },
  },
  admin: {
    backendUrl: process.env.MEDUSA_BACKEND_URL || "http://localhost:9000",
  },
  modules: [
    // Custom marketplace modules
    {
      resolve: "./src/modules/listings",
      options: {},
    },
    {
      resolve: "./src/modules/vendors",
      options: {},
    },
    {
      resolve: "./src/modules/messaging",
      options: {},
    },
    {
      resolve: "./src/modules/escrow",
      options: {},
    },
    {
      resolve: "./src/modules/reputation",
      options: {},
    },
    // File storage — S3 / MinIO
    {
      resolve: "@medusajs/file-s3",
      options: {
        file_url: process.env.S3_FILE_URL,
        access_key_id: process.env.S3_ACCESS_KEY_ID,
        secret_access_key: process.env.S3_SECRET_ACCESS_KEY,
        region: process.env.S3_REGION || "us-east-1",
        bucket: process.env.S3_BUCKET || "rabot-bazaar",
        endpoint: process.env.S3_ENDPOINT,
      },
    },
    // Notifications
    {
      resolve: "@medusajs/notification-sendgrid",
      options: {
        channels: ["email"],
        api_key: process.env.SENDGRID_API_KEY,
        from: process.env.SENDGRID_FROM || "noreply@rabotbazaar.com",
      },
    },
    // Payment — Stripe
    {
      resolve: "@medusajs/payment-stripe",
      options: {
        apiKey: process.env.STRIPE_API_KEY,
        webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
        automaticCapture: true,
      },
    },
  ],
})
