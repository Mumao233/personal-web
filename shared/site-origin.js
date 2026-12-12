export const SITE_DOMAIN = "mumao.cc";
export const SITE_ORIGIN = `https://${SITE_DOMAIN}`;

// Stored upload links and notification settings may use previous site origins.
// Only these exact origins are aliases. Never infer them from a request Host.
export const SITE_ORIGINS = Object.freeze([
  SITE_ORIGIN,
  `http://${SITE_DOMAIN}`,
  "https://mumao.site",
  "http://mumao.site",
  "http://8.138.100.213",
]);
