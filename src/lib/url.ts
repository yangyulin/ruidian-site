// Prefix a site path ("/zh/...") with the deploy base, so the site also works under a sub-folder
// such as GitHub Pages' /ruidian-site/. With no base set this returns the path unchanged.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => base + path;
