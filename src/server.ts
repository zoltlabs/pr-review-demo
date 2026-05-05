import express from "express";
import { healthRouter } from "./routes/health.js";
import { usersRouter } from "./routes/users.js";

const app = express();
app.use(express.json());

app.use("/health", healthRouter);
app.use("/users", usersRouter);

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`Demo API listening on :${port}`);
});
