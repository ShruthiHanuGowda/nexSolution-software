import {
  Body1,
  Box,
  Button,
  ButtonBase,
  Grid,
  Subtitle1,
} from '@flyksoft/design';
import { FormControlLabel, Switch } from '@flyksoft/design/components';
import { CloseSvg, OutlineAddSvg } from '@flyksoft/icons/svg';
import { NotScheduleSelect } from '@flyksoft/modules/Components/RepeatingShiftsModal/partials/NotScheduleSelect/NotScheduleSelect';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePickerWorkHour';
import { CircularProgress } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useCreateWorkingHours,
  useGetWorkingHoursForDate,
} from 'apis/Employee/EmployeeApis';
import dayjs from 'dayjs';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Shift } from './partials/shift/shift';


type ShiftItem = {
  id: string;
  startAt: string;
  endAt: string;
};
type RepeatingShiftsModalProps = {
  thisDayOnly: boolean;
  date: string;
  onClose: () => void;
  isNotWorking?: boolean;
  reason?: string;
};

export interface CreateWorkingHour {
  employee: string;
  type: string;
  times: ShiftItem[];
  date: string;
  isNotWorking?: boolean;
  reason?: string | null;
};

export const RepeatingShiftsModal: React.FC<RepeatingShiftsModalProps> = (
  props
) => {
  const { id } = useParams();
  const matches = useMediaQuery('(max-width:450px)');
  const {
    handleCreateWorkingHours,
    isLoading: isCreateLoading,
    isSuccess,
  } = useCreateWorkingHours(id!, props.date);
  const [shifts, setShifts] = useState<Array<ShiftItem>>([]);
  const [notWorking, setNotWorking] = useState<boolean>(false);
  const [reason, setReason] = useState<string | null>('');
  const { allShiftsForDate, isLoading, isError } = useGetWorkingHoursForDate(
    id!,
    props.date
  );
  const currentDate = new Date();
  const generateRandomId = () => {
    return Math.floor(Math.random() * 1000000);
  };

  useEffect(() => {
    if (props?.isNotWorking) {
      setReason(props?.reason ?? null);
      setNotWorking(true);
    }
  }, [props?.reason]);

  useEffect(() => {
    if (allShiftsForDate) {
      setNotWorking(allShiftsForDate?.isNotWorking);
      const shiftsWithId = allShiftsForDate?.times?.map((item) => ({
        ...item,
        startAt: moment(item.startAt, 'h:mm A').format('HH:mm:ss'),
        endAt: moment(item.endAt, 'h:mm A').format('HH:mm:ss'),
        id: generateRandomId(),
      }));
      setShifts(shiftsWithId);
    }
  }, [allShiftsForDate]);

  const addShift = () => {
    setShifts([
      ...shifts,
      { id: (shifts[shifts?.length - 1]?.id + '1' || '1'), startAt: '', endAt: '' },
    ]);
  };

  const deleteShift = (id: string) => {
    setShifts((prevState) => prevState.filter((item) => item.id !== id));
  };

  const submit = async () => {
    const data: CreateWorkingHour = {
      employee: id!,
      type: props.thisDayOnly ? 'dayOnly' : 'repeating',
      times: shifts,
      date: props.date,
      isNotWorking: notWorking,
      reason: reason ?? null,
    };
    if (props.thisDayOnly) {
      data.isNotWorking = notWorking;
    }
    if (!notWorking) {
      delete data.reason;
    }
    await handleCreateWorkingHours(data);
  };

  useEffect(() => {
    if (isSuccess) {
      props.onClose();
    }
  }, [isSuccess]);

  const handleStartTime = (value: string, id: string) => {
    setShifts((prevState) =>
      prevState?.map((shift) => {
        if (shift.id === id) {
          return {
            ...shift,
            startAt: moment(value, 'hh:mm A ').format('HH:mm:ss'),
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
            endAt: moment(value, 'hh:mm A ').format('HH:mm:ss'),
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
          width: { lg: 610, xs: 260 },   // Adjusted width for smaller screen
          // height: { lg: 500, xs: 250 },
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
        }}
      >
        {/* <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            px: { lg: 12, xs: 2 },
            pb: { lg: 8, xs: 2 },
          }}
        > */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Close button */}
          <ButtonBase
            sx={{
              position: 'absolute',
              top: '2.5rem',
              right: '1.5rem',
            }}
            onClick={props.onClose}  // Close modal when clicked
          >
            <CloseSvg />
          </ButtonBase>
          <Subtitle1
            fontSize={{ lg: 20, xs: 16 }}
            sx={{ pb: { lg: 4, xs: 2 }, pt: { lg: 1, xs: 2 }, textAlign: 'center' }}
            fontWeight={600}
          >
            {!props.thisDayOnly
              ? `Edit shifts for ${moment(props.date).format('dddd')}s`
              : `Edit shift for ${moment(props.date).format('MMMM DD YYYY')}`}
          </Subtitle1>
          <Body1
            sx={{
              textAlign: 'left',
              color: '#808080',
              display: 'flex',
              // gap: 4,
              justifyContent: "space-between"
            }}
            fontSize={{ lg: 16, xs: 12 }}
          >
            {!props.thisDayOnly
              ? `Changes apply to all ${moment(props.date).format('dddd')}s till the date:`
              : 'Changes only affect shifts on this day.'}
            <StyledDatePicker
              value={dayjs(currentDate)}
              // id='start date picker'
              format='YYYY-MM-DD'
            // onChange={(date) => {
            //   if (date && dayjs(date).isValid()) {
            //     props.handleStartDate(dayjs(date).format('YYYY-MM-DD'));
            //   }
            // }}
            />
          </Body1>
        </Box>

        {props.thisDayOnly ? (
          <Box
            my={{ lg: 6, xs: 3 }}
            ml={{ lg: 0 }}
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
            }}
          >
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: matches ? '10px' : '14px',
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
              label='Not Working'
            />
          </Box>
        ) : null}

        {notWorking ? (
          <Grid
            container
            alignItems={'center'}
            justifyContent={'flex-start'}
            sx={{ width: '100%' }}
            ml={{ lg: 0, xs: 0 }}
            mt={{ lg: -3 }}
          >
            <NotScheduleSelect
              reason={reason ?? 'other'}
              handleSetReason={(value: string) => setReason(value)}
            />
          </Grid>
        ) : (
          <Grid
            container
            alignItems={'center'}
            justifyContent={'flex-start'}
            // sx={{
            //   width: '100%',
            //   overflowY: 'auto', // Enable vertical scrolling
            //   maxHeight: '200px', // You can adjust this height based on your design
            //   paddingRight: '8px', // To make sure scrollbar is visible if needed
            // }}
            mt={{
              lg: !props.thisDayOnly ? 4 : 0,
              xs: !props.thisDayOnly ? 2 : 0,
            }}
          >
            {isLoading ? (
              <CircularProgress sx={{ m: 3 }} />
            ) : (
              <>
                {shifts?.length
                  ? shifts?.map((item) => (
                    <Shift
                      key={item.id}
                      handleStartTimeChange={(value: string) =>
                        handleStartTime(value, item.id)
                      }
                      handleEndTimeChange={(value: string) =>
                        handleEndTime(value, item.id)
                      }
                      handleDelete={deleteShift}
                      id={item.id}
                      startAt={item?.startAt}
                      endAt={item?.endAt}
                    // isNotWorking={item?.isNotWorking || false}
                    // reason={item?.reason || ''}
                    />
                  ))
                  : null}
                {!shifts?.length && (
                  <Body1
                    my={{ lg: 1, xs: 1 }}
                    fontWeight={600}
                    fontSize={{ lg: 16, xs: 10 }}
                    sx={{ textAlign: 'center' }}
                  >
                    There are no shifts on this day
                  </Body1>
                )}
              </>
            )}

            <ButtonBase sx={{
              width: '100%',
              alignItems: 'center',
              justifyContent: 'flex-start'
            }}>
              <OutlineAddSvg
                style={{
                  width: matches ? '15px' : 'auto',
                  height: matches ? '15px' : 'auto',
                }}
              />
              <Body1
                onClick={() => addShift()}
                sx={{ color: (theme) => theme.palette.primary.main }}
                fontSize={{ lg: 16, xs: 10 }}
              >
                Add a shift
              </Body1>
            </ButtonBase>
            {!props.thisDayOnly && (
              <Box
                sx={{
                  display: 'flex',

                  gap: 1,
                  pt: 3,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                {/* <OutlineWarningSvg
                    style={{
                      width: matches ? '15px' : 'auto',
                      height: matches ? '15px' : 'auto',
                    }}
                  />
                  <Body1
                    fontSize={{ lg: 14, xs: 10 }}
                    sx={{ color: (theme) => theme.palette.error.main }}
                  >
                    Overlapping shifts are not allowed.
                  </Body1> */}
              </Box>
            )}
          </Grid>
        )}
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            pt: 0,
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',  // Ensure they stretch across the available width
          }}
          mt={{ lg: 4, xs: 4 }}
        >
          <Button
            sx={{
              px: 5,
              width: 'auto',  // Ensure the button has auto width
              maxWidth: '200px',  // Limit width if needed
            }}
            variant="outlined"
            onClick={() => props.onClose()}
            size={matches ? 'small' : 'medium'}
          >
            Cancel
          </Button>
          <Button
            sx={{
              px: 6,
              width: 'auto',  // Ensure the button has auto width
              maxWidth: '200px',  // Limit width if needed
            }}
            variant="contained"
            loading={isCreateLoading || isLoading}
            disabled={isLoading}
            onClick={submit}
            size={matches ? 'small' : 'medium'}
          >
            Save
          </Button>
        </Box>

        {/* </Box> */}
      </Box>
    </>
  );
};
