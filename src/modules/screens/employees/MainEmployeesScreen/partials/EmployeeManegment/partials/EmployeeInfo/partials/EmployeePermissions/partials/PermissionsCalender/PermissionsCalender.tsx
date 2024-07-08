import { useTranslation } from 'react-i18next';
import { useSetAtom } from 'jotai';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../..';
type PermissionCashDrawerProps = {
  perms: {
    bookAndChangeOwnAppointments: boolean;
    bookAndOtherPeoplesAppointments: boolean;
    changeStatusOfAppointments: boolean;
    createAndChangeOwnTimeBlocks: boolean;
    createAndChangePeoplesTimeBlocks: boolean;
    manageWaitlist: boolean;
    viewOtherPeoplesCalendar: boolean;
  };
};

export const PermissionsCalender: React.FC<PermissionCashDrawerProps> = (
  props
) => {
  const setEmployeePermission = useSetAtom(employeePermissionsAtom);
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
          onChange={() => {
            setEmployeePermission((prevState) => {
              return {
                ...prevState,
                bookAndOtherPeoplesAppointments:
                  !prevState.bookAndOtherPeoplesAppointments,
              };
            });
          }}
          checked={props.perms.bookAndOtherPeoplesAppointments}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              bookAndChangeOwnAppointments:
                !prevState.bookAndChangeOwnAppointments,
            }));
          }}
          checked={props.perms.bookAndChangeOwnAppointments}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              viewOtherPeoplesCalendar: !prevState.viewOtherPeoplesCalendar,
            }));
          }}
          checked={props.perms.viewOtherPeoplesCalendar}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              bookAndOtherPeoplesAppointments:
                !prevState.bookAndOtherPeoplesAppointments,
            }));
          }}
          checked={props.perms.bookAndOtherPeoplesAppointments}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              bookAndOtherPeoplesAppointments:
                !prevState.bookAndOtherPeoplesAppointments,
            }));
          }}
          checked={props.perms.bookAndOtherPeoplesAppointments}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              createAndChangeOwnTimeBlocks:
                !prevState.createAndChangeOwnTimeBlocks,
            }));
          }}
          checked={props.perms.createAndChangeOwnTimeBlocks}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              createAndChangePeoplesTimeBlocks:
                !prevState.createAndChangePeoplesTimeBlocks,
            }));
          }}
          checked={props.perms.createAndChangePeoplesTimeBlocks}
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
          onChange={() => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageWaitlist: !prevState.manageWaitlist,
            }));
          }}
          checked={props.perms.manageWaitlist}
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
