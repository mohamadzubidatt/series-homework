import { writeFileSync } from "node:fs";
import { loadData } from "./load.js";
import { addSeason } from "./series-service.js";

const { platform, series } = loadData();

const desertSeason = {
  number: 1,
  episodes: [{ id: 801, title: "First Contact", rating: 8.0, duration: 44 }],
};

const updated = {
  platform,
  series: addSeason(series, 5, desertSeason),
};

writeFileSync("series-updated.json", JSON.stringify(updated, null, 2));
console.log("Saved series-updated.json");
