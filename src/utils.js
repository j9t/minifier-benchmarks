// Calculation and formatting helpers for `benchmark.js`

export function toKb(size, precision) {
  return (size / 1024).toFixed(precision || 0);
}

// Change from `originalSize` to `rawSize` in percent, rounded to one decimal
export function getDelta(rawSize, originalSize) {
  if (!rawSize || rawSize <= 0 || !originalSize || originalSize <= 0) return null;
  const delta = Number((((rawSize - originalSize) / originalSize) * 100).toFixed(1));
  return delta === 0 ? 0 : delta;
}

export function formatDelta(rawSize, originalSize) {
  const delta = getDelta(rawSize, originalSize);
  if (delta === null) return '';
  const formatted = (delta > 0 ? '+' : '') + String(delta).replace('-', '–');
  return '<br>(' + formatted + '%)';
}

// Keeps one decimal below 10 ms, where rounding would hide differences
export function formatTime(time) {
  if (time < 1) return '<1 ms';
  const timeRounded = Math.round(time * 10) / 10;
  return (timeRounded < 10 ? timeRounded.toFixed(1) : String(Math.round(time))) + ' ms';
}

export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

// Rotates `names` by `offset`, so that minifiers take turns being first (and last)
export function getRunOrder(names, offset) {
  const shift = ((offset % names.length) + names.length) % names.length;
  return [...names.slice(shift), ...names.slice(0, shift)];
}

// Whether the median of `times` exceeds the fastest run by more than `ratio` and `minMs`,
// which suggests that interference (like system load) affected at least half of the runs
export function isUnsteady(times, { ratio = 0.5, minMs = 2 } = {}) {
  const fastest = Math.min(...times);
  return median(times) - fastest > Math.max(fastest * ratio, minMs);
}

// Resolves to whether `getLoad()` is at or below `loadMax`, or drops there within `waitMaxMs`
// (checked every `pollMs`); calls `onWait` with the load once if it has to wait
export async function waitForLoad({ getLoad, loadMax, waitMaxMs, pollMs, onWait = () => {}, sleep = ms => new Promise(resolve => setTimeout(resolve, ms)) }) {
  let waited = 0;
  while (getLoad() > loadMax) {
    if (waited >= waitMaxMs) return false;
    if (waited === 0) onWait(getLoad());
    await sleep(pollMs);
    waited += pollMs;
  }
  return true;
}

function getStandardError(values, mean) {
  if (values.length < 2) return Infinity;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance / values.length);
}

// Mean and median of per-site times; local minifiers are compared on the sites
// all of them processed, so that a failure on a large site doesn’t lower a
// minifier’s times; times within `tieRatio` of the fastest count as fastest,
// too, as smaller differences are within noise; minifiers that didn’t run in
// this mode (`excludedMinifierNames`) are left out
export function getTimeStats({ rows, fileNames, minifierNames, remoteMinifierNames, excludedMinifierNames = new Set(), tieRatio = 0.05 }) {
  const minifierNamesIncluded = minifierNames.filter(name => !excludedMinifierNames.has(name));
  const sitesProcessed = fileNames.filter(name => rows[name]);
  const sitesCommon = sitesProcessed.filter(name => minifierNamesIncluded.every(minifierName =>
    remoteMinifierNames.has(minifierName) || rows[name].times[minifierName] != null
  ));
  const stats = {};
  let fastestMean = null;
  let fastestMedian = null;

  minifierNamesIncluded.forEach(function (name) {
    const sites = remoteMinifierNames.has(name) ? sitesProcessed : sitesCommon;
    const times = sites.map(site => rows[site].times[name]).filter(time => time != null);
    if (times.length === 0) return;
    const mean = times.reduce((sum, time) => sum + time, 0) / times.length;
    stats[name] = {
      mean,
      median: median(times),
      // Estimates count as reliable if their mean exceeds twice its standard error
      isReliable: !remoteMinifierNames.has(name) || mean > 2 * getStandardError(times, mean)
    };
    if (!remoteMinifierNames.has(name)) {
      fastestMean = Math.min(fastestMean ?? Infinity, stats[name].mean);
      fastestMedian = Math.min(fastestMedian ?? Infinity, stats[name].median);
    }
  });

  minifierNamesIncluded.forEach(function (name) {
    if (!stats[name]) return;
    const isLocal = !remoteMinifierNames.has(name);
    stats[name].isFastestMean = isLocal && stats[name].mean <= fastestMean * (1 + tieRatio);
    stats[name].isFastestMedian = isLocal && stats[name].median <= fastestMedian * (1 + tieRatio);
  });

  return stats;
}

