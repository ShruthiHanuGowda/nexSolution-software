import Cookies from 'js-cookie';

export const defineRoutes = (path?: string) => `/:lng${path ?? ''}`;
export const accessRoutes = (href?: string) =>
  `/${Cookies.get('lang') ?? 'en'}${href ?? ''}`;
