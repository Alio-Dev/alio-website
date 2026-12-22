// Public site assets live in the Supabase "alio-site" bucket (same relative paths as public/).
const base = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/alio-site`;

export const asset = (path: string) => base + encodeURI(path);

/** Forces a download: the `download` attribute is ignored for files on another domain. */
export const download = (path: string) => `${asset(path)}?download=${encodeURIComponent(path.split('/').pop()!)}`;
