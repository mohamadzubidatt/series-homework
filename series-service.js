// Part A: data access

export function getEpisodeTitle(show, seasonIndex, episodeIndex) {
  const season = show.seasons[seasonIndex];
  const episode = season.episodes[episodeIndex];
  return episode.title;
}

export function getLastSeasonNumber(show) {
  const { seasons } = show;
  if (seasons.length === 0) {
    return 0;
  }
  return seasons[seasons.length - 1].number;
}

export function getNextSeasonYear(show) {
  if (show.nextSeason === undefined) {
    return "No announcement";
  }
  return show.nextSeason.year;
}
