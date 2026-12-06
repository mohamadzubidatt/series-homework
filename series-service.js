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

// Part B: array functions

export function getById(series, id) {
  return series.find(item => item.id === id);
}

export function getSeasonsCount(series) {
  return series.map(({ title, seasons }) => ({ title, seasons: seasons.length }));
}

export function hasTopEpisode(show, minRating) {
  return show.seasons.some(({ episodes }) =>
    episodes.some(({ rating }) => rating >= minRating)
  );
}

export function getCreatorsFrom(series, country) {
  const creators = series.map(item => item.creator);
  return creators
    .filter(creator => creator.country === country)
    .map(creator => creator.name);
}

// toSorted returns a new array, so the original order is kept
export function sortByStartYear(series) {
  return series.toSorted((first, second) => first.startYear - second.startYear);
}

// Part C: updates without changing the original
// Every show that isn't changed is returned as the same object.

export function renameSeries(series, id, newTitle) {
  return series.map(item => {
    if (item.id !== id) {
      return item;
    }
    return { ...item, title: newTitle };
  });
}

export function addSeason(series, showId, season) {
  return series.map(item => {
    if (item.id !== showId) {
      return item;
    }
    return { ...item, seasons: [...item.seasons, season] };
  });
}

export function addEpisode(series, showId, seasonNumber, episode) {
  return series.map(item => {
    if (item.id !== showId) {
      return item;
    }
    const newSeasons = item.seasons.map(season => {
      if (season.number !== seasonNumber) {
        return season;
      }
      return { ...season, episodes: [...season.episodes, episode] };
    });
    return { ...item, seasons: newSeasons };
  });
}
