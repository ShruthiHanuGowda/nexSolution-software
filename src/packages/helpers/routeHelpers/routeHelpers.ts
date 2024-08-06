import Cookies from 'js-cookie';

const defineRoutes = (path?: string) => `/:lng${path ?? ''}`;

const accessRoutes = (href?: string) => {
  return `/${Cookies.get('lang') ?? 'en'}${href?.[0] == '/' ? "" : "/"}${href ?? ''}`;
}


export {
  accessRoutes,
  defineRoutes
};

