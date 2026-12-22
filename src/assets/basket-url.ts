import basket from './basket.png.asset.json';

// The custom domain is hosted outside Lovable and cannot serve its asset proxy.
// Keep the CLI-created pointer, but resolve it on the verified published host.
export const basketUrl = new URL(basket.url, 'https://leul-dev.lovable.app').href;