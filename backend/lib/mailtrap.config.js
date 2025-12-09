import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); // explicitly points to backend/.env

import { MailtrapClient } from "mailtrap";

const TOKEN = process.env.MAILTRAP_API_TOKEN;
console.log("MAILTRAP TOKEN:", TOKEN); // should now show the token

export const mailtrapClient = new MailtrapClient({
  token: TOKEN,
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Shabbir",
};
