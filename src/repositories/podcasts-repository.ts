import fs from 'fs/promises';
import { PodcastModel } from '../models/podcast-model';


export async function readPodcastsFromFile(): Promise<PodcastModel[]> {
  let podcastJson: PodcastModel[] = [];
  try {
    const data = await fs.readFile('src/repositories/podcasts.json', 'utf8');
    podcastJson = JSON.parse(data)
  } catch (err) {
    console.error('Error reading file:', err);
  }
  return podcastJson
};