import {Request, Response} from "express";
import {config} from "../../config.js";

export const handlerMetricsReset = (req: Request, res: Response) => {
    config.fileserverHits = 0;
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.set("Cache-Control", "no-cache, no-store, must-revalidate");
    res.send(`Hits reset to: ${config.fileserverHits}`);
}