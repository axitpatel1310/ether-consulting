// Search Google Maps (Places API "Text Search") and return one item per business.
const s = $input.first().json;
const { niche, location, language } = s.search;
const max = Math.max(1, Math.min(Number(s.search.maxResults) || 20, 60));
const FIELDS = ['places.id', 'places.displayName', 'places.formattedAddress', 'places.websiteUri', 'places.nationalPhoneNumber',
  'places.internationalPhoneNumber', 'places.googleMapsUri', 'places.rating', 'places.userRatingCount', 'places.primaryTypeDisplayName',
  'places.types', 'places.businessStatus', 'nextPageToken'].join(',');
const ENDPOINT = s.placesEndpoint || 'https://places.googleapis.com/v1/places:searchText';

const places = [];
let pageToken;
do {
  let res;
  try {
    res = await this.helpers.httpRequest({
      method: 'POST', url: ENDPOINT, json: true, timeout: 20000,
      headers: { 'X-Goog-Api-Key': s.googleApiKey, 'X-Goog-FieldMask': FIELDS },
      body: { textQuery: `${niche} in ${location}`, languageCode: language, pageSize: 20, ...(pageToken ? { pageToken } : {}) },
    });
  } catch (e) {
    const msg = e.response?.body?.error?.message || e.description || e.message;
    throw new Error(`Google Places search failed: ${msg} — check googleApiKey and that "Places API (New)" is enabled.`);
  }
  places.push(...(res.places || []));
  pageToken = res.nextPageToken;
  if (pageToken) await new Promise((r) => setTimeout(r, 1500)); // Google needs a moment before the next page is ready
} while (pageToken && places.length < max);

return places
  .filter((p) => p.businessStatus !== 'CLOSED_PERMANENTLY')
  .slice(0, max)
  .map((p) => ({
    json: {
      place_id: p.id,
      name: p.displayName?.text || 'Unknown',
      address: p.formattedAddress || null,
      website: p.websiteUri || null,
      phone: p.internationalPhoneNumber || p.nationalPhoneNumber || null,
      maps_url: p.googleMapsUri || null,
      rating: p.rating ?? null,
      review_count: p.userRatingCount ?? null,
      categories: [p.primaryTypeDisplayName?.text, ...(p.types || [])].filter(Boolean).slice(0, 6),
    },
  }));
