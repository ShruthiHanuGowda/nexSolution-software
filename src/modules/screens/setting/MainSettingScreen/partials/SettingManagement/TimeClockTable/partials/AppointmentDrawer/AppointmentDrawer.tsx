import { useState, FunctionComponent } from 'react';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  Subtitle2,
  Grid,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import { DeleteSvg } from '@flyksoft/icons/svg';
import { EditSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components';

const AppointmentList = [
  {
    title: 'Employee',
    desc: 'Saniya-V',
  },
  {
    title: 'Date',
    desc: 'Sat, feb 3, 2024',
  },
  {
    title: 'Clock-In',
    desc: '8:30 AM',
  },
  {
    title: 'Clock-Out',
    desc: '11:00 PM',
  },
  {
    title: 'Hours',
    desc: '14 hr 30 min (paid)',
  },
]
export const AppointmentDrawer: FunctionComponent<any> = (
  props
) => {
  const [deleteAppointment, setDeleteAppointment] = useState<boolean>(false);
  const closeDeleteModalHandler = () => {
    setDeleteAppointment(false)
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
          <ButtonBase sx={{ marginLeft: '1rem' }} onClick={() => console.log()}>
            <EditSvg />
          </ButtonBase>
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Grid container direction={"column"}>
          {AppointmentList.map((info) => {
            return (
              <Grid item mt={2}>
                <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
                  {info.title}
                </Body2>
                <Body2 fontSize={16} fontWeight={600} mt={1}>
                  {info.desc}
                </Body2>
              </Grid>
            )
          })}
        </Grid>
        <Box mt={20} sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={props.onClose}>Cancel</Button>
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
        open={deleteAppointment}
        onCancelation={closeDeleteModalHandler}
        onPermission={closeDeleteModalHandler}
        onClose={closeDeleteModalHandler}
        title="Delete time card"
        subtitle="Are you sure you want to delete this time card?"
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
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
