import dotenv from "dotenv";
dotenv.config({ path: "./config/.env" });

let port = process.env.PORT;
let connection_url = process.env.CONNECTION_URL;
let adminSignature = process.env.ADMIN_SIGNATURE;
let userSignature = process.env.USER_SIGNATURE;
let saltRound = process.env.SALT_ROUND;
let baseUrl = process.env.BASE_URL;
export default port = {
  port,
  connection_url,
  adminSignature,
  userSignature,
  saltRound,
  baseUrl,
};
