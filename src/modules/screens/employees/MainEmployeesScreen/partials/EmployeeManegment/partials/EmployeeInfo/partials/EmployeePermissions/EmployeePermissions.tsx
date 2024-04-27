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
        <PermissionsCalender perms={permissions?.data?.calendar} />
        <PermissionClient perms={permissions?.data?.clints} />
        <PermissionSales perms={permissions?.data?.sales} />
        <PermissionMessage perms={permissions?.data?.messages} />
        <PermissionReports perms={permissions?.data?.reports} />
        <PermissionProducts perms={permissions?.data?.products} />
        <PermissionGiftCards perms={permissions?.data?.giftCards} />
        <PermissionMembership perms={permissions?.data?.memberships} />
        <PermissionCashDrawer perms={permissions?.data?.cashDrawer} />
        <PermissionTimeClock perms={permissions?.data?.timeClock} />
        <PermissionForm perms={permissions?.data?.forms} />
        <PermissionResources perms={permissions?.data?.resources} />
        <PermissionSetting perms={permissions?.data?.settings} />
        <PermissionUserProfile
          perms={permissions?.data?.userProfiles}
        />
      </Box>
    </>
  );
};
