import { FunctionComponent, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDeleteWorkingHour } from 'apis/settings/Resources/Resources';
import moment from 'moment';

import { Body2, Box, ButtonBase, H6, Modal, Subtitle3 } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

import { OverrideEditModal } from '../OverrideEditModal/OverrideEditModal';
import { RepeatingShiftsModal } from '../RepeatingShiftsModal/RepeatingShiftsModal';
import { WorkHourEditModal } from '../WorkHourEditModal/WorkHourEditModal';
interface WorkHoursDateListPropsType {
  date: string;
  time: string;
  clock: string;
  isNotSchedule: boolean;
  reason: string;
  data: any;
  times: any;
  handleOpen: () => void;
  isOverridden: boolean;
  handleOpenOverriddenModal: () => void;
}

export const WorkHoursDateList: FunctionComponent<
  WorkHoursDateListPropsType
> = (props) => {
  const parsedDate = moment(props.date);
  const [openRepeatingShiftsModal, setOpenRepeatingShiftsModal] =
    useState(false);
  const [openOverrideModal, setOpenOverrideModal] = useState<boolean>(false);
  const [thisDayOnly, setThisDayOnly] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const { id } = useParams();
  const handleOpen = () => {
    if (props?.isOverridden) {
      setOpenOverrideModal(true);
    } else {
      setOpen(true);
    }
  };
  const handleClose = () => setOpen(false);
  const { deleteResourceWorkingHandler, isLoading, isSuccess } =
    useDeleteWorkingHour();

  useEffect(() => {
    if (isSuccess) {
      setOpenOverrideModal(false);
    }
  }, [isSuccess]);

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
          {!props?.isNotSchedule ? (
            props?.times?.map((time) => (
              <Body2 sx={{ fontWeight: 600 }} fontSize={{ lg: 16, xs: 9 }}>
                {' '}
                {moment(time.startAt, 'HH:mm:ss').format('h:mm A')} -
                {moment(time.endAt, 'HH:mm:ss').format('h:mm A')}
              </Body2>
            ))
          ) : (
            <Body2 sx={{ fontWeight: 600 }} fontSize={{ lg: 16, xs: 9 }}>
              {`Not Working: ${props?.reason}`}
            </Body2>
          )}
          {props?.times?.length === 0 && !props.isNotSchedule && (
            <Body2
              sx={{
                fontWeight: 600,
                fontSize: 14,
                color: props.isOverridden ? '#101010' : '#808080',
              }}
            >
              Not Schedule
            </Body2>
          )}
          <Box
            sx={{ display: 'flex', flexDirection: 'row', alignitems: 'center' }}
          >
            {props.isOverridden && (
              <Body2
                mr={1}
                onClick={() => setOpenOverrideModal(true)}
                sx={{
                  color: '#5546A0',
                  borderBottom: '1px solid #5546A0',
                  cursor: 'pointer',
                }}
              >
                Overridden
              </Body2>
            )}
            <ButtonBase onClick={() => handleOpen()}>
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
            onClose={handleClose}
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
            title={
              !thisDayOnly
                ? `Edit shifts for ${moment(props.date).format('dddd')}`
                : `Edit shift for ${moment(props.date).format('MMMM DD YYYY')}`
            }
            subtitle={
              !thisDayOnly
                ? `Changes apply to all ${moment(props.date).format('dddd')} starting on ${moment(props.date).format('MMMM DD YYYY')}. This will not affect days with manual schedule overrides.`
                : 'Changes only affect shifts on this day.'
            }
            commandTitle='Add a schedule'
            showShiftAlaram={false}
          />
        </Modal>

        <Modal
          open={openOverrideModal}
          onClose={() => setOpenOverrideModal(false)}
        >
          <OverrideEditModal
            onRevert={() => {
              // setOpenRepeatingShiftsModal(true);
              deleteResourceWorkingHandler(id, props.date);
            }}
            onDayOverride={() => {
              setOpenRepeatingShiftsModal(true);
              setOpenOverrideModal(false);
              // console.log('its override');
            }}
            title='                Edit the override made to Jan 31, 2024            '
            subtitle='                Schedule will revert to regular Wednesday shifts            '
            onClose={() => setOpenOverrideModal(false)}
          />
        </Modal>
      </Box>
    </>
  );
};
