import { Suspense } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';

import { accessRoutes, defineRoutes } from '@flyksoft/helpers';
import {
  AppointmentSvg,
  CustomerSvg,
  DashboardHomeSvg,
  EmployeesSvg,
  MarketingSvg,
  ReportsSvg,
  ServicesSvg,
  SettingHomeSvg,
} from '@flyksoft/icons/svg';
import MainAppointmentScreen from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';
import {
  AuthLayout,
  ForgotScreen,
  LoginScreen,
  MainDashboardScreen,
  MainLayout,
} from '@flyksoft/routes';

export const ROUTES = {
  DASHBOARD: {
    main: {
      icon: <DashboardHomeSvg />,
      path: '/',
      href: accessRoutes('/'),
      title: 'Dashboard',
    },
  },
  APPOINTMENT: {
    main: {
      icon: <AppointmentSvg />,
      path: '/appointment',
      href: accessRoutes('/appointment'),
      title: 'Appointment',
    },
  },
  CUSTOMER: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer',
      href: accessRoutes('/customer'),
      title: 'Customer',
    },
  },
  MARKETING: {
    main: {
      icon: <MarketingSvg />,
      path: '/marketing',
      href: accessRoutes('/marketing'),
      title: 'Marketing',
    },
  },
  SERVICES: {
    main: {
      icon: <ServicesSvg />,
      path: '/services',
      href: accessRoutes('/services'),
      title: 'Services',
    },
  },
  EMPLOYEES: {
    main: {
      icon: <EmployeesSvg />,
      path: '/employees',
      href: accessRoutes('/employees'),
      title: 'Employees',
    },
  },
  REPORTS: {
    main: {
      icon: <ReportsSvg />,
      path: '/reports',
      href: accessRoutes('/reports'),
      title: 'Reports',
    },
  },
  SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting',
      href: accessRoutes('/setting'),
      title: 'Setting',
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
            element: <MainDashboardScreen />,
          },
          {
            path: defineRoutes(ROUTES.APPOINTMENT.main.path) + '/',
            element: <MainAppointmentScreen />,
          },
        ],
      },
    ],
  },
]);
