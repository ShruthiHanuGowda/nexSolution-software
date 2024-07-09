import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { FormLabel, Skeleton, Switch } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditVisibleHours } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';
import moment from 'moment';
import { IVisibleHour } from 'types/Setting/CalendarAndAppointments/CalendarAndAppointments';

import { MenuItem, Select } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { ROUTES } from '@flyksoft/routes/router';

const HoursOption = [
  { value: '1:00 AM', lable: '1:00 AM' },
  { value: '2:00 AM', lable: '2:00 AM' },
  { value: '3:00 AM', lable: '3:00 AM' },
  { value: '4:00 AM', lable: '4:00 AM' },
  { value: '5:00 AM', lable: '5:00 AM' },
  { value: '6:00 AM', lable: '6:00 AM' },
  { value: '7:00 AM', lable: '7:00 AM' },
  { value: '8:00 AM', lable: '8:00 AM' },
  { value: '9:00 AM', lable: '9:00 AM' },
  { value: '10:00 AM', lable: '10:00 AM' },
  { value: '11:00 AM', lable: '11:00 AM' },
  { value: '12:00 PM', lable: '12:00 PM' },
  { value: '1:00 PM', lable: '1:00 PM' },
  { value: '2:00 PM', lable: '2:00 PM' },
  { value: '3:00 PM', lable: '3:00 PM' },
  { value: '4:00 PM', lable: '4:00 PM' },
  { value: '5:00 PM', lable: '5:00 PM' },
  { value: '6:00 PM', lable: '6:00 PM' },
  { value: '7:00 PM', lable: '7:00 PM' },
  { value: '8:00 PM', lable: '8:00 PM' },
  { value: '9:00 PM', lable: '9:00 PM' },
  { value: '10:00 PM', lable: '10:00 PM' },
  { value: '11:00 PM', lable: '11:00 PM' },
  { value: '12:00 AM', lable: '12:00 AM' },
];

const dayGen = (dayNum: number) => {
  switch (dayNum) {
    case 0:
      return 'Monday';
    case 1:
      return 'Tuesday';
    case 2:
      return 'Wednesday';
    case 3:
      return 'Thursday';
    case 4:
      return 'Friday';
    case 5:
      return 'Saturday';
    case 6:
      return 'Sunday';
  }
};

interface IVisibleHoursProps {
  isLoading: boolean;
  visibleHours: IVisibleHour[];
}

export const VisiblityHours: React.FC<IVisibleHoursProps> = (props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [visibleHoursList, setVisibleHoursList] = useState<IVisibleHour[]>([]);
  const navigate = useNavigate();
  const { handleEditVisibleHours, isLoading, isSuccess } =
    useEditVisibleHours();

  const submitHandleVisibleHours = async () => {
    await handleEditVisibleHours({
      visibleHours: visibleHoursList.map((vHour) => ({
        ...vHour,
        startAt: moment(vHour.startAt, 'h:mm A').format('HH:mm:ss'),
        endAt: moment(vHour.endAt, 'h:mm A').format('HH:mm:ss'),
      })),
    });
  };

  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);

  useEffect(() => {
    setVisibleHoursList(props.visibleHours);
  }, [props.visibleHours]);

  const handleEndAtChange = (value: string, weekDay: number) => {
    setVisibleHoursList((prevState) => {
      return prevState.map((hour) => {
        if (hour.weekDay === weekDay) {
          return {
            ...hour,
            endAt: value,
          };
        } else {
          return hour;
        }
      });
    });
  };

  const handleStartAtChange = (value: string, weekDay: number) => {
    setVisibleHoursList((prevState) => {
      return prevState.map((hour) => {
        if (hour.weekDay === weekDay) {
          return {
            ...hour,
            startAt: value,
          };
        } else {
          return hour;
        }
      });
    });
  };

  const handleIsOpenChange = (weekDay: number) => {
    setVisibleHoursList((prevState) => {
      return prevState.map((hour, hIndex) => {
        if (hour.weekDay === weekDay) {
          return {
            ...hour,
            isOpen: !hour.isOpen,
          };
        } else {
          return hour;
        }
      });
    });
  };

  return (
    <Grid
      item
      p={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '650px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Visible Hours')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Select the hours that are visible on the calendar. These hours are usually different from business hours and only determine when your calendar starts and ends.'
          )}
        </Body2>
      </Grid>
      {editMode ? (
        <Grid container direction={'column'}>
          {props.isLoading ? (
            <Skeleton />
          ) : (
            visibleHoursList?.map((vHour: IVisibleHour, index) => (
              <Grid
                mt={2}
                item
                container
                alignItems={'center'}
                justifyContent={'center'}
              >
                <Grid item lg={2}>
                  <Body2 fontSize={16} fontWeight={600}>
                    {dayGen(vHour.weekDay)}
                  </Body2>
                </Grid>
                <Grid
                  lg={3}
                  item
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  direction={'row'}
                >
                  <Body2 fontSize={16} fontWeight={600}>
                    {t('Open')}
                  </Body2>
                  <Switch
                    checked={vHour.isOpen}
                    onChange={() => handleIsOpenChange(vHour.weekDay)}
                  />{' '}
                </Grid>
                <Grid
                  lg={7}
                  item
                  container
                  alignItems={'center'}
                  justifyContent={'space-between'}
                >
                  <Grid lg={5.5}>
                    <FormLabel
                      sx={{
                        marginBottom: '1rem',
                        color: 'black',
                        fontWeight: 500,
                        fontSize: '14px',
                      }}
                    ></FormLabel>
                    <Select
                      sx={{
                        marginRight: '1rem',
                        marginTop: '.4rem',
                      }}
                      onChange={(e) => handleStartAtChange(e, vHour.weekDay)}
                      value={moment(vHour.startAt, 'HH:mm:ss').format(
                        'hh:mm A'
                      )}
                      renderValue={(selected) =>
                        moment(selected, 'HH:mm:ss').format('h:mm A')
                      }
                      fullWidth
                    >
                      {HoursOption.map((i) => (
                        <MenuItem value={i.value}>{i.lable}</MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid lg={0.5}>
                    <Body2>{t('to')}</Body2>
                  </Grid>
                  <Grid lg={5.5}>
                    <FormLabel
                      sx={{
                        marginBottom: '1rem',
                        marginTop: '.4rem',
                        color: 'black',
                        fontWeight: 500,
                        fontSize: '14px',
                      }}
                    ></FormLabel>
                    <Select
                      sx={{
                        marginTop: '.4rem',
                      }}
                      value={moment(vHour.endAt, 'HH:mm:ss').format('hh:mm A')}
                      onChange={(e) => handleEndAtChange(e, vHour.weekDay)}
                      renderValue={(selected) =>
                        moment(selected, 'HH:mm:ss').format('h:mm A')
                      }
                      fullWidth
                    >
                      {HoursOption.map((i) => (
                        <MenuItem value={i.value}>{i.lable}</MenuItem>
                      ))}
                    </Select>
                  </Grid>
                </Grid>
                <Grid item container lg={7}>
                  <Body2>&nbsp;</Body2>
                </Grid>
              </Grid>
            ))
          )}
          <Grid mt={3} item lg={3}>
            <Body2
              sx={{
                color: '#5546A0',
                borderBottom: '1px solid  #5546A0',
                width: 'fit-content',
                cursor: 'pointer',
              }}
              onClick={() =>
                navigate(
                  ROUTES
                    .SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES_SPECIAL_HOURS
                    .main.href
                )
              }
            >
              {t('Set Special Hours')}
            </Body2>
          </Grid>
          <Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setEditMode(false)}>
                {t('Cancel')}
              </Button>
              <Button
                sx={{ px: 4 }}
                variant='contained'
                disabled={isLoading || props.isLoading}
                onClick={() => submitHandleVisibleHours()}
              >
                {t('Save')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      ) : (
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            {t('Visible Hours')}
          </Body2>
          {!props.isLoading ? (
            props?.visibleHours?.map((vHour) => {
              return (
                <Grid
                  container
                  item
                  lg={6}
                  alignItems={'center'}
                  justifyContent='space-between'
                  mt={1}
                >
                  <Grid item lg={5}>
                    <Body2
                      fontSize={15}
                      fontWeight={500}
                    >{`${dayGen(vHour.weekDay)}`}</Body2>
                  </Grid>
                  <Grid item lg={7} alignItems={'flex-start'}>
                    <Body2
                      fontSize={15}
                      sx={{ textAlign: 'start', alignItems: 'flex-end' }}
                      fontWeight={500}
                    >
                      {vHour.isOpen
                        ? `${moment(vHour.startAt, 'HH:mm:ss').format('hh:mm A')} - ${moment(vHour.endAt, 'HH:mm:ss').format('hh:mm A')}`
                        : t('Close')}
                    </Body2>
                  </Grid>
                </Grid>
              );
            })
          ) : (
            <Skeleton />
          )}
        </Grid>
      )}
    </Grid>
  );
};
