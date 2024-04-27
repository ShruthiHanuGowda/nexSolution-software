import { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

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
export const PermissionsCalender: React.FC<PermissionCashDrawerProps> = ({
  perms,
}) => {
  const [bookAndChangeOwnAppointments, setBookAndChangeOwnAppointments] =
    useState(false);
  const [bookAndOtherPeoplesAppointments, setBookAndOtherPeoplesAppointments] =
    useState(false);
  const [changeStatusOfAppointments, setChangeStatusOfAppointments] =
    useState(false);
  const [createAndChangeOwnTimeBlocks, setCreateAndChangeOwnTimeBlocks] =
    useState(false);
  const [
    createAndChangePeoplesTimeBlocks,
    setCreateAndChangePeoplesTimeBlocks,
  ] = useState(false);
  const [manageWaitlist, setManageWaitlist] = useState(false);
  const [viewOtherPeoplesCalendar, setViewOtherPeoplesCalendar] =
    useState(false);

  useEffect(() => {
    setBookAndChangeOwnAppointments(perms?.bookAndChangeOwnAppointments);
    setBookAndOtherPeoplesAppointments(perms?.bookAndOtherPeoplesAppointments);
    setChangeStatusOfAppointments(perms?.changeStatusOfAppointments);
    setCreateAndChangeOwnTimeBlocks(perms?.createAndChangeOwnTimeBlocks);
    setCreateAndChangePeoplesTimeBlocks(
      perms?.createAndChangePeoplesTimeBlocks
    );
    setManageWaitlist(perms?.manageWaitlist);
    setViewOtherPeoplesCalendar(perms?.viewOtherPeoplesCalendar);
  }, [perms]);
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
      <Subtitle2 sx={{ pb: {lg: 4 ,xs: 2} }}>Calendar</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change status of appointments
              </Body1>
            </>
          }
          subTitle='
          Confirm/unconfirm appointments. check in customers, etc. Does
                not allow cancelling of appointment.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can book and change own appointments
              </Body1>
            </>
          }
          subTitle='Book, change, and cancel appointments on their own calendar.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view other people’s Calendar
              </Body1>
            </>
          }
          subTitle='Viewing only. Does not allow Changing appointments or time
                blocks on other people’s calendar.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can book and other people’s appointments
              </Body1>
            </>
          }
          subTitle='  Book, change, and cancel appointments where another employee is
                assigned.'
        />

        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can book and other people’s appointments
              </Body1>
            </>
          }
          subTitle='Book, change, and cancel appointments where another employee is assigned.'
        />

        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change own time blocks
              </Body1>
            </>
          }
          subTitle='Add, change, and remove time blocks on other own calendar.'
        />

        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change People’s time blocks
              </Body1>
            </>
          }
          subTitle='Add, change, and remove time blocks on other people’s calendar.'
        />

        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can manage waitlist</Body1>
            </>
          }
          subTitle=' Add, change, and remove waitlist entries.'
        />
      </Box>
    </Box>
  );
};
