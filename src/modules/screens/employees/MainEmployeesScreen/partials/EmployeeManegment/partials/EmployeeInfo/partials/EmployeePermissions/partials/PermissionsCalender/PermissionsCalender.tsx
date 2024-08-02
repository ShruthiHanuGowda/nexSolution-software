import { useTranslation } from 'react-i18next';
import { useAtom} from 'jotai';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../..';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';


export const PermissionsCalender = (
 { props, employee}:{
  props: {
  bookAndChangeOwnAppointments: boolean;
  bookAndOtherPeoplesAppointments: boolean;
  changeStatusOfAppointments: boolean;
  createAndChangeOwnTimeBlocks: boolean;
  createAndChangePeoplesTimeBlocks: boolean;
  manageWaitlist: boolean;
  viewOtherPeoplesCalendar: boolean;
},
employee: string
}
) => {
  const [employeePermissions,setEmployeePermission] = useAtom(employeePermissionsAtom);
  
  
  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: 2,
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Calendar')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => {
              return {
                ...prevState,
                changeStatusOfAppointments:
                  e.target.checked,
              };
            });
            updateEmployeePermissions({
              ...employeePermissions,
              changeStatusOfAppointments:
              e.target.checked,
            });

          }}
          checked={props.changeStatusOfAppointments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change status of appointments')}
              </Body1>
            </>
          }
          subTitle={t(
            'Confirm/unconfirm appointments. check in customers, etc. Does not allow cancelling of appointment.'
          )}
        />
        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              bookAndChangeOwnAppointments:
              e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              bookAndChangeOwnAppointments:
              e.target.checked,
            });
          }}
          checked={props.bookAndChangeOwnAppointments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can book and change own appointments')}
              </Body1>
            </>
          }
          subTitle={t(
            'Book, change, and cancel appointments on their own calendar.'
          )}
        />
        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              viewOtherPeoplesCalendar: e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              viewOtherPeoplesCalendar: e.target.checked,
            });
          }}
          checked={props.viewOtherPeoplesCalendar}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view other people’s Calendar')}
              </Body1>
            </>
          }
          subTitle={t(
            'Viewing only. Does not allow Changing appointments or time blocks on other people’s calendar.'
          )}
        />


        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              bookAndOtherPeoplesAppointments:
              e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              bookAndOtherPeoplesAppointments:
              e.target.checked,
            });
          }}
          checked={props.bookAndOtherPeoplesAppointments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can book and other people’s appointments')}
              </Body1>
            </>
          }
          subTitle={t(
            'Book, change, and cancel appointments where another employee is assigned.'
          )}
        />

        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              createAndChangeOwnTimeBlocks:
              e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              createAndChangeOwnTimeBlocks:
              e.target.checked,
            });
          }}
          checked={props.createAndChangeOwnTimeBlocks}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change own time blocks')}
              </Body1>
            </>
          }
          subTitle={t(
            'Add, change, and remove time blocks on other own calendar.'
          )}
        />

        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              createAndChangePeoplesTimeBlocks:
                e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              createAndChangePeoplesTimeBlocks:
              e.target.checked,
            });
          }}
          checked={props.createAndChangePeoplesTimeBlocks}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change People’s time blocks')}
              </Body1>
            </>
          }
          subTitle={t(
            'Add, change, and remove time blocks on other people’s calendar.'
          )}
        />

        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageWaitlist: e.target.checked,
            }));
            updateEmployeePermissions({...employeePermissions, manageWaitlist: e.target.checked});
          }}
          checked={props.manageWaitlist}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage waitlist')}
              </Body1>
            </>
          }
          subTitle={t('Add, change, and remove waitlist entries.')}
        />
      </Box>
    </Box>
  );
};
