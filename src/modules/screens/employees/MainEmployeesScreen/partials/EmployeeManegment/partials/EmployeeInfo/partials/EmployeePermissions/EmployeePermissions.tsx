import { useParams } from 'react-router';
import { useGetEmployeePermissions } from 'apis/Employee/EmployeeApis';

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
  const { id } = useParams();

  const {
    data: permissions,
    isError,
    isLoading,
  } = useGetEmployeePermissions(id) as {
    data: any;
    isError: boolean;
    isLoading: boolean;
  };
  console.log('permissions: ', permissions);
  return (
    <>
      <Box>
        <PermissionsCalender perms={permissions?.calendar} />
        <PermissionClient perms={permissions?.clints} />
        <PermissionSales perms={permissions?.sales} />
        <PermissionMessage perms={permissions?.messages} />
        <PermissionReports perms={permissions?.reports} />
        <PermissionProducts perms={permissions?.products} />
        <PermissionGiftCards perms={permissions?.giftCards} />
        <PermissionMembership perms={permissions?.memberships} />
        <PermissionCashDrawer perms={permissions?.cashDrawer} />
        <PermissionTimeClock perms={permissions?.timeClock} />
        <PermissionForm perms={permissions?.forms} />
        <PermissionResources perms={permissions?.resources} />
        <PermissionSetting perms={permissions?.settings} />
        <PermissionUserProfile perms={permissions?.data?.userProfiles} />
      </Box>
    </>
  );
};
