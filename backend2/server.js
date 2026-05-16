import "../config/env.js";
import cors from "cors";
import express from "express";
import route from "./routes/routes.js";
import logger from "../ressources/logger.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost",
    credentials: true,
  })
);
app.use(express.json());

app.use("/api", route);

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => {
  logger.info({ port }, 'Backend2 démarré');
});
