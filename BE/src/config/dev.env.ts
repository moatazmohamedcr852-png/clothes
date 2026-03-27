import { config } from "dotenv"
config();
export const devConfig = {
    PORT: process.env.PORT,
    DB_URL: process.env.DB_URL as string,
    CLOUD_NAME: process.env.CLOUD_NAME,
    API_KEY: process.env.API_KEY,
    API_SECRET: process.env.API_SECRET,
    EMAIL: process.env.EMAIL,
    PASS: process.env.PASS,
    SECRET_KEY: process.env.SECRET_KEY,
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
    ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
}