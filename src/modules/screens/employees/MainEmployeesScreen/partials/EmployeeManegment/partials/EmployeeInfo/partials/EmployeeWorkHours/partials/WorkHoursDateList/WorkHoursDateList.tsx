import useMediaQuery from '@mui/material/useMediaQuery';
import moment from 'moment';
import React, { FunctionComponent } from 'react';

import { Body2, Box, ButtonBase, H6, Modal, Subtitle3 } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

import { WorkHoursDateListProps } from '.';
import { RepeatingShiftsModal, WorkHourEditModal } from './partials';

export const WorkHoursDateList: FunctionComponent<WorkHoursDateListProps> = (
  props
) => {
  const matches = useMediaQuery('(max-width:450px)');
  const [open, setOpen] = React.useState(false);
  const [openRepeatingShiftsModal, setOpenRepeatingShiftsModal] =
    React.useState(false);
  const [thisDayOnly, setThisDayOnly] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const parsedDate = moment(props.date);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: { lg: 3, xs: 1 },
          pb: { lg: 2, xs: 1 },
          alignItems: 'center',
        }}
      >
        <Box
          sx={{ display: 'grid', gap: 0.5, width: matches ? '40px' : '50px' }}
        >
          <H6 sx={{ fontWeight: 600 }} fontSize={{ lg: 16, xs: 13 }}>
            {parsedDate.format('ddd')}
          </H6>
          <Subtitle3 fontWeight={500} fontSize={{ lg: 12, xs: 10 }}>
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
            p: { lg: 3, xs: 1 },
          }}
        >
          {!props?.workingHrs?.isNotWorking ? (
            props?.times?.map((time, i) => (
              <Body2 key={i} sx={{ fontWeight: 600 }} fontSize={{ lg: 16, xs: 9 }}>
                {' '}
                {moment(time.startAt, 'HH:mm:ss').format('h:mm A')} -
                {moment(time.endAt, 'HH:mm:ss').format('h:mm A')}
              </Body2>
            ))
          ) : (
            <Body2 sx={{ fontWeight: 600 }} fontSize={{ lg: 16, xs: 9 }}>
              {`Not Working: ${props?.workingHrs?.reason}`}
            </Body2>
          )}
          {props?.times?.length === 0 && (
            <Body2 sx={{ fontWeight: 600 }}> </Body2>
          )}
          <ButtonBase onClick={handleOpen}>
            <EditSvg
              style={{
                width: matches ? '15px' : 'auto',
                height: matches ? '15px' : 'auto',
              }}
            />
          </ButtonBase>
        </Box>
      </Box>
      <Modal open={open} onClose={handleClose}>
        <Box>

          <WorkHourEditModal
            onRepeating={(thisDayOnly) => {
              setThisDayOnly(thisDayOnly);
              handleClose();
              setOpenRepeatingShiftsModal(true);
            }}
            onClose={handleClose}
          // isNotWorking={props?.workingHrs?.isNotWorking}
          // reason={props?.workingHrs?.reason}
          />
        </Box>
      </Modal>

      <Modal
        open={openRepeatingShiftsModal}
        onClose={() => setOpenRepeatingShiftsModal(false)}
      >
        <Box>

          <RepeatingShiftsModal
            onClose={() => setOpenRepeatingShiftsModal(false)}
            date={props.date}
            thisDayOnly={thisDayOnly}
            isNotWorking={props?.workingHrs?.isNotWorking}
            reason={props?.workingHrs?.reason}
          />
        </Box>
      </Modal>
    </>
  );
};