// Per-minifier average output sizes; failed sites count as unminified (original size),
// so that failures don’t advantage a minifier; minifiers that didn’t run in this mode
// (`excludedMinifierNames`) are left out
export function getSizeStats({ rows, fileNames, minifierNames, excludedMinifierNames = new Set() }) {
  const avgSizes = {};
  let bestTotalBytes = null;

  minifierNames.forEach(function (name, idx) {
    if (excludedMinifierNames.has(name)) return;
    let totalMinifierBytes = 0;
    let totalOriginalBytes = 0;
    let count = 0;

    fileNames.forEach(function (fileName) {
      if (!rows[fileName] || !rows[fileName].rawSizes) return;
      const rawSize = rows[fileName].rawSizes[idx];
      const origSize = rows[fileName].originalSize;
      if (origSize > 0) {
        totalMinifierBytes += (rawSize > 0) ? rawSize : origSize;
        totalOriginalBytes += origSize;
        count++;
      }
    });

    if (count > 0) {
      const avgKB = Math.round(totalMinifierBytes / count / 1024);
      avgSizes[name] = { avgKB, totalMinifierBytes, totalOriginalBytes };
      if (bestTotalBytes === null || totalMinifierBytes < bestTotalBytes) {
        bestTotalBytes = totalMinifierBytes;
      }
    }
  });

  return { avgSizes, bestTotalBytes };
}

function roundTime(time) {
  return Math.round(time * 10) / 10;
}

function formatDate(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
}

// Results for the website (`site/public/data/`), with the same values as the README tables
export function getResultsData({ rows, fileNames, urls, minifierNames, minifierInfo, remoteMinifierNames, excludedMinifierNames = new Set(), mode, date, environment }) {
  const fileNamesProcessed = fileNames.filter(fileName => rows[fileName]);
  const timeStats = getTimeStats({ rows, fileNames, minifierNames, remoteMinifierNames, excludedMinifierNames });
  const { avgSizes, bestTotalBytes } = getSizeStats({ rows, fileNames, minifierNames, excludedMinifierNames });
  const totalOriginalBytes = fileNamesProcessed.reduce((total, fileName) => total + rows[fileName].originalSize, 0);

  const sites = fileNamesProcessed.map(function (fileName) {
    const { originalSize, rawSizes } = rows[fileName];
    const sizesIncluded = rawSizes.filter((size, idx) => size > 0 && !excludedMinifierNames.has(minifierNames[idx]));
    const bestSize = Math.min(...sizesIncluded);
    const results = {};
    minifierNames.forEach(function (name, idx) {
      const size = rawSizes[idx];
      results[name] = size > 0 && !excludedMinifierNames.has(name)
        ? { kb: Number(toKb(size)), delta: getDelta(size, originalSize), isBest: size === bestSize }
        : null;
    });
    return { name: fileName, url: urls[fileName], kb: Number(toKb(originalSize)), results };
  });

  const minifiers = minifierNames.map(function (name, idx) {
    const isExcluded = excludedMinifierNames.has(name);
    const sizes = avgSizes[name];
    const times = timeStats[name];
    const hasTimes = Boolean(times?.isReliable);
    return {
      id: name,
      name: minifierInfo[name].name,
      url: minifierInfo[name].url,
      isRemote: remoteMinifierNames.has(name),
      isExcluded,
      processed: isExcluded ? null : fileNamesProcessed.filter(fileName => rows[fileName].rawSizes[idx] > 0).length,
      kb: sizes ? sizes.avgKB : null,
      delta: sizes ? getDelta(sizes.totalMinifierBytes, sizes.totalOriginalBytes) : null,
      isSmallest: Boolean(sizes) && sizes.totalMinifierBytes === bestTotalBytes,
      averageMs: hasTimes ? roundTime(times.mean) : null,
      medianMs: hasTimes ? roundTime(times.median) : null,
      isTimeReliable: isExcluded || !times ? null : times.isReliable,
      isFastestAverage: Boolean(times?.isFastestMean),
      isFastestMedian: Boolean(times?.isFastestMedian)
    };
  });

  return {
    mode,
    date: formatDate(date),
    environment,
    siteCount: fileNamesProcessed.length,
    averageOriginalKb: fileNamesProcessed.length > 0 ? Math.round(totalOriginalBytes / fileNamesProcessed.length / 1024) : null,
    minifiers,
    sites
  };
}