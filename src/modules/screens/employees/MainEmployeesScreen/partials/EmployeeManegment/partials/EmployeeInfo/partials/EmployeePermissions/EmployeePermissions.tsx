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

import { useParams } from 'react-router';
import { useGetEmployeePermissionsQuery } from 'apis/Employee/EmployeeApi';

export const EmployeePermissions = () => {
  const { id } = useParams();
  const employeePermissions = useGetEmployeePermissionsQuery({ id });
  console.log('employeePermissions: ', employeePermissions);
  return (
    <>
      <Box>
        <PermissionsCalender perms={employeePermissions?.data?.calendar} />
        <PermissionClient perms={employeePermissions?.data?.clints} />
        <PermissionSales perms={employeePermissions?.data?.sales} />
        <PermissionMessage perms={employeePermissions?.data?.messages} />
        <PermissionReports perms={employeePermissions?.data?.reports} />
        <PermissionProducts perms={employeePermissions?.data?.products} />
        <PermissionGiftCards perms={employeePermissions?.data?.giftCards} />
        <PermissionMembership perms={employeePermissions?.data?.memberships} />
        <PermissionCashDrawer perms={employeePermissions?.data?.cashDrawer} />
        <PermissionTimeClock perms={employeePermissions?.data?.timeClock} />
        <PermissionForm perms={employeePermissions?.data?.forms} />
        <PermissionResources perms={employeePermissions?.data?.resources} />
        <PermissionSetting perms={employeePermissions?.data?.settings} />
        <PermissionUserProfile
          perms={employeePermissions?.data?.userProfiles}
        />
      </Box>
    </>
  );
};
