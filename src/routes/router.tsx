import { Suspense } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';

import { accessRoutes, defineRoutes } from '@flyksoft/helpers';
import TempScreen from '@flyksoft/modules/screens/temp/temp';
import {
  AuthLayout,
  ForgotScreen,
  LoginScreen,
  MainLayout,
} from '@flyksoft/routes';

export const ROUTES = {
  DASHBOARD: {
    main: {
      icon: null,
      path: '/',
      href: accessRoutes('/'),
      title: 'Dashboard',
    },
  },
  AUTH: {
    main: {
      path: '/auth',
      href: accessRoutes('/auth'),
      title: 'auth',
    },
    login: {
      path: '/auth/login',
      href: accessRoutes('/auth/login'),
      title: 'login',
    },
    forgot: {
      path: '/auth/forgot',
      href: accessRoutes('/auth/forgot'),
      title: 'forgot',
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
        path: defineRoutes(ROUTES.AUTH.main.path),
        element: (
          <Suspense fallback={<></>}>
            <AuthLayout />
          </Suspense>
        ),
        children: [
          {
            path: defineRoutes(ROUTES.AUTH.login.path),
            element: (
              <Suspense fallback={<></>}>
                <LoginScreen />
              </Suspense>
            ),
          },
          {
            path: defineRoutes(ROUTES.AUTH.forgot.path),
            element: (
              <Suspense fallback={<></>}>
                <ForgotScreen />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: defineRoutes(ROUTES.DASHBOARD.main.path),
        element: (
          <Suspense fallback={<></>}>
            <MainLayout />
          </Suspense>
        ),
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
