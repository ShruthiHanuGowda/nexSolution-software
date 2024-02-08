import React, { FunctionComponent } from 'react';

import { Body2, Box, ButtonBase, H6, Modal, Subtitle3 } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

import { RepeatingShiftsModal, WorkHourEditModal } from './partials';
import { WorkHoursDateListProps } from '.';

export const WorkHoursDateList: FunctionComponent<WorkHoursDateListProps> = (
  props
) => {
  const [open, setOpen] = React.useState(false);
  const [openRepeatingShiftsModal, setOpenRepeatingShiftsModal] =
    React.useState(false);
  const [thisDayOnly, setThisDayOnly] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <>
      <Box sx={{ display: 'flex', gap: 3, pb: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'grid', gap: 0.5, width: '50px' }}>
          <H6 sx={{ fontWeight: 700 }}>{props.date}</H6>
          <Subtitle3>{props.time}</Subtitle3>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            flex: 1,
            backgroundColor: (theme) => theme.palette.grey[100],
            borderRadius: (theme) => theme.spacing(1.5),
            p: 3,
          }}
        >
          <Body2 sx={{ fontWeight: 600 }}>{props.clock}</Body2>
          <ButtonBase onClick={handleOpen}>
            <EditSvg />
          </ButtonBase>
        </Box>
      </Box>
      <Modal open={open} onClose={handleClose}>
        <WorkHourEditModal
          onRepeating={(thisDayOnly) => {
            setThisDayOnly(thisDayOnly);
            handleClose();
            setOpenRepeatingShiftsModal(true);
          }}
        />
      </Modal>

      <Modal
        open={openRepeatingShiftsModal}
        onClose={() => setOpenRepeatingShiftsModal(false)}
      >
        <RepeatingShiftsModal thisDayOnly={thisDayOnly} />
      </Modal>
    </>
  );
};
