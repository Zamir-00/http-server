import {config} from "../../config.js";
import {Request, Response, NextFunction} from "express";

export function middlewareMetricsInc(_: Request, __: Response, next: NextFunction) {
    config.fileserverHits++;
    next();
}