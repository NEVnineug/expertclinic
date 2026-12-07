/** Префікс підпапки сайту ('' у продакшні, '/expertclinic' на GitHub Pages). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Додає префікс підпапки до кореневого шляху ('/price' → '/expertclinic/price'). */
export const withBase = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? BASE + path : path);

/** Прибирає префікс підпапки з поточного шляху сторінки. */
export const stripBase = (path: string) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) : path) || '/';

/** Збірка для превʼю (не основний домен): такі сторінки не індексуються. */
export const isPreview = BASE !== '';
