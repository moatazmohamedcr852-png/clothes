import express from "express";
// import { config } from "dotenv"
import { log } from "console";
import { bootstrap } from "./app.controller";
import { devConfig } from "./config/dev.env";
import { scheduleOfferExpiry } from "./modules/admin/offer.cron";

const app = express();
const port = devConfig.PORT;

// Start background jobs
scheduleOfferExpiry();

// Register routes and middleware BEFORE listening
bootstrap(app, express);

app.listen(port, () => {
    log("application is running on port", port);
});
