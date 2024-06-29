import {
  Body2,
  Box,
  Grid
} from '@flyksoft/design/components';
import { AddSquare, MessageCloudIconSvg, MessageIconSvg } from '@flyksoft/icons/svg';
import { DropMenue, GetPermissionModal } from '@flyksoft/modules/Components';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useTheme } from '@mui/system';
import { DeleteMessageSettingsEmailPartsApi, DeleteMessageSettingsTextPartsApi, appointmentBookedResponse } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useSetAtom } from 'jotai';
import { useRef, useState } from 'react';

interface ISendProps {
  TextMessageClick: () => void;
  EmailMessageClick: () => void;
  internalDrawerOnlineBooking: () => void;
  internalDraweremployeeBooking: () => void;
  AppointmentBookedData: appointmentBookedResponse
}

interface ISendOption {
  value: string;
  disabled: boolean;
  onClick: () => void;
  Icon?: React.ReactNode;
}

export const Send: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [sendForOnlineBooking, setSendForOnlineBooking] = useState(false);
  const [sendForEmployee, setSendForEmployee] = useState(true);
  const [sendForEmployeeText, setSendForEmployeeText] = useState(false);
  const [appointmentStat, setAppointmentStat] = useState('');
  const [deletefields, setDeletefields] = useState({ filed: '', type: 'email' })
  const setAlert = useSetAtom(alertAtom);
  const DropMenueItems = {

    allBookingemail: [
      {
        lable: 'Delete',
        onClick: () => { setDeletefields({ type: '', filed: '' }), setPermModalOpen(true) },
        icon: <></>

      },
    ],
    allBookingText: [
      {
        lable: 'Delete',
        onClick: () => { setDeletefields({ type: 'text', filed: 'appointmentBooked.sendForAllBookingsText' }), setPermModalOpen(true) },
        icon: <></>

      },
    ],
    onlinebookingOnly: [
      {
        lable: 'Delete',
        onClick: () => { setDeletefields({ type: 'email', filed: 'appointmentBooked.sendForOnlineBookingsOnly' }), setPermModalOpen(true) },
        icon: <></>

      },
    ],
    staffBookingOnly: [
      {
        lable: 'Delete',
        onClick: () => { setDeletefields({ type: 'email', filed: 'appointmentBooked.sendForStaffMadeBookingsOnly' }), setPermModalOpen(true) },
        icon: <></>

      },
    ]
  }


  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef(null);

  const [chosenOptions, setChosenOptions] = useState<ISendOption[]>([

  ]);
  const [sendOption, setSendOption] = useState<ISendOption[]>([
    {
      value: 'Internal notification to specific email address',
      disabled: false,
      onClick: () => setSendForEmployee(true),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'Internal notification to specific text message',
      disabled: false,
      onClick: () => setSendForEmployeeText(true),
      Icon: <MessageCloudIconSvg />,
    },
  ]);

  // const sendOptionClickHandler = (value: string) => {
  //   const sendOptionItem = sendOption.find((item) => item.value === value);
  //   setSendOption((prevState) => prevState.filter((val) => val.value !== value));
  //   setChosenOptions((prevState) => ([...prevState, sendOptionItem]));
  // };

  const sendOptionDeleteHandler = (value: string) => {
    const sendOptionItem = chosenOptions.find((item) => item.value === value)
    setChosenOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOption((prevState) => [...prevState, sendOptionItem]);
  };

  // const DropMenueItemsOption = {
  //   allBookingemail: [
  //     {
  //       lable: 'Delete',
  //       onClick: (value: any) => { setDeletefields(''), sendOptionDeleteHandler(value.text) },
  //       icon: ''

  //     },
  //   ],
  //   allBookingText: [
  //     {
  //       lable: 'Delete',
  //       onClick: (value: any) => { setDeletefields('appointmentBooked.sendForAllBookingsText'), sendOptionDeleteHandler(value.text) },
  //       icon: ''
  //     },
  //   ],
  //   onlinebookingOnly: [
  //     {
  //       lable: 'Delete',
  //       onClick: (value: any) => { setDeletefields('appointmentBooked.sendForOnlineBookingsOnly'), sendOptionDeleteHandler(value.text) },

  //       icon: ''
  //     },
  //   ],
  //   staffBookingOnly: [
  //     {
  //       lable: 'Delete',
  //       onClick: (value: any) => { setDeletefields('appointmentBooked.sendForStaffMadeBookingsOnly'), sendOptionDeleteHandler(value.text) },

  //       icon: ''
  //     },
  //   ]
  // };

  function handleStatChange(event: React.ChangeEvent<HTMLInputElement>) {
    setAppointmentStat((event.target as HTMLInputElement).value);
  }

  return (
    <Grid mt={2} item sx={{
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: '700px',
      [theme.breakpoints.down('sm')]: {
        width: 'auto',
      },
      display: 'flex',
      flexDirection: 'column'
    }}
      p={3}>
      {/* <Grid item>
        <Body2 fontWeight={500} fontSize={16}>
          Set appointment status to:
        </Body2>
        <RadioGroup
          aria-labelledby='demo-controlled-radio-buttons-group'
          name='controlled-radio-buttons-group'
          value={appointmentStat}
          onChange={handleStatChange}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            '.MuiFormControlLabel-root': {
              marginLeft: -0.5,
            },
            marginTop: '2rem',
          }}
        >
          <FormControlLabel
            value='Unconfirmed'
            control={<Radio />}
            label='Unconfirmed'
          />
          <Body2 ml={5.5} mb={4} sx={{ color: (theme) => theme.palette.text.secondary }}>
            Messages to request confirmation can be sent to customers if booking occurs
            before confirmation requests are scheduled
          </Body2>

          <FormControlLabel
            value='Confirmed'
            control={<Radio />}
            label='Confirmed'
          />
          <Body2 ml={5.5} mb={4} sx={{ color: (theme) => theme.palette.text.secondary }}>
            Customers cannot be asked to confirm appointments
          </Body2>
        </RadioGroup>

      </Grid> */}
      <Body2 fontWeight={500} fontSize={16}>
        Send for all bookings:
      </Body2>


      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box mt={3} sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          display: 'flex',
          flexDirection: 'row',
          padding: '1rem',
          flex: 'auto',
          cursor: 'pointer'
        }} mb={2}>
          <MessageIconSvg />
          <Body2 ml={2} onClick={() => props.EmailMessageClick()}>
            Email to customer with appointment info
          </Body2>
        </Box>
        <Box sx={{ width: '2rem' }}>
          &nbsp;
        </Box>
      </Box>


      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          display: 'flex',
          flexDirection: 'row',
          padding: '1rem',
          flex: 'auto',
          cursor: 'pointer'
        }} mb={2}>
          <MessageCloudIconSvg />
          <Body2 ml={2} onClick={() => props.TextMessageClick()}>
            Text message to customer with appointment info
          </Body2>
        </Box>
        <Box mt={-1} ml={1}>
          <DropMenue items={DropMenueItems.allBookingText} verticalMenueSvg={false} />
        </Box>
      </Box>

      <Body2 fontWeight={500}>
        Send for online bookings only:
      </Body2>
      <Box mt={2}>
        {
          props.AppointmentBookedData.sendForOnlineBookingsOnly && props.AppointmentBookedData.sendForOnlineBookingsOnly.length > 0 || sendForOnlineBooking ?
            <TextButtonWithDropMenu
              items={DropMenueItems.onlinebookingOnly}
              onClick={() => props.internalDrawerOnlineBooking()}
              Icon={<MessageIconSvg />}
              text={'Internal notification to specific email address'}
            /> :
            <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setSendForOnlineBooking(true)} />
        }
      </Box>


      <Body2 mt={3}>
        Send for employee-made bookings only:
      </Body2>
      <Box mt={2}>
        {
          props.AppointmentBookedData.sendForStaffMadeBookingsOnly && props.AppointmentBookedData.sendForStaffMadeBookingsOnly.length > 0 || sendForOnlineBooking ?
            <TextButtonWithDropMenu
              items={DropMenueItems.staffBookingOnly}
              onClick={() => props.internalDraweremployeeBooking()}
              Icon={<MessageIconSvg />}
              text={'Internal notification to specific email address'}
            /> :
            <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setSendForOnlineBooking(true)} />
        }
      </Box>
      {/* <Box mt={2} ref={boxRef}>
        <Box mt={2}>
          {chosenOptions.map((chosen) => (
            <TextButtonWithDropMenu
              items={DropMenueItemsOption}
              text={chosen.value}
              onClick={() => chosen.onClick()}
              Icon={chosen.Icon}
            />
          ))}
          <ClickText
            ClickIcon={<AddSquare />}
            onClick={() => setShowFilter(true)}
            text='Add message'
          />
        </Box>
        {(showFilter && sendOption.length) ?
          <MenuGrouped
            handleClose={() => setShowFilter(false)}
            value={"filterValue"}
            boxRef={boxRef}
            handleClick={(value) => {
              sendOptionClickHandler(value)
            }
            }
            items={sendOption}
          />
          : null}
      </Box> */}

      <GetPermissionModal
        onCancelation={() => { setPermModalOpen(false) }}
        onClose={() => setPermModalOpen(false)}
        permButtonText='Confirm'
        title='Remove Message?'
        onPermission={async () => {

          try {
            if (deletefields.type === 'email') {
              await DeleteMessageSettingsEmailPartsApi(deletefields.filed)

            }
            else {

              await DeleteMessageSettingsTextPartsApi(deletefields.filed);
            }
            setPermModalOpen(false)
            setAlert({
              open: true,
              message: `Delete successfully`,
              severity: 'success',
            });
          } catch (error) {

          }
        }}
        open={permModalOpen}
        subtitle='Are you sure you want to remove this message?'
      />
    </Grid>
  )

}