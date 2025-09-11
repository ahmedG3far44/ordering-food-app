import fs from "fs";
import cors from "cors";
import https from "https";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./configs/db";
import apiRoutes from "./routes/root.route";

const app = express();
const port = process.env.PORT || 3000;
const nodeEnv = process.env.NODE_ENV || "dev";

dotenv.config();

connectDB()
  .then(() => {
    app.use(
      cors({
        origin: "*",
        allowedHeaders: ["Content-Type", "Authorization"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
      })
    );
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.get("/", (req, res) => {
      res.send("Hello World");
    });
    app.use("/api/v1", apiRoutes);
    if (nodeEnv === "dev") {
      app.listen(port, () => {
        console.log(`Server is running ${nodeEnv} environment on port ${port}`);
      });
    } else {
      const sslOptions = {
        key: fs.readFileSync(process.env.SSL_KEY_PATH as string),
        cert: fs.readFileSync(process.env.SSL_CERT_PATH as string),
      };
      https.createServer(sslOptions, app).listen(443, () => {
        console.log(`Server is running ${nodeEnv} environment on port 443`);
      });
    }
  })
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });
