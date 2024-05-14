import { FunctionComponent, useState } from 'react';
import { useDeleteTimeClock } from 'apis/settings/timeClockApis';
import moment from 'moment';
import { TTimeClock } from 'types/TTimeClock';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  Grid,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg, DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue, GetPermissionModal } from '@flyksoft/modules/Components';

interface Props {
  selectedTimeClock?: TTimeClock;
  onClose: () => void;
  onEdit: (id: string) => void;
}

export const AppointmentDrawer: FunctionComponent<Props> = (props) => {
  const { removeTimeClock, removeTimeClockLoading } = useDeleteTimeClock();
  const [deleteAppointment, setDeleteAppointment] = useState<boolean>(false);
  const closeDeleteModalHandler = async () => {
    setDeleteAppointment(false);
  };

  const handleDeleteTimeClock = async () => {
    await removeTimeClock({ id: props.selectedTimeClock!.id! });
    setDeleteAppointment(false);
    props.onClose();
  };
  const DropMenueItems = [
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => setDeleteAppointment(true),
    },
  ];
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'row' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 ml={1}>Appointment</Subtitle2>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'row' }}>
          <DropMenue items={DropMenueItems} />
          <ButtonBase
            sx={{ marginLeft: '1rem' }}
            onClick={() => props.onEdit(props.selectedTimeClock!.id)}
          >
            <EditSvg />
          </ButtonBase>
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Grid container direction={'column'}>
          <Grid item mt={2}>
            <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
              Employee
            </Body2>
            <Body2 fontSize={16} fontWeight={600} mt={1}>
              {props.selectedTimeClock?.employee.name}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
              Date
            </Body2>
            <Body2 fontSize={16} fontWeight={600} mt={1}>
              {props.selectedTimeClock?.date}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
              Clock-In
            </Body2>
            <Body2 fontSize={16} fontWeight={600} mt={1}>
              {props.selectedTimeClock?.clockIn &&
                moment(props.selectedTimeClock?.clockIn).format('hh:mm A')}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
              Clock-Out
            </Body2>
            <Body2 fontSize={16} fontWeight={600} mt={1}>
              {props.selectedTimeClock?.clockOut &&
                moment(props.selectedTimeClock?.clockOut).format(
                  'hh:mm A'
                )}{' '}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
              Hours
            </Body2>
            <Body2 fontSize={16} fontWeight={600} mt={1}>
              {props.selectedTimeClock?.paidHours}
            </Body2>
          </Grid>
        </Grid>
        <Box
          mt={20}
          sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
        >
          <Button variant='outlined' onClick={props.onClose}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={props.onClose}
          >
            Add
          </Button>
        </Box>
      </Box>
      <GetPermissionModal
        disabled={removeTimeClockLoading}
        open={deleteAppointment}
        onCancelation={closeDeleteModalHandler}
        onPermission={handleDeleteTimeClock}
        onClose={closeDeleteModalHandler}
        title='Delete time card'
        subtitle='Are you sure you want to delete this time card?'
        permButtonText='Delete'
      />
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={!!props.selectedTimeClock}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
