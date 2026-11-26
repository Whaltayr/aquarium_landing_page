// Prefixes a public/ path with the site's base URL, so images and video also load
// when the site is served from a sub-path (e.g. GitHub Pages project sites).
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
