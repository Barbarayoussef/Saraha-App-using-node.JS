import express from "express";
import { databaseConnection } from "./database/connection.js";
import authRouter from "./modules/auth/auth.controller.js";
import userRouter from "./modules/user/user.controller.js";
import messageRouter from "./modules/message/message.controller.js";
import env from "../config/env.service.js";
import client from "./database/redis.connection.js";

export const bootstrap = async () => {
  const app = express();
  app.use(express.json());
  await client.set("example", "sara7a");
  app.use(express.urlencoded({ extended: true }));
  app.use("/uploads", express.static("uploads"));
  databaseConnection();
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/message", messageRouter);
  app.listen(env.port, () => console.log("Server is running on port 3000"));
};
