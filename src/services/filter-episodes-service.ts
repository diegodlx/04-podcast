import { IncomingMessage, ServerResponse } from "http";
import { readPodcastsFromFile } from "../repositories/podcasts-repository";
import url from "url";
import { PodcastModel } from "../models/podcast-model";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterPodcasts = async (req: IncomingMessage, res: ServerResponse): Promise<PodcastTransferModel> => {
    const parsedUrl = url.parse(req.url!, true);
    const query = parsedUrl.query; // The query string as an object
    const data = await readPodcastsFromFile();
    let filteredData: PodcastModel[] = data;

    if (Object.hasOwn(query, "podcastName")) {
        filteredData = filteredData.filter((podcast: PodcastModel) => podcast.podcastName===query.podcastName);
    };

    if (Object.hasOwn(query, "episode")) {
        filteredData = filteredData.filter((podcast: PodcastModel) => podcast.episode===query.episode);
    };

    if (Object.hasOwn(query, "categories")) {
        filteredData = filteredData.filter((podcast: PodcastModel) => podcast.categories.includes(String(query.categories)));
    };

    const content: PodcastTransferModel = {
        statusCode: filteredData.length !==0? StatusCode.OK : StatusCode.NoContent,
        body: filteredData
    };

    return content
};