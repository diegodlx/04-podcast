import http from "http";
import url from "url";
import { HttpMethod } from "./utils/http-methods";
import { filterEpisodes, listAllPodcasts } from "./controllers/podcasts-controller";
import { Routes } from "./routes/routes";

export const app = async(req: http.IncomingMessage, res: http.ServerResponse) => {
    
    const parsedUrl = url.parse(req.url!, true);
    const pathname = parsedUrl.pathname; // The path without query string
    
    if (req.method === HttpMethod.GET && pathname === Routes.LIST) {
        await listAllPodcasts(req, res);
    } else if (req.method === HttpMethod.GET && pathname === Routes.FILTER) {
        await filterEpisodes(req, res)
    }
};