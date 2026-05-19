import { config } from "../../config.js";
export const handlerMetrics = (req, res) => {
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.set("Cache-Control", "no-cache, no-store, must-revalidate");
    res.send(`Hits: ${config.fileserverHits}`);
};
