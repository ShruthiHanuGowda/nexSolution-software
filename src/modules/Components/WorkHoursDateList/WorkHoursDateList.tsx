import React, { FunctionComponent } from 'react';

import { Body2, Box, ButtonBase, H6, Modal, Subtitle3 } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

// import { RepeatingShiftsModal, WorkHourEditModal } from './partials';
import moment from 'moment';

interface WorkHoursDateListPropsType {
  date: string;
  time: string;
  clock: string;
  data: any;
  times: any;
}

export const WorkHoursDateList: FunctionComponent<WorkHoursDateListPropsType> = (
  props
) => {
  const [open, setOpen] = React.useState(false);
  const [openRepeatingShiftsModal, setOpenRepeatingShiftsModal] =
    React.useState(false);
  const [thisDayOnly, setThisDayOnly] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const parsedDate = moment(props.date);
  return (
    <>
      <Box sx={{ display: 'flex', gap: 3, pb: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'grid', gap: 0.5, width: '50px' }}>
          <H6 sx={{ fontWeight: 700 }}>{parsedDate.format('ddd')}</H6>
          <Subtitle3 fontWeight={500} fontSize={12}>
            {parsedDate.format('MM/DD')}
          </Subtitle3>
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
          {props?.times?.map((time) => (
            <Body2 sx={{ fontWeight: 600 }}>
              {' '}
              {moment(time.startAt, 'HH:mm:ss').format('h:mm A')} -
              {moment(time.endAt, 'HH:mm:ss').format('h:mm A')}
            </Body2>
          ))}
          {props?.times?.length === 0 && (
            <Body2 sx={{ fontWeight: 600 }}> </Body2>
          )}
          <ButtonBase onClick={handleOpen}>
            <EditSvg />
          </ButtonBase>
        </Box>
      </Box>
      {/* <Modal open={open} onClose={handleClose}>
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
        <RepeatingShiftsModal
          onClose={() => setOpenRepeatingShiftsModal(false)}
          date={props.date}
          thisDayOnly={thisDayOnly}
        />
      </Modal> */}
    </>
  );
};
