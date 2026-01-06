import app from "./app";
import { env } from "./config/envhelper";

app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});

process.on("uncaughtException", (err) => {
  console.log("UNCAUGHT EXCEPTION! 💥 Shutting down...");
  console.log(err.name, err.message);
  process.exit(1);
});