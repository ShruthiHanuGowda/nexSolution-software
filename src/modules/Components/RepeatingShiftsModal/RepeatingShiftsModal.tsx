import React, { useState } from 'react';
import { Body1, Box, Button, Subtitle1, ButtonBase } from '@flyksoft/design';
import { Switch, FormControlLabel } from '@flyksoft/design/components';
import { useParams } from 'react-router';
import { ShiftsList } from './partials/ShiftsList/ShiftsList';
import { NotScheduleSelect } from './partials/NotScheduleSelect/NotScheduleSelect';
import { CloseSvg } from '@flyksoft/icons/svg';

type ShiftItem = {
  id: string;
  startAt: string;
  endAt: string;
};

type RepeatingShiftsModalProps = {
  thisDayOnly: boolean;
  date: string;
  onClose: () => void;
};

type CreateWorkingHour = {
  employee: string;
  type: string;
  times: ShiftItem[];
  date: string;
  isNotWorking?: boolean;
};

export const RepeatingShiftsModal: React.FC<RepeatingShiftsModalProps> = (
  props: any
) => {
  const [shifts, setShifts] = useState<Array<ShiftItem>>([]);
  const [notWorking, setNotWorking] = useState<boolean>(false);
  console.log('notWorking: ', notWorking)
  const { id } = useParams();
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
            position: 'relative'
          }}
        >
          <ButtonBase sx={{
            position: 'absolute',
            top: '.1rem',
            right: '1rem'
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
            <Subtitle1 sx={{ pb: 4 }}>
              {!props.thisDayOnly
                ? 'Edit shifts for Fridays'
                : 'Edit shift for Wednesday, Nov 22, 2023'}
            </Subtitle1>
            <Body1>
              {!props.thisDayOnly
                ? 'Changes apply to all Fridays starting on Nov 24, 2023. This will not affect days with manual schedule overrides.'
                : 'Changes only affect shifts on this day.'}
            </Body1>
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
          {
            notWorking ?
              <NotScheduleSelect />
              :
              <ShiftsList
                shifts={shifts}
                handleEndTime={handleEndTime}
                handleStartTime={handleStartTime}
                addShfit={addShift}
                thisDayOnly={props?.thisDayOnly}
                deleteShift={deleteShift}
              />
          }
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
              onClick={() => submit()}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
