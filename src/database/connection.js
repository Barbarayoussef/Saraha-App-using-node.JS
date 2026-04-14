import mongoose from "mongoose";
import env from "../../config/env.service.js";
export const databaseConnection = async () => {
  try {
    await mongoose.connect(env.connection_url);
    console.log("Connected to database");
  } catch (err) {
    console.log(err);
  }
};
