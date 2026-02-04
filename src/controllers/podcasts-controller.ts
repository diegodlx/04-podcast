import { IncomingMessage, ServerResponse } from "http";
import { serviceListPodcasts } from "../services/list-podcasts-service";
import { serviceFilterPodcasts } from "../services/filter-episodes-service";
import { ContentType } from "../utils/content-type";
import { StatusCode } from "../utils/status-code";

export const listAllPodcasts = async (req: IncomingMessage, res: ServerResponse) => {
    const content = await serviceListPodcasts();
    res.writeHead(content.statusCode, {"content-type": ContentType.JSON});
    res.end(`PODCASTS: ${JSON.stringify(content.body)}`);

};

export const filterEpisodes = async (req: IncomingMessage, res: ServerResponse ) => {
    
    const content = await serviceFilterPodcasts(req, res);
    const contentType = content.statusCode == StatusCode.OK? `"{content-type": ${ContentType.JSON}}` : `"{content-type": ${ContentType.TEXT}}`
    res.writeHead(content.statusCode, {contentType});
    res.end(`PODCASTS: ${JSON.stringify(content.body)}`);

};