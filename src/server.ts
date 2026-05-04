import express from "express";
import { healthRouter } from "./routes/health.js";

const app = express();
app.use(express.json());

app.use("/health", healthRouter);

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`Demo API listening on :${port}`);
});
