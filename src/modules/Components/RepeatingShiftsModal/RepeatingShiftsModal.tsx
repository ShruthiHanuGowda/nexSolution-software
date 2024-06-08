import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  useAddResourceWorkingHours,
  useGetResourceWorkingHoursOfDate,
} from 'apis/settings/Resources/Resources';
import moment from 'moment';

import { Body1, Box, Button, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { FormControlLabel, Switch } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import { NotScheduleSelect } from './partials/NotScheduleSelect/NotScheduleSelect';
import { ShiftsList } from './partials/ShiftsList/ShiftsList';
type ShiftItem = {
  id: string;
  startAt: string;
  endAt: string;
};

type RepeatingShiftsModalProps = {
  thisDayOnly: boolean;
  date: string;
  onClose: () => void;
  title: string;
  subtitle: string;
  commandTitle: string;
  showShiftAlaram: boolean;
};

export const RepeatingShiftsModal: React.FC<RepeatingShiftsModalProps> = (
  props
) => {
  const [shifts, setShifts] = useState<Array<ShiftItem>>([]);
  const [notWorking, setNotWorking] = useState<boolean>(false);
  const [reason, setReason] = useState('closed');
  const { id } = useParams();
  const { resourceWorkingHoursOfDate, isLoading, isError } =
    useGetResourceWorkingHoursOfDate(id, props?.date);

  const {
    addResourceWorkingHours,
    isLoading: addWrkHrIsLoading,
    isSuccess: addWrkHrIsSuccess,
  } = useAddResourceWorkingHours();

  console.log('resourceWorkingHoursOfDate: ', resourceWorkingHoursOfDate);

  const addShift = () => {
    setShifts((prevState) => [
      ...prevState,
      { id: prevState[prevState?.length - 1]?.id + 1 || 1 },
    ]);
  };

  const deleteShift = (id) => {
    setShifts((prevState) => prevState.filter((item) => item.id !== id));
  };

  const handleStartTime = (value: string, id: string) => {
    setShifts((prevState) =>
      prevState?.map((shift) => {
        if (shift.id === id) {
          return {
            ...shift,
            startAt: value,
          };
        } else return shift;
      })
    );
  };

  const handleEndTime = (value: string, id: string) => {
    setShifts((prevState) =>
      prevState?.map((shift) => {
        if (shift.id === id) {
          return {
            ...shift,
            endAt: value,
          };
        } else return shift;
      })
    );
  };

  const saveWorkingHours = () => {
    addResourceWorkingHours({
      isNotSchedule: notWorking,
      reason: reason,
      resource: id,
      type: props.thisDayOnly ? 'dayOnly' : 'repeating',
      times: shifts.map((shift) => {
        return {
          startAt: moment(shift.startAt, 'h:mm A').format('HH:mm:ss'),
          endAt: moment(shift.endAt, 'h:mm A').format('HH:mm:ss'),
        };
      }),
      date: props.date,
    });
  };

  useEffect(() => {
    if (addWrkHrIsSuccess) {
      props.onClose();
    }
  }, [addWrkHrIsSuccess]);

  useEffect(() => {
    if (resourceWorkingHoursOfDate) {
      setShifts(
        resourceWorkingHoursOfDate?.times.map((time) => {
          return {
            ...time,
            startAt: moment(time.startAt, 'HH:mm:ss ').format('h:mm A'),
            endAt: moment(time.endAt, 'HH:mm:ss ').format('h:mm A'),
          };
        })
      );
    }
  }, [resourceWorkingHoursOfDate]);

  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 9,
            px: 12,
            pb: 8,
            position: 'relative',
          }}
        >
          <ButtonBase
            sx={{
              position: 'absolute',
              top: '.1rem',
              right: '1rem',
            }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Subtitle1 sx={{ pb: 4, textAlign: 'center' }}>
              {props.title}
            </Subtitle1>
            <Body1>{props.subtitle}</Body1>
          </Box>

          {props.thisDayOnly ? (
            <Box mb={-6} mt={-6} sx={{ width: '100%' }}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                }}
                control={
                  <Switch
                    size='medium'
                    checked={notWorking}
                    onChange={() => setNotWorking(!notWorking)}
                  />
                }
                label='Not Schedule'
              />
            </Box>
          ) : null}
          {notWorking ? (
            <NotScheduleSelect
              handleSetReason={(value: string) => setReason(value)}
            />
          ) : (
            <ShiftsList
              shifts={shifts}
              handleEndTime={handleEndTime}
              handleStartTime={handleStartTime}
              addShift={addShift}
              thisDayOnly={props?.thisDayOnly}
              deleteShift={deleteShift}
              commandTitle={props.commandTitle}
              showShiftAlaram={props.showShiftAlaram}
            />
          )}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              pt: 0,
            }}
          >
            <Button
              sx={{ px: 5 }}
              variant='outlined'
              onClick={() => props.onClose()}
            >
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 6 }}
              variant='contained'
              onClick={() => saveWorkingHours()}
              disabled={addWrkHrIsLoading}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
