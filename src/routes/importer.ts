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

export const MainCustomerScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/customer/MainCustomerScreen/MainCustomerScreen'
    )
);
export const AddCustomer = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/customer/AddCustomerScreen/AddCustomerScreen'
    )
);
export const CustomerDetails = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/customer/CustomerDetailsScreen/CustomerDetailsScreen'
    )
);

export const MainEmployeesScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/employees/MainEmployeesScreen/MainEmployeesScreen'
    )
);

export const MainMarketingScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/marketing/MainMarketingScreen/MainMarketingScreen'
    )
);

export const MainReportsScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/reports/MainReportsScreen/MainReportsScreen'
    )
);

export const MainServicesScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/services/MainServicesScreen/MainServicesScreen'
    )
);

export const MainSettingScreen = lazy(
  () =>
    import(
      '@flyksoft/modules/screens/setting/MainSettingScreen/MainSettingScreen'
    )
);
