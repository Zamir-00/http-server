import express from "express";
import { handlerReadiness } from "./api/handlers/handlerReadiness.js";
import { handlerMetrics } from "./api/handlers/handlerMetrics.js";  
import { middlewareLogging } from "./api/middlewares/middlewareLogging.js";
import { middlewareMetricsInc } from "./api/middlewares/middlewareMetricsInc.js";
import { handlerMetricsReset } from "./api/handlers/handlerMetricsReset.js";
const app = express();
const PORT = 8080;


app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogging);

app.get("/healthz", handlerReadiness);
app.get("/metrics", handlerMetrics);
app.get("/reset", handlerMetricsReset);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});