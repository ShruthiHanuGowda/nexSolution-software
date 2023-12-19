import { createBrowserRouter, Outlet } from 'react-router-dom';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';

import { accessRoutes, defineRoutes } from '@flyksoft/helpers';
import TempScreen from '@flyksoft/modules/screens/temp/temp';
import { MainLayout } from '@flyksoft/routes';

export const ROUTES = {
  DASHBOARD: {
    main: {
      icon: null,
      path: '/',
      href: accessRoutes('/'),
      title: 'Dashboard',
    },
  },
} as const;

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <QueryParamProvider adapter={ReactRouter6Adapter}>
        <Outlet />
      </QueryParamProvider>
    ),
    children: [
      {
        path: defineRoutes(ROUTES.DASHBOARD.main.path),
        element: <MainLayout />,
        children: [
          {
            path: defineRoutes(ROUTES.DASHBOARD.main.path) + '/',
            element: <TempScreen />,
          },
        ],
      },
    ],
  },
]);
