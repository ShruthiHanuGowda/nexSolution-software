import { useState, useEffect } from 'react';
import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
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
        p: 4,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Calendar</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={bookAndChangeOwnAppointments}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change status of appointments
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Confirm/unconfirm appointments. check in customers, etc. Does
                not allow cancelling of appointment.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={bookAndOtherPeoplesAppointments}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can book and change own appointments
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Book, change, and cancel appointments on their own calendar.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={changeStatusOfAppointments}
              defaultChecked={true}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view other people’s Calendar
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Viewing only. Does not allow Changing appointments or time
                blocks on other people’s calendar.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={createAndChangeOwnTimeBlocks}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can book and other people’s appointments
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Book, change, and cancel appointments where another employee is
                assigned.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={createAndChangePeoplesTimeBlocks}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change own time blocks
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add, change, and remove time blocks on other own calendar.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch checked={manageWaitlist} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change People’s time blocks
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add, change, and remove time blocks on other people’s calendar.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewOtherPeoplesCalendar}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can manage waitlist</Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add, change, and remove waitlist entries.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
