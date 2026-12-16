const defaultOrigins = ['http://localhost:5173', 'http://localhost:5174'];

// Browsers never send a trailing slash in the Origin header, so strip it.
const normalize = (origin) => origin.replace(/\/+$/, '');

// Lazy so it runs after dotenv has loaded (imports are hoisted above dotenv.config()).
export function getAllowedOrigins() {
    const envOrigins = (process.env.CORS_ORIGIN || process.env.CLIENT_URL || '')
        .split(',')
        .map((origin) => normalize(origin.trim()))
        .filter(Boolean);

    return [...new Set([...defaultOrigins, ...envOrigins])];
}
