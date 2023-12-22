import { lazy } from 'react';

export const MainLayout = lazy(
  () => import('@flyksoft/modules/layouts/MainLayout/MainLayout')
);

export const AuthLayout = lazy(
  () => import('@flyksoft/modules/layouts/AuthLayout/AuthLayout')
);

export const LoginScreen = lazy(
  () => import('@flyksoft/modules/screens/auth/LoginScreen/LoginScreen')
);

export const ForgotScreen = lazy(
  () => import('@flyksoft/modules/screens/auth/ForgotScreen/ForgotScreen')
);

export const MainDashboardScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/dashboard/MainDashboardScreen/MainDashboardScreen'
    )
);

export const MainAppointmentScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen'
    )
);
