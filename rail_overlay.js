(function () {
  const TRACK_META = {
    line_1: { name: 'Metro Line 1 (Helwan ↔ New El-Marg)', short: 'M1', color: '#3b82f6' },
    line_2: { name: 'Metro Line 2 (El-Moneeb ↔ Shubra)', short: 'M2', color: '#ef4444' },
    line_3: { name: 'Metro Line 3 (Adly Mansour ↔ Rod El-Farag)', short: 'M3', color: '#10b981' },
    line_3_cu: { name: 'Metro Line 3 (Kit Kat ↔ Cairo Univ)', short: 'M3', color: '#10b981' },
    lrt_main_ab: { name: 'LRT (Adly Mansour ↔ New Capital)', short: 'LRT', color: '#f59e0b' },
    lrt_branch_ab: { name: 'LRT (10th of Ramadan Branch)', short: 'LRT', color: '#f59e0b' },
    mono_east_ab: { name: 'Monorail East (Nasr City ↔ New Capital)', short: 'Mono', color: '#a855f7' },
  };

  function buildGeoJson(raw) {
    const tracks = (raw && raw.tracks) || {};
    const features = [];

    for (const [id, meta] of Object.entries(TRACK_META)) {
      const track = tracks[id];
      if (!track || !Array.isArray(track.points) || track.points.length < 2) continue;

      // rail_tracks.json stores [lat, lon]; GeoJSON requires [lon, lat]
      const coords = track.points.map((pt) => [pt[1], pt[0]]);
      features.push({
        type: 'Feature',
        properties: {
          id,
          name: meta.name,
          short: meta.short,
          color: meta.color,
        },
        geometry: {
          type: 'LineString',
          coordinates: coords,
        },
      });
    }

    return { type: 'FeatureCollection', features };
  }

  async function loadRailGeoJson() {
    const { loadJson } = window.__harkhufIO;
    const raw = await loadJson('data/rail_tracks.json');
    return buildGeoJson(raw);
  }

  window.HarkhufRail = {
    TRACK_META,
    buildGeoJson,
    loadRailGeoJson,
  };
})();
