import fs from "node:fs/promises";
import { preparePortfolioVideo } from "../lib/portfolio-video.mjs";

const folder = "featured/hapipatch";
const entries = await fs.readdir(`public/${folder}`, { withFileTypes: true }).catch((error) => {
  if (error.code === "ENOENT") return [];
  throw error;
});
const videos = [];
for (const entry of entries) {
  if (!entry.isFile() || !/\.mp4$/i.test(entry.name)) continue;
  videos.push({ filename: entry.name, ...await preparePortfolioVideo(entry.name, folder) });
}
await fs.mkdir(".generated", { recursive: true });
await fs.writeFile(".generated/featured-videos.json", JSON.stringify(videos));
console.log(`Prepared ${videos.length} HapiPatch animations.`);
