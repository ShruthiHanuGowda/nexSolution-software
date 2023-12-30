import { Box } from '@flyksoft/design';

import { PermissionMembership } from './partials/PermissionMembership';
import { PermissionUserProfile } from './partials/PermissionUserProfile';
import {
  PermissionCashDrawer,
  PermissionClient,
  PermissionForm,
  PermissionGiftCards,
  PermissionMessage,
  PermissionProducts,
  PermissionReports,
  PermissionResources,
  PermissionSales,
  PermissionsCalender,
  PermissionSetting,
  PermissionTimeClock,
} from './partials';

export const EmployeePermissions = () => {
  return (
    <>
      <Box>
        <PermissionsCalender />
        <PermissionClient />
        <PermissionSales />
        <PermissionMessage />
        <PermissionReports />
        <PermissionProducts />
        <PermissionGiftCards />
        <PermissionMembership />
        <PermissionCashDrawer />
        <PermissionTimeClock />
        <PermissionForm />
        <PermissionResources />
        <PermissionSetting />
        <PermissionUserProfile />
      </Box>
    </>
  );
};
