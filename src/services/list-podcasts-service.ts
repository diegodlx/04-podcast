import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { readPodcastsFromFile } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";


export const serviceListPodcasts = async (): Promise<PodcastTransferModel> => {
    const data = await readPodcastsFromFile();

    const content: PodcastTransferModel = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: data
    };

    return content
};